import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact | Solotofs Cars - Garage à Gilly-sur-Isère",
    description:
        "Contactez Solotofs Cars, garage automobile à Gilly-sur-Isère : téléphone, email, adresse, horaires et formulaire de demande de devis.",
    openGraph: {
        title: "Contact | Solotofs Cars",
        description:
            "Une panne, un entretien ou un devis ? Contactez le garage Solotofs Cars à Gilly-sur-Isère.",
        url: "https://solotofs-cars.fr/contact",
        siteName: "Solotofs Cars",
        images: [
            {
                url: "https://solotofs-cars.fr/shareimage.webp",
                width: 1200,
                height: 630,
                alt: "Contact Solotofs Cars",
            },
        ],
    },
    alternates: { canonical: "https://solotofs-cars.fr/contact" },
    twitter: { card: "summary_large_image" },
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
