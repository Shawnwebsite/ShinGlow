import { motion } from 'motion/react';
import { Phone } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen grid grid-cols-1 md:grid-cols-12 overflow-hidden pt-24">
      {/* Left Visual Side */}
      <div className="md:col-span-7 relative bg-sand overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-10000 hover:scale-110"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1574044536246-048978aee307?q=80&w=2670&auto=format&fit=crop')`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-maroon/70 via-maroon/30 to-transparent z-10" />
        </div>
        
        {/* Floating Ornament Icon */}
        <div className="absolute top-10 right-10 w-32 h-32 border border-gold/20 rounded-full flex items-center justify-center pointer-events-none z-30 opacity-40">
           <div className="w-24 h-24 border border-gold/10 rounded-full flex items-center justify-center">
              <span className="text-gold-dark text-[7px] tracking-[0.5em] animate-pulse uppercase font-sans font-bold">Bridal Heritage</span>
           </div>
        </div>

        <div className="relative z-20 h-full flex flex-col justify-end p-8 lg:p-16 text-white bg-pattern">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-gold uppercase tracking-[0.5em] text-[10px] sm:text-xs mb-6 font-sans font-bold italic">Bridal Services for Mehndi, Barat & Walima</p>
            <h2 className="serif text-5xl sm:text-6xl lg:text-7xl leading-[0.9] font-light mb-8">
              Capturing Your <br/> 
              <span className="italic font-serif">Most Special</span> <br/> 
              <span className="font-bold text-gold uppercase tracking-tighter">Moments</span>
            </h2>
            <p className="max-w-md text-sm font-sans font-light leading-relaxed opacity-90 tracking-wide mb-8">
              We create stunning Pakistani bridal looks that celebrate your unique beauty and cultural heritage. From rich red lehengas to soft Walima glows.
            </p>
            
            <a href="tel:03077755987" className="inline-flex items-center gap-3 bg-white text-maroon px-8 py-4 text-[10px] uppercase tracking-[0.3em] font-sans font-bold hover:bg-gold hover:text-white transition-all">
              <Phone size={14} />
              Call Now: 0307-7755987
            </a>
          </motion.div>
        </div>
      </div>

      {/* Right Content/Action Side */}
      <div className="md:col-span-5 flex flex-col p-12 lg:p-20 bg-white bg-pattern relative">
        <div className="flex justify-between items-start mb-16">
          <div className="h-[1px] bg-gold w-20 mt-3"></div>
          <div className="text-right">
            <span className="block text-[10px] uppercase tracking-tighter opacity-40 italic font-serif">Ayesha Qadeer Artist</span>
            <span className="block text-[10px] uppercase tracking-[0.2em] font-sans font-bold text-gold-dark">Mehndi • Barat • Walima</span>
          </div>
        </div>

        <div className="mb-12">
          <h3 className="text-xs uppercase tracking-[0.3em] text-gold-dark mb-8 font-sans font-bold">Bridal Artistry</h3>
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-pink-soft pb-4 group cursor-pointer">
              <span className="serif text-xl group-hover:text-maroon transition-colors duration-300">Baraat Bridal Look</span>
              <span className="text-[10px] font-sans font-bold text-neutral-400 group-hover:text-gold transition-colors italic">RED & GOLD</span>
            </div>
            <div className="flex items-center justify-between border-b border-pink-soft pb-4 group cursor-pointer">
              <span className="serif text-xl group-hover:text-maroon transition-colors duration-300">Walima Sophistication</span>
              <span className="text-[10px] font-sans font-bold text-neutral-400 group-hover:text-gold transition-colors italic">PASTEL GLOW</span>
            </div>
            <div className="flex items-center justify-between border-b border-pink-soft pb-4 group cursor-pointer">
              <span className="serif text-xl group-hover:text-maroon transition-colors duration-300">Mehndi Vibrance</span>
              <span className="text-[10px] font-sans font-bold text-neutral-400 group-hover:text-gold transition-colors italic">FLORAL GLAM</span>
            </div>
          </div>
        </div>

        <div className="mt-auto flex flex-col gap-5">
           <button className="bg-maroon text-white py-5 px-10 text-[11px] uppercase tracking-[0.3em] font-sans font-bold hover:bg-maroon-dark transition-all flex justify-between items-center group shadow-xl shadow-maroon/10">
              Book Appointment
              <span className="group-hover:translate-x-2 transition-transform">→</span>
            </button>
            <div className="grid grid-cols-2 gap-4">
              <button className="border border-maroon text-maroon py-4 text-[10px] uppercase tracking-widest font-sans font-bold hover:bg-maroon hover:text-white transition-all">View Gallery</button>
              <button className="border border-green-500 text-green-600 py-4 text-[10px] uppercase tracking-widest font-sans font-bold flex items-center justify-center gap-2 hover:bg-green-50 transition-all">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div> WhatsApp
              </button>
            </div>
        </div>
      </div>
    </section>
  );
}
