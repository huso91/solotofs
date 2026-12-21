"use server";

import nodemailer from "nodemailer";

export type ContactState = {
    ok: boolean;
    message: string;
    errors?: Partial<Record<FieldName, string>>;
};

type FieldName = "nom" | "prenom" | "plaque" | "telephone" | "objet" | "message";

const PLAQUE_REGEX = /^([A-Z]{2}-?\d{3}-?[A-Z]{2}|\d{1,4}-?[A-Z]{1,3}-?\d{2,3})$/;
const PHONE_REGEX = /^\+?[0-9 .()-]{8,20}$/;

const escapeHtml = (value: string) =>
    value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

const clean = (value: FormDataEntryValue | null, max: number) =>
    typeof value === "string" ? value.replace(/[\r\n]+/g, " ").trim().slice(0, max) : "";

export async function sendContact(
    _prev: ContactState,
    formData: FormData
): Promise<ContactState> {
    // Honeypot anti-spam : un humain ne remplit jamais ce champ.
    if (clean(formData.get("website"), 100)) {
        return { ok: true, message: "Message envoyé." };
    }

    const nom = clean(formData.get("nom"), 80);
    const prenom = clean(formData.get("prenom"), 80);
    const plaque = clean(formData.get("plaque"), 15).toUpperCase().replace(/\s+/g, "");
    const telephone = clean(formData.get("telephone"), 25);
    const objet = clean(formData.get("objet"), 120);
    const rawMessage = formData.get("message");
    const message =
        typeof rawMessage === "string" ? rawMessage.trim().slice(0, 3000) : "";

    const errors: ContactState["errors"] = {};
    if (nom.length < 2) errors.nom = "Veuillez saisir votre nom.";
    if (prenom.length < 2) errors.prenom = "Veuillez saisir votre prénom.";
    if (!PLAQUE_REGEX.test(plaque)) errors.plaque = "Plaque invalide (ex : AB-123-CD).";
    if (!PHONE_REGEX.test(telephone)) errors.telephone = "Numéro de téléphone invalide.";
    if (objet.length < 3) errors.objet = "Veuillez indiquer l'objet de votre demande.";
    if (message.length < 10) errors.message = "Votre message est trop court.";

    if (Object.keys(errors).length > 0) {
        return { ok: false, message: "Merci de corriger les champs en erreur.", errors };
    }

    const user = process.env.GMAIL_USER;
    const pass = process.env.GMAIL_APP_PASSWORD;
    const to = process.env.CONTACT_TO || user;

    if (!user || !pass || !to) {
        console.error("[contact] GMAIL_USER / GMAIL_APP_PASSWORD manquants");
        return {
            ok: false,
            message:
                "L'envoi est momentanément indisponible. Merci de nous appeler au +33 4 23 32 41 04.",
        };
    }

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: { user, pass },
    });

    try {
        await transporter.sendMail({
            from: `"Site Solotofs Cars" <${user}>`,
            to,
            subject: `[Site] ${objet} - ${prenom} ${nom} (${plaque})`,
            text: [
                `Nom : ${nom}`,
                `Prénom : ${prenom}`,
                `Plaque : ${plaque}`,
                `Téléphone : ${telephone}`,
                `Objet : ${objet}`,
                "",
                message,
            ].join("\n"),
            html: `
                <div style="font-family:Arial,sans-serif;max-width:600px">
                    <h2 style="color:#3fa0ff">Nouvelle demande depuis le site</h2>
                    <table cellpadding="6" style="border-collapse:collapse">
                        <tr><td><strong>Nom</strong></td><td>${escapeHtml(nom)}</td></tr>
                        <tr><td><strong>Prénom</strong></td><td>${escapeHtml(prenom)}</td></tr>
                        <tr><td><strong>Plaque</strong></td><td>${escapeHtml(plaque)}</td></tr>
                        <tr><td><strong>Téléphone</strong></td><td><a href="tel:${escapeHtml(telephone.replace(/[^+\d]/g, ""))}">${escapeHtml(telephone)}</a></td></tr>
                        <tr><td><strong>Objet</strong></td><td>${escapeHtml(objet)}</td></tr>
                    </table>
                    <p style="white-space:pre-wrap;border-left:3px solid #3fa0ff;padding-left:12px">${escapeHtml(message)}</p>
                </div>`,
        });
    } catch (error) {
        console.error("[contact] Échec d'envoi", error);
        return {
            ok: false,
            message:
                "Une erreur est survenue lors de l'envoi. Merci de réessayer ou de nous appeler.",
        };
    }

    return {
        ok: true,
        message: "Merci ! Votre message a bien été envoyé, nous vous recontactons rapidement.",
    };
}
