import { motion } from 'motion/react';
import { MapPin, Phone, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-surface relative overflow-hidden perspective-1000">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/5 rounded-bl-[200px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gray-200/50 rounded-tr-[200px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          {/* Contact Info */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-accent font-semibold tracking-widest uppercase text-xs"
            >
              Get in Touch
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mt-4 text-4xl md:text-5xl lg:text-6xl font-serif font-medium leading-tight mb-10 text-primary"
            >
              Ready for an affordable <br />
              <span className="text-accent italic">smile makeover?</span>
            </motion.h2>

            <div className="space-y-10">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex items-start gap-6"
              >
                <div className="w-14 h-14 rounded-full bg-white shadow-lg flex items-center justify-center flex-shrink-0 border border-gray-100">
                  <MapPin className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-serif font-medium mb-2 text-primary">Visit Us</h3>
                  <p className="text-gray-600 font-light leading-relaxed">1441 North Cockrell Hill<br />Dallas, TX 75211</p>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex items-start gap-6"
              >
                <div className="w-14 h-14 rounded-full bg-white shadow-lg flex items-center justify-center flex-shrink-0 border border-gray-100">
                  <Phone className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-serif font-medium mb-2 text-primary">Call Us</h3>
                  <p className="text-gray-600 font-light leading-relaxed">(214) 330-7771</p>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="flex items-start gap-6"
              >
                <div className="w-14 h-14 rounded-full bg-white shadow-lg flex items-center justify-center flex-shrink-0 border border-gray-100">
                  <Clock className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-xl font-serif font-medium mb-2 text-primary">Hours</h3>
                  <p className="text-gray-600 font-light leading-relaxed">Mon-Fri: 9:00 AM - 5:00 PM (Wed by Appt)<br />Sat - Sun: Closed</p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, rotateY: 15, x: 50 }}
            whileInView={{ opacity: 1, rotateY: 0, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="bg-white rounded-[2.5rem] p-10 md:p-12 shadow-2xl shadow-primary/5 text-primary border border-gray-100 preserve-3d"
          >
            <h3 className="text-3xl font-serif font-medium mb-8" style={{ transform: "translateZ(20px)" }}>Request an Appointment</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()} style={{ transform: "translateZ(30px)" }}>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">First Name</label>
                  <input 
                    type="text" 
                    className="w-full px-5 py-4 rounded-2xl bg-surface border border-transparent focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                    placeholder="John"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Last Name</label>
                  <input 
                    type="text" 
                    className="w-full px-5 py-4 rounded-2xl bg-surface border border-transparent focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                    placeholder="Doe"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Email</label>
                <input 
                  type="email" 
                  className="w-full px-5 py-4 rounded-2xl bg-surface border border-transparent focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Phone</label>
                <input 
                  type="tel" 
                  className="w-full px-5 py-4 rounded-2xl bg-surface border border-transparent focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                  placeholder="(214) 330-7771"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Service Needed</label>
                <select className="w-full px-5 py-4 rounded-2xl bg-surface border border-transparent focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all appearance-none">
                  <option>General Checkup</option>
                  <option>Cosmetic Consultation</option>
                  <option>Dental Implants</option>
                  <option>Orthodontics</option>
                  <option>Other</option>
                </select>
              </div>

              <button className="w-full py-5 mt-4 text-white bg-primary hover:bg-primary/90 rounded-2xl font-medium transition-all hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-1">
                Submit Request
              </button>
              <p className="text-xs text-gray-500 text-center mt-6 font-light">
                We will contact you within 24 hours to confirm your appointment.
              </p>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
