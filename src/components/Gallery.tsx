import { motion } from 'motion/react';

const galleryImages = [
  { url: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=800', category: 'Barat Bridal' },
  { url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=800', category: 'Mehndi Look' },
  { url: 'https://images.unsplash.com/photo-1519415943484-9fa1873496d4?q=80&w=800', category: 'Walima Grace' },
  { url: 'https://images.unsplash.com/photo-1574044536246-048978aee307?q=80&w=800', category: 'Traditional Jewelry' },
  { url: 'https://images.unsplash.com/photo-1627546643265-1888eabe388e?q=80&w=800', category: 'Henna Art' },
  { url: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=800', category: 'Party Glamour' },
];

export default function Gallery() {
  const sections = ['Mehndi Looks', 'Barat Bridal Makeup', 'Walima Makeup', 'Party Makeup'];

  return (
    <section id="gallery" className="section-padding bg-cream bg-pattern">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 flex flex-col items-center">
          <span className="text-gold-dark tracking-[0.8em] uppercase text-[10px] font-bold mb-6 block">The Visual Portfolio</span>
          <h2 className="serif text-5xl md:text-6xl text-maroon font-light mb-8 text-center uppercase tracking-tighter">Collections</h2>
          
          <div className="flex flex-wrap justify-center gap-6 mt-4">
            {sections.map((s, i) => (
              <span key={i} className="text-[9px] uppercase tracking-[0.4em] font-sans font-bold text-neutral-400 border border-gold/10 px-4 py-2 hover:text-gold hover:border-gold transition-all cursor-crosshair">
                {s}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {galleryImages.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="relative aspect-[3/4] overflow-hidden group border border-gold/5 bg-white p-2"
            >
              <div className="relative h-full w-full overflow-hidden">
                <img 
                  src={img.url} 
                  alt={`Pakistani Bridal ${img.category}`} 
                  className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105" 
                />
                <div className="absolute inset-x-4 bottom-4">
                     <div className="p-5 bg-white/95 backdrop-blur-md opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 text-center shadow-2xl">
                          <span className="serif text-xl text-maroon tracking-widest italic">{img.category}</span>
                     </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-20 text-center">
            <button className="border-b border-maroon text-maroon pb-2 text-[11px] uppercase tracking-[0.4em] font-sans font-bold hover:text-gold transition-all duration-300">
                Explore More on Instagram
            </button>
        </div>
      </div>
    </section>
  );
}
