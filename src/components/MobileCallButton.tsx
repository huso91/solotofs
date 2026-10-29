import { Phone } from "lucide-react";

export default function MobileCallButton() {
    return (
        <a
            href="tel:+33423324104"
            className="md:hidden fixed z-50 bottom-3 left-4 right-4 flex items-center justify-center gap-2 rounded-full bg-[#3fa0ff] text-[#0b0e13] py-3.5 font-bold shadow-[0_4px_20px_rgba(0,0,0,0.5)] active:bg-[#5ab4ff]"
        >
            <Phone size={20} />
            Appeler le garage
        </a>
    );
}
