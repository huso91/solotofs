"use client";
import { openConsentSettings } from "@/lib/consent";

export default function CookieSettingsButton() {
    return (
        <button onClick={openConsentSettings} className="hover:text-[#3fa0ff] transition-colors">
            Gérer les cookies
        </button>
    );
}
