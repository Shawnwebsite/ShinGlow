import { Instagram, Facebook, Twitter, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gold/20 px-12 py-10 flex flex-col md:flex-row items-center justify-between text-[10px] uppercase tracking-[0.2em] font-sans opacity-80 gap-8">
      <div className="text-charcoal font-bold">Lahore • Karachi • Islamabad</div>
      <div className="flex gap-8 text-neutral-500">
        <a href="#" className="hover:text-maroon transition-colors">Instagram</a>
        <a href="#" className="hover:text-maroon transition-colors">Facebook</a>
        <a href="#" className="hover:text-maroon transition-colors">Pinterest</a>
        <a href="https://wa.me/923077755987" className="hover:text-maroon transition-colors">WhatsApp</a>
      </div>
      <div className="text-neutral-400">© 2026 Shinglow By Ayesha Qadeer Salon</div>

      {/* Floating WhatsApp Button - Editorial Version */}
      <a 
        href="https://wa.me/923077755987" 
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-12 right-12 z-[100] bg-green-500 text-white px-6 py-4 rounded-full flex items-center justify-center shadow-2xl hover:bg-green-600 transition-all hover:scale-110 active:scale-95 group gap-3 border-2 border-white"
      >
        <MessageCircle size={24} />
        <span className="text-[10px] uppercase font-bold tracking-[0.2em] whitespace-nowrap">
            Chat on WhatsApp
        </span>
      </a>
    </footer>
  );
}
