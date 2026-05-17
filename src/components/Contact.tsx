import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-cream">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-none overflow-hidden flex flex-col lg:flex-row border border-gold/10">
          {/* Info Side */}
          <div className="bg-maroon p-16 lg:w-2/5 text-white relative overflow-hidden">
            <span className="text-gold tracking-[0.5em] uppercase text-[10px] font-bold mb-8 block">Reach Out</span>
            <h2 className="serif text-5xl mb-16 leading-tight font-light">Join Our Studio <br /><span className="italic">Experience</span></h2>
            
            <div className="space-y-10">
              <div className="flex items-start gap-6">
                <div className="mt-1 w-2 h-2 bg-gold rounded-full flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-[10px] tracking-[0.4em] uppercase mb-2 text-gold">Location</h4>
                  <p className="text-white/80 font-light text-sm tracking-wide">Main Boulevard, Gulberg, <br />Lahore, Pakistan</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="mt-1 w-2 h-2 bg-gold rounded-full flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-[10px] tracking-[0.4em] uppercase mb-2 text-gold">Inquiries</h4>
                  <p className="text-white/80 font-light text-sm tracking-wide">0307-7755987</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="mt-1 w-2 h-2 bg-gold rounded-full flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-[10px] tracking-[0.4em] uppercase mb-2 text-gold">Studio Hours</h4>
                  <p className="text-white/80 font-light text-sm tracking-wide leading-relaxed">Mon - Sat: 11 AM - 8 PM <br />Sunday: Prior Bookings Only</p>
                </div>
              </div>
            </div>

            <div className="mt-20 pt-10 border-t border-white/10">
                 <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-gold-dark">Est. 2012 in Lahore</p>
            </div>
          </div>

          {/* Form Side */}
          <div className="p-12 lg:p-20 flex-1 bg-white bg-pattern">
            <h3 className="serif text-4xl text-charcoal mb-4 font-light">Book Your Appointment</h3>
            <p className="text-xs uppercase tracking-[0.3em] font-bold text-gold-dark mb-12">Experience the Shinglow Transformation</p>
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                <div className="border-b border-neutral-100 pb-2">
                  <label className="block text-[9px] uppercase tracking-[0.3em] font-bold text-gold-dark mb-4">Full Name</label>
                  <input type="text" className="w-full bg-transparent text-sm placeholder:opacity-30 focus:outline-none focus:border-b focus:border-gold transition-all" placeholder="YOUR FULL NAME" />
                </div>
                <div className="border-b border-neutral-100 pb-2">
                  <label className="block text-[9px] uppercase tracking-[0.3em] font-bold text-gold-dark mb-4">Phone Number</label>
                  <input type="tel" className="w-full bg-transparent text-sm placeholder:opacity-30 focus:outline-none focus:border-b focus:border-gold transition-all" placeholder="MOB: 03XX XXXXXXX" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                <div className="border-b border-neutral-100 pb-2">
                  <label className="block text-[9px] uppercase tracking-[0.3em] font-bold text-gold-dark mb-4">Select Date</label>
                  <input type="date" className="w-full bg-transparent text-sm focus:outline-none uppercase" />
                </div>
                <div className="border-b border-neutral-100 pb-2">
                  <label className="block text-[9px] uppercase tracking-[0.3em] font-bold text-gold-dark mb-4">Service Type</label>
                  <select className="w-full bg-transparent text-xs uppercase tracking-widest font-bold focus:outline-none appearance-none cursor-pointer">
                    <option>Baraat Bridal Makeup</option>
                    <option>Walima Sophistication</option>
                    <option>Mehndi Vibrance</option>
                    <option>Party Makeup</option>
                    <option>Luxury Facial</option>
                    <option>Hair Styling</option>
                  </select>
                </div>
              </div>
              <div className="border-b border-neutral-100 pb-2">
                <label className="block text-[9px] uppercase tracking-[0.3em] font-bold text-gold-dark mb-4">Notes / Vision</label>
                <textarea rows={3} className="w-full bg-transparent text-sm placeholder:opacity-30 focus:outline-none resize-none" placeholder="TELL US ABOUT YOUR EVENT..."></textarea>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button type="submit" className="flex-1 bg-maroon text-white py-6 text-[11px] font-bold uppercase tracking-[0.4em] hover:bg-gold transition-all duration-500 shadow-xl shadow-maroon/10">
                  Book Now
                </button>
                <a 
                  href="https://wa.me/923077755987" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-1 bg-green-600 text-white py-6 text-[11px] font-bold uppercase tracking-[0.4em] hover:bg-green-700 transition-all duration-500 flex items-center justify-center gap-3"
                >
                  <MessageCircle size={18} />
                  WhatsApp Booking
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
