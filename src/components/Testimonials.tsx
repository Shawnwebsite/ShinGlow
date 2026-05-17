import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Sobia Khan',
    role: 'Baraat Bride',
    content: 'Ayesha is a magician! My Baraat look was exactly what I dreamed of. The makeup stayed fresh all night and the gold jewelry was complemented so well by her artistry.',
    rating: 5
  },
  {
    name: 'Fatima Ahmed',
    role: 'Walima Bride',
    content: 'Best beauty salon in Pakistan! The staff is so professional and the environment is very luxurious. My soft pastel Walima look got so many compliments.',
    rating: 5
  },
  {
    name: 'Zainab Qureshi',
    role: 'Party Guest',
    content: 'I visited for a simple party makeup but felt like a queen. The signature glow they provide is truly unmatched. Definitely my go-to salon now.',
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="section-padding bg-cream text-center overflow-hidden">
      <div className="max-w-7xl mx-auto relative">
        <div className="relative z-10">
          <span className="text-gold-dark tracking-[0.6em] uppercase text-[10px] font-bold mb-6 block">The Testimonials</span>
          <h2 className="serif text-5xl md:text-6xl text-maroon font-light mb-20 leading-tight">Word from our Brides</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {reviews.map((review, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2 }}
                viewport={{ once: true }}
                className="flex flex-col items-center"
              >
                <div className="flex justify-center mb-8 gap-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <div key={i} className="w-1 h-1 bg-gold rounded-full" />
                  ))}
                </div>
                <p className="text-charcoal/70 italic mb-10 leading-relaxed font-serif text-lg">
                  "{review.content}"
                </p>
                <div className="h-[1px] bg-gold/30 w-12 mb-6"></div>
                <h4 className="serif text-xl text-maroon mb-1">{review.name}</h4>
                <span className="text-[9px] uppercase tracking-[0.3em] text-gold-dark font-bold">{review.role}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
