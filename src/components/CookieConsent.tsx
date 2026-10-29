"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { Consent, onConsentChange, onConsentOpen, readConsent, saveConsent } from "@/lib/consent";

const GOOGLE_ADS_ID = "AW-18051407127";

export default function CookieConsent() {
    const [consent, setConsent] = useState<Consent>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const stored = readConsent();
        setConsent(stored);
        setVisible(stored === null);

        const offChange = onConsentChange(setConsent);
        const offOpen = onConsentOpen(() => setVisible(true));
        return () => {
            offChange();
            offOpen();
        };
    }, []);

    const choose = (value: "granted" | "denied") => {
        saveConsent(value);
        setVisible(false);
    };

    return (
        <>
            {/* Google Ads n'est chargé qu'après acceptation (exigence CNIL) */}
            {consent === "granted" && (
                <>
                    <Script id="google-ads-consent" strategy="afterInteractive">
                        {`
                            window.dataLayer = window.dataLayer || [];
                            function gtag(){dataLayer.push(arguments);}
                            gtag('consent', 'default', {
                                ad_storage: 'granted',
                                ad_user_data: 'granted',
                                ad_personalization: 'granted',
                                analytics_storage: 'granted'
                            });
                            gtag('js', new Date());
                            gtag('config', '${GOOGLE_ADS_ID}');
                        `}
                    </Script>
                    <Script
                        src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
                        strategy="afterInteractive"
                    />
                </>
            )}

            {visible && (
                <div
                    role="dialog"
                    aria-label="Gestion des cookies"
                    className="fixed z-[60] left-4 right-4 bottom-20 md:bottom-4 md:right-auto md:max-w-sm rounded-xl border border-white/10 bg-[#0d1118]/95 backdrop-blur p-4 text-sm text-neutral-300 shadow-lg"
                >
                    <p>
                        Nous utilisons des cookies pour mesurer l&apos;efficacité de nos publicités et afficher
                        la carte Google Maps.{" "}
                        <Link href="/politique-confidentialite" className="text-[#3fa0ff] hover:underline">
                            En savoir plus
                        </Link>
                    </p>
                    <div className="mt-3 flex justify-end gap-2">
                        <button
                            onClick={() => choose("denied")}
                            className="rounded-full border border-white/20 px-4 py-1.5 font-semibold hover:bg-white/10 transition-colors"
                        >
                            Refuser
                        </button>
                        <button
                            onClick={() => choose("granted")}
                            className="rounded-full bg-[#3fa0ff] text-[#0b0e13] px-4 py-1.5 font-semibold hover:bg-[#5ab4ff] transition-colors"
                        >
                            Accepter
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}
