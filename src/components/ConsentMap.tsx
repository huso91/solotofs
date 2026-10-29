"use client";
import { useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import { onConsentChange, readConsent } from "@/lib/consent";

const MAP_EMBED =
    "https://www.google.com/maps?q=Solotofs%20Cars%2044%20Impasse%20Amp%C3%A8re%2073200%20Gilly-sur-Is%C3%A8re&output=embed";
const MAP_LINK =
    "https://maps.google.com/?q=Solotofs+Cars,+44+Impasse+Amp%C3%A8re,+73200+Gilly-sur-Is%C3%A8re";

export default function ConsentMap() {
    const [show, setShow] = useState(false);

    useEffect(() => {
        setShow(readConsent() === "granted");
        return onConsentChange((value) => setShow(value === "granted"));
    }, []);

    if (show) {
        return (
            <iframe
                src={MAP_EMBED}
                title="Solotofs Cars sur Google Maps"
                className="block w-full h-[320px] sm:h-[420px]"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
            />
        );
    }

    return (
        <div className="flex flex-col items-center justify-center gap-4 h-[320px] sm:h-[420px] bg-gray-100 text-center px-6">
            <MapPin className="w-10 h-10 text-[#3fa0ff]" />
            <p className="text-gray-700">
                44 Impasse Ampère, 73200 Gilly-sur-Isère
            </p>
            <div className="flex flex-wrap justify-center gap-3">
                <button
                    onClick={() => setShow(true)}
                    className="rounded-full bg-[#3fa0ff] text-[#0b0e13] px-5 py-2.5 text-sm font-semibold hover:bg-[#5ab4ff] transition-colors"
                >
                    Afficher la carte
                </button>
                <a
                    href={MAP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-gray-300 px-5 py-2.5 text-sm font-semibold hover:bg-gray-200 transition-colors"
                >
                    Ouvrir dans Google Maps
                </a>
            </div>
            <p className="text-xs text-gray-500">
                L&apos;affichage de la carte dépose des cookies Google.
            </p>
        </div>
    );
}
