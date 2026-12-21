"use client";
import { useActionState } from "react";
import { Send } from "lucide-react";
import { sendContact, type ContactState } from "@/app/contact/actions";

const initialState: ContactState = { ok: false, message: "" };

const inputClass =
    "w-full rounded-xl bg-[#0b0e13] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#3fa0ff] focus:ring-1 focus:ring-[#3fa0ff] transition-colors";

function Field({
    label,
    name,
    error,
    children,
}: {
    label: string;
    name: string;
    error?: string;
    children: React.ReactNode;
}) {
    return (
        <div>
            <label htmlFor={name} className="block text-sm font-semibold text-neutral-200 mb-1.5">
                {label} <span className="text-[#3fa0ff]">*</span>
            </label>
            {children}
            {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
        </div>
    );
}

export default function ContactForm() {
    const [state, formAction, pending] = useActionState(sendContact, initialState);
    const e = state.errors ?? {};

    if (state.ok) {
        return (
            <div className="rounded-2xl border border-[#3fa0ff]/40 bg-[#3fa0ff]/10 p-8 text-center">
                <p className="text-lg font-semibold text-white">{state.message}</p>
            </div>
        );
    }

    return (
        <form action={formAction} className="space-y-5" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label="Nom" name="nom" error={e.nom}>
                    <input id="nom" name="nom" type="text" autoComplete="family-name" required maxLength={80} className={inputClass} />
                </Field>
                <Field label="Prénom" name="prenom" error={e.prenom}>
                    <input id="prenom" name="prenom" type="text" autoComplete="given-name" required maxLength={80} className={inputClass} />
                </Field>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label="Plaque d'immatriculation" name="plaque" error={e.plaque}>
                    <input
                        id="plaque"
                        name="plaque"
                        type="text"
                        placeholder="AB-123-CD"
                        required
                        maxLength={15}
                        className={`${inputClass} uppercase`}
                    />
                </Field>
                <Field label="Numéro de téléphone" name="telephone" error={e.telephone}>
                    <input
                        id="telephone"
                        name="telephone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="06 12 34 56 78"
                        required
                        maxLength={25}
                        className={inputClass}
                    />
                </Field>
            </div>

            <Field label="Objet" name="objet" error={e.objet}>
                <input
                    id="objet"
                    name="objet"
                    type="text"
                    placeholder="Devis vidange, bruit au freinage..."
                    required
                    maxLength={120}
                    className={inputClass}
                />
            </Field>

            <Field label="Message" name="message" error={e.message}>
                <textarea
                    id="message"
                    name="message"
                    rows={6}
                    required
                    maxLength={3000}
                    className={`${inputClass} resize-y`}
                />
            </Field>

            {/* Honeypot anti-spam */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="website">Ne pas remplir</label>
                <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            {state.message && !state.ok && (
                <p role="alert" className="text-sm text-red-400">
                    {state.message}
                </p>
            )}

            <button
                type="submit"
                disabled={pending}
                className="inline-flex items-center gap-2 rounded-full bg-[#3fa0ff] text-[#0b0e13] px-7 py-3 text-sm font-semibold hover:bg-[#5ab4ff] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
                <Send size={16} />
                {pending ? "Envoi en cours..." : "Envoyer le message"}
            </button>

            <p className="text-xs text-neutral-500">
                Les informations saisies sont utilisées uniquement pour répondre à votre demande.
                Voir notre{" "}
                <a href="/politique-confidentialite" className="underline hover:text-[#3fa0ff]">
                    politique de confidentialité
                </a>
                .
            </p>
        </form>
    );
}
