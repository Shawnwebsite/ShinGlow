import { motion } from 'motion/react';
import { Scissors, Sparkles, Heart, Crown, Palette, Footprints } from 'lucide-react';

const services = [
  {
    category: 'Bridal Artistry',
    items: [
      {
        title: 'Baraat Bridal Makeup',
        desc: 'Traditional signature rich red look with intense gold eyes and heavy jewelry setting.',
        icon: Crown,
        image: 'https://images.unsplash.com/photo-1519415943484-9fa1873496d4?auto=format&fit=crop&q=80&w=800'
      },
      {
        title: 'Walima Elegance',
        desc: 'Soft, sophisticated pastel glows with delicate hair styling for reception brides.',
        icon: Heart,
        image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=800'
      },
      {
        title: 'Mehndi Vibrance',
        desc: 'Fresh, colorful makeup with intricate henna designs and floral jewelry vibes.',
        icon: Palette,
        image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=800'
      }
    ]
  },
  {
    category: 'Salon Specialties',
    items: [
      {
        title: 'Signature Gold Facial',
        desc: 'Authentic 24k gold leaf treatments for that unmatched bridal glow.',
        icon: Sparkles,
        image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800'
      },
      {
        title: 'Royal Hair Styling',
        desc: 'Classic buns, floral braids, and modern volume waves for desi events.',
        icon: Scissors,
        image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=800'
      },
      {
        title: 'Luxury Henna Art',
        desc: 'Marwari and Arabic patterns by our expert mehndi artists.',
        icon: Footprints,
        image: 'https://images.unsplash.com/photo-1627546643265-1888eabe388e?auto=format&fit=crop&q=80&w=800'
      }
    ]
  }
];

export default function Services() {
  return (
    <section id="bridal" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold-dark tracking-[0.6em] uppercase text-[10px] font-bold mb-4 block">Our Portfolio</span>
            <h2 className="serif text-5xl md:text-6xl text-maroon font-light">Signature Services</h2>
          </motion.div>
          <div className="h-[1px] bg-gold w-32 mb-6 hidden md:block"></div>
        </div>

        {services.map((group, groupIndex) => (
          <div key={groupIndex} className="mb-24 last:mb-0">
            <h3 className="text-xs uppercase tracking-[0.4em] text-gold-dark mb-12 flex items-center gap-4">
              <span className="w-2 h-2 bg-maroon rounded-full" />
              {group.category}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {group.items.map((service, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <div className="aspect-[4/5] overflow-hidden mb-8 relative border border-gold/5">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                    />
                    <div className="absolute inset-x-8 bottom-8">
                       <button className="w-full bg-white/90 backdrop-blur-md text-charcoal py-4 text-[10px] font-bold tracking-[0.3em] uppercase opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 hover:bg-maroon hover:text-white">
                        Book Service
                       </button>
                    </div>
                  </div>
                  <div className="text-center px-4">
                    <h4 className="serif text-2xl text-charcoal mb-4 group-hover:text-maroon transition-colors">{service.title}</h4>
                    <div className="w-8 h-[1px] bg-gold mx-auto mb-4" />
                    <p className="text-charcoal/60 text-sm leading-relaxed font-sans font-light">
                      {service.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
