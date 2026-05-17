import { motion } from 'motion/react';
import { Phone, MessageCircle, Instagram, Facebook, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Bridal Services', href: '#bridal' },
    { name: 'Beauty Services', href: '#beauty' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-cream/90 backdrop-blur-sm border-b border-gold/20">
      <div className="max-w-7xl mx-auto px-12">
        <div className="flex justify-between items-center h-24">
          {/* Logo */}
          <div className="flex flex-col cursor-pointer group">
            <h1 className="serif text-2xl font-bold tracking-[0.2em] text-maroon group-hover:text-gold transition-colors duration-500 uppercase">
              SHINGLOW
            </h1>
            <span className="text-[9px] tracking-[0.4em] font-sans font-bold text-gold-dark uppercase">By Ayesha Qadeer Salon</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[11px] uppercase tracking-[0.25em] font-sans font-medium text-charcoal hover:text-maroon border-b border-transparent hover:border-maroon transition-all duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Contact Icons */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex flex-col items-end">
              <span className="text-[11px] font-sans font-bold text-maroon">0307-7755987</span>
              <span className="text-[9px] uppercase tracking-wider opacity-60">Custom Bookings</span>
            </div>
            <a 
              href="tel:03077755987"
              className="bg-maroon text-white px-6 py-3 text-[10px] uppercase tracking-[0.3em] font-sans font-bold hover:bg-gold transition-all shadow-lg shadow-maroon/20"
            >
              Call Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-maroon hover:text-gold transition-colors"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-beige border-b border-gold/10 px-4 py-8"
        >
          <div className="flex flex-col space-y-6 items-center">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-sm uppercase tracking-[0.2em] font-medium text-neutral-800"
              >
                {link.name}
              </a>
            ))}
            <div className="flex space-x-8 pt-4">
              <a href="https://wa.me/923077755987" className="text-neutral-700">
                <MessageCircle size={24} />
              </a>
              <a href="tel:+923077755987" className="text-neutral-700">
                <Phone size={24} />
              </a>
            </div>
            <button className="w-full bg-gold-gradient text-white px-8 py-3 rounded-full text-sm uppercase tracking-widest font-semibold">
              Book Appointment
            </button>
          </div>
        </motion.div>
      )}
    </header>
  );
}
