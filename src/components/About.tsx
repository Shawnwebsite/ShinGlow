import { motion } from 'motion/react';
import { Check } from 'lucide-react';

export default function About() {
  const highlights = [
    '10+ Years of Bridal Expertise',
    'Certified Pakistani Makeup Artists',
    'Premium International Product Lines',
    'Personalized Consultation Room',
    'Hygienic & Luxurious Environment',
    'Signature Glowing Skin Artistry'
  ];

  return (
    <section id="about" className="section-padding bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          {/* Image Side */}
          <div className="flex-1 relative">
            <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.8 }}
               className="relative z-10 rounded-none overflow-hidden aspect-[3/4] shadow-2xl border-[12px] border-white"
            >
              <img 
                src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=1000" 
                alt="Ayesha Qadeer at work" 
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            {/* Decoration */}
            <div className="absolute top-10 -right-10 w-40 h-[1px] bg-gold hidden lg:block" />
          </div>

          {/* Content Side */}
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-gold-dark tracking-[0.6em] uppercase text-[10px] font-bold mb-6 block">Legacy of Artistry</span>
              <h2 className="serif text-5xl md:text-6xl text-maroon font-light mb-10 leading-tight">
                Shinglow By <br />Ayesha Qadeer
              </h2>
              <p className="text-charcoal/80 leading-relaxed tracking-wide mb-8 font-sans font-light text-lg">
                Founded with a singular vision to redefine the Pakistani bridal experience, Shinglow has become a sanctuary for timeless elegance. 
              </p>
              <p className="text-charcoal/70 leading-relaxed tracking-wide mb-12 font-sans font-light">
                Ayesha Qadeer's approach blends traditional heritage with modern sophistication, ensuring every bride feels like a masterpiece. Our studio is not just a salon; it's a curated experience of luxury and grace.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-12 mb-16 border-t border-gold/10 pt-10">
                {highlights.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 group">
                    <div className="w-1.5 h-1.5 bg-maroon rounded-full" />
                    <span className="text-xs uppercase tracking-widest font-bold text-charcoal group-hover:text-maroon transition-colors">{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-12">
                <div className="flex flex-col">
                  <span className="serif text-4xl text-maroon font-light">15k+</span>
                  <span className="text-[10px] uppercase tracking-widest text-gold-dark font-bold">Bridal Stories</span>
                </div>
                <div className="w-[1px] h-10 bg-gold/20" />
                <div className="flex flex-col">
                  <span className="serif text-4xl text-maroon font-light">10yr</span>
                  <span className="text-[10px] uppercase tracking-widest text-gold-dark font-bold">Of Excellence</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
