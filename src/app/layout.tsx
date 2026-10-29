import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import CookieConsent from "@/components/CookieConsent";
import MobileCallButton from "@/components/MobileCallButton";
import "./globals.css";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    metadataBase: new URL("https://solotofs-cars.fr"),
    title: "Solotofs Cars | Garage auto à Gilly-sur-Isère (Savoie)",
    description:
        "Garage automobile à Gilly-sur-Isère : mécanique générale, entretien, pneus, freinage, distribution, climatisation et diagnostic auto.",
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    openGraph: {
        title: "Solotofs Cars - Garage automobile à Gilly-sur-Isère",
        description:
            "Solotofs Cars, garage auto en Savoie : entretien, mécanique, pneus, freinage, distribution, climatisation et diagnostics à Gilly-sur-Isère.",
        url: "https://solotofs-cars.fr",
        siteName: "Solotofs Cars",
        images: [
            {
                url: "https://solotofs-cars.fr/shareimage.webp",
                width: 1200,
                height: 630,
                alt: "Solotofs Cars - Garage automobile à Gilly-sur-Isère",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "AutoRepair",
        name: "Solotofs Cars",
        url: "https://solotofs-cars.fr",
        logo: "https://solotofs-cars.fr/LOGO-BLANC-SOLOTOFS-CARS-PNG-SANS-FOND--e1727252949573.png",
        image: "https://solotofs-cars.fr/shareimage.webp",
        description:
            "Garage automobile à Gilly-sur-Isère : mécanique générale, entretien, pneus, freinage, distribution, climatisation et diagnostics.",
        address: {
            "@type": "PostalAddress",
            streetAddress: "44 Impasse Ampère",
            addressLocality: "Gilly-sur-Isère",
            postalCode: "73200",
            addressRegion: "Auvergne-Rhône-Alpes",
            addressCountry: "FR",
        },
        geo: {
            "@type": "GeoCoordinates",
            latitude: 45.6652,
            longitude: 6.3525,
        },
        telephone: "+33 4 23 32 41 04",
        openingHoursSpecification: [
            {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: "Monday",
                opens: "09:00",
                closes: "18:00",
            },
            {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday"],
                opens: "09:00",
                closes: "12:00",
            },
            {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday"],
                opens: "13:30",
                closes: "18:00",
            },
        ],
        priceRange: "€€",
        sameAs: [
            "https://www.instagram.com/solotofs_cars/",
            "https://www.facebook.com/p/Solotofs-Cars-100095063024543/",
        ],
        areaServed: ["Gilly-sur-Isère", "Albertville", "Savoie", "Haute-Savoie", "France"],
        makesOffer: [
            {
                "@type": "Service",
                name: "Mécanique générale",
                description:
                    "Vidange, freins, amortisseurs, distribution, embrayage, climatisation.",
                serviceType: "Mécanique et entretien auto",
            },
            {
                "@type": "Service",
                name: "Pneumatiques",
                description: "Montage, équilibrage et remplacement de pneus toutes marques.",
                serviceType: "Service pneus",
            },
            {
                "@type": "Service",
                name: "Diagnostic automobile",
                description: "Recherche de panne, lecture de codes défauts et contrôle du véhicule.",
                serviceType: "Diagnostic automobile",
            },
            {
                "@type": "Service",
                name: "Freinage",
                description: "Remplacement de disques, plaquettes et liquide de frein.",
                serviceType: "Freinage automobile",
            },
        ],
    };

    return (
        <html lang="fr" className="scroll-smooth">
            <head>
                <meta charSet="UTF-8" />
                <meta property="og:image" content="https://solotofs-cars.fr/shareimage.webp" />
                <meta property="og:site_name" content="Solotofs Cars" />
                <meta name="theme-color" content="#0b0e13" />
                <meta
                    name="google-site-verification"
                    content="ommAe_hpfJK-R3MnWjo9vZczHf7X-mIa2pnJJAs8GLA"
                />

                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
                />

                <link rel="apple-touch-icon" sizes="57x57" href="/images/apple-icon-57x57.png" />
                <link rel="apple-touch-icon" sizes="60x60" href="/images/apple-icon-60x60.png" />
                <link rel="apple-touch-icon" sizes="72x72" href="/images/apple-icon-72x72.png" />
                <link rel="apple-touch-icon" sizes="76x76" href="/images/apple-icon-76x76.png" />
                <link rel="apple-touch-icon" sizes="114x114" href="/images/apple-icon-114x114.png" />
                <link rel="apple-touch-icon" sizes="120x120" href="/images/apple-icon-120x120.png" />
                <link rel="apple-touch-icon" sizes="144x144" href="/images/apple-icon-144x144.png" />
                <link rel="apple-touch-icon" sizes="152x152" href="/images/apple-icon-152x152.png" />
                <link rel="apple-touch-icon" sizes="180x180" href="/images/apple-icon-180x180.png" />
                <link rel="icon" type="image/png" sizes="192x192" href="/images/android-icon-192x192.png" />
                <link rel="icon" type="image/png" sizes="96x96" href="/images/favicon-96x96.png" />
                <link rel="icon" type="image/png" sizes="32x32" href="/images/favicon-32x32.png" />
                <link rel="icon" type="image/png" sizes="16x16" href="/images/favicon-16x16.png" />
                <link rel="icon" href="/images/favicon.ico" type="image/x-icon" />
                <link rel="manifest" href="/images/manifest.json" />
                <meta name="msapplication-TileColor" content="#ffffff" />
                <meta name="msapplication-TileImage" content="/images/ms-icon-144x144.png" />

                <link rel="preload" as="image" href="/A_changer_plustard/banniere.webp" type="image/webp" />
            </head>

            <body
                className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0b0e13] text-[#e6e6e6]`}
            >
                {children}
                <MobileCallButton />
                <CookieConsent />
            </body>
        </html>
    );
}
