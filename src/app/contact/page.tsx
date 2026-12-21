import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ConsentMap from "@/components/ConsentMap";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
    return (
        <div className="bg-[#0b0e13] text-[#e6e6e6]">
            <Header />

            <main className="pt-32 pb-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <h1 className="text-3xl sm:text-5xl font-extrabold text-white text-center mb-4">
                        Nous <span className="text-[#3fa0ff]">contacter</span>
                    </h1>
                    <p className="text-neutral-400 text-center max-w-2xl mx-auto mb-14">
                        Une panne, un entretien à prévoir ou un devis mécanique ? Appelez-nous,
                        passez au garage ou envoyez-nous votre demande via le formulaire.
                    </p>

                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                        <div className="lg:col-span-2 space-y-4">
                            <div className="bg-[#0d1118]/80 border border-white/10 rounded-2xl p-6 flex gap-4">
                                <Phone className="text-[#3fa0ff] shrink-0 mt-1" size={22} />
                                <div>
                                    <h2 className="font-bold text-white mb-1">Téléphone</h2>
                                    <a href="tel:+33423324104" className="text-[#3fa0ff] font-semibold hover:underline">
                                        +33 4 23 32 41 04
                                    </a>
                                </div>
                            </div>

                            <div className="bg-[#0d1118]/80 border border-white/10 rounded-2xl p-6 flex gap-4">
                                <Mail className="text-[#3fa0ff] shrink-0 mt-1" size={22} />
                                <div>
                                    <h2 className="font-bold text-white mb-1">Email</h2>
                                    <a
                                        href="mailto:solotofs.cars@gmail.com"
                                        className="text-[#3fa0ff] font-semibold hover:underline break-all"
                                    >
                                        solotofs.cars@gmail.com
                                    </a>
                                </div>
                            </div>

                            <div className="bg-[#0d1118]/80 border border-white/10 rounded-2xl p-6 flex gap-4">
                                <MapPin className="text-[#3fa0ff] shrink-0 mt-1" size={22} />
                                <div>
                                    <h2 className="font-bold text-white mb-1">Adresse</h2>
                                    <p className="text-neutral-300">
                                        44 Impasse Ampère
                                        <br />
                                        73200 Gilly-sur-Isère
                                    </p>
                                    <a
                                        href="https://maps.google.com/?q=Solotofs+Cars,+44+Impasse+Amp%C3%A8re,+73200+Gilly-sur-Is%C3%A8re"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-block mt-2 text-sm text-[#3fa0ff] hover:underline"
                                    >
                                        Voir sur Google Maps
                                    </a>
                                </div>
                            </div>

                            <div className="bg-[#0d1118]/80 border border-white/10 rounded-2xl p-6 flex gap-4">
                                <Clock className="text-[#3fa0ff] shrink-0 mt-1" size={22} />
                                <div className="text-sm text-neutral-300 space-y-1">
                                    <h2 className="font-bold text-white text-base mb-1">Horaires d&apos;ouverture</h2>
                                    <p>
                                        Lundi : <strong>9h à 18h</strong> en continu
                                    </p>
                                    <p>
                                        Mardi au vendredi : <strong>9h à 12h</strong> et{" "}
                                        <strong>13h30 à 18h</strong>
                                    </p>
                                    <p>Fermé le samedi et le dimanche</p>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-3 bg-[#0d1118]/80 border border-white/10 rounded-2xl p-6 sm:p-8">
                            <h2 className="text-2xl font-bold text-white mb-6">Envoyez-nous un message</h2>
                            <ContactForm />
                        </div>
                    </div>
                </div>

                <section className="mt-20 px-6 sm:px-10 py-16 bg-white text-black">
                    <div className="max-w-6xl mx-auto">
                        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6">
                            Retrouvez <span className="text-[#3fa0ff]">Solotofs Cars</span> à Gilly-sur-Isère
                        </h2>
                        <div className="rounded-xl overflow-hidden shadow-lg border border-gray-200">
                            <ConsentMap />
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
