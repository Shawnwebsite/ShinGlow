import { motion } from 'motion/react';
import { Plus, Minus } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  {
    q: "How far in advance should I book my bridal makeup?",
    a: "We recommend booking at least 3-6 months in advance for peak wedding seasons in Pakistan to ensure availability on your preferred dates."
  },
  {
    q: "Do you offer on-site home services for brides?",
    a: "Yes, we provide luxury on-site services for Baraat and Walima events within Lahore. For other cities, travel and accommodation charges apply."
  },
  {
    q: "What products do you use for bridal makeup?",
    a: "We use high-end international brands including MAC, Bobbi Brown, Charlotte Tilbury, and Huda Beauty, curated specifically for south-asian skin tones."
  },
  {
    q: "Do you provide a makeup trial?",
    a: "Yes, consultations and mini-trials can be booked as part of our premium bridal packages."
  }
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section className="py-24 bg-beige">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="text-gold tracking-[0.4em] uppercase text-xs font-bold mb-4 block">Information</span>
          <h2 className="serif text-4xl md:text-5xl text-maroon font-medium mb-6">Frequently Asked</h2>
          <div className="w-24 h-[1px] bg-gold mx-auto" />
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border-b border-gold/10">
              <button
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full py-6 flex items-center justify-between text-left group"
              >
                <span className="serif text-lg md:text-xl text-neutral-800 group-hover:text-gold transition-colors">{faq.q}</span>
                <div className="text-gold">
                  {openIdx === idx ? <Minus size={20} /> : <Plus size={20} />}
                </div>
              </button>
              <motion.div
                initial={false}
                animate={{ height: openIdx === idx ? 'auto' : 0, opacity: openIdx === idx ? 1 : 0 }}
                className="overflow-hidden"
              >
                <p className="pb-8 text-neutral-500 text-sm leading-relaxed">
                  {faq.a}
                </p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
