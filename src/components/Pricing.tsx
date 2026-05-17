import { motion } from 'motion/react';
import { Star } from 'lucide-react';

const packages = [
  {
    name: 'Mehndi Glow',
    price: 'Rs. 18,000',
    features: ['Mehndi Makeup', 'Floral Jewelry Setting', 'Traditional Braid', 'Dewy Skin Prep', 'Complementary Henna'],
    bestFor: 'Mehndi Bride'
  },
  {
    name: 'Royal Baraat',
    price: 'Rs. 25,000',
    features: ['Signature Bridal Makeup', 'Heavy Jewelry Fixation', 'Dupatta Setting', 'HD Long-wear Finish', 'Touch-up Kit'],
    bestFor: 'The Main Day',
    featured: true
  },
  {
    name: 'Walima Grace',
    price: 'Rs. 22,000',
    features: ['Soft Sophisticated Glam', 'Modern Voluminous Hair', 'Veil & Jewelry Setting', 'Pearl Glow Finish', 'Special Relaxing Skin Prep'],
    bestFor: 'Reception'
  }
];

export default function Pricing() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 text-charcoal">
          <span className="text-gold-dark tracking-[0.6em] uppercase text-[10px] font-bold mb-4 block">Tailored Elegance</span>
          <h2 className="serif text-5xl md:text-6xl text-maroon font-light mb-8">Bridal Collections</h2>
          <div className="w-1 h-1 bg-gold mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-gold/10">
          {packages.map((pkg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 0 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className={`relative p-12 flex flex-col items-center text-center border-gold/10 ${idx !== packages.length - 1 ? 'md:border-r' : ''} ${pkg.featured ? 'bg-sand/30 shadow-inner' : 'bg-white'}`}
            >
              {pkg.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-maroon text-white px-8 py-2 text-[8px] font-bold uppercase tracking-[0.3em]">
                  Recommended
                </div>
              )}
              
              <span className="text-[10px] uppercase tracking-widest text-gold-dark font-bold mb-6 block opacity-60 italic font-serif">{pkg.bestFor}</span>
              <h3 className="serif text-3xl text-maroon mb-4">{pkg.name}</h3>
              <div className="text-2xl font-bold text-charcoal mb-10 tracking-tighter">{pkg.price}</div>
              
              <ul className="space-y-4 mb-12 flex-1">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="text-[11px] uppercase tracking-widest text-charcoal/60 font-medium">
                    {feature}
                  </li>
                ))}
              </ul>
              
              <button className={`w-full py-5 text-[10px] font-bold uppercase tracking-[0.4em] transition-all duration-500 ${pkg.featured ? 'bg-maroon text-white hover:bg-gold' : 'border border-gold text-gold hover:bg-gold hover:text-white'}`}>
                Inquire now
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
