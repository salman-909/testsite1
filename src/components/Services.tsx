import { motion } from 'motion/react';
import { Stethoscope, Smile, Sparkles, ShieldCheck } from 'lucide-react';

const services = [
  {
    title: 'General & Family Dentistry',
    description: 'Pediatric care, extractions, root canals, and preventative treatments to keep your whole family healthy.',
    icon: Stethoscope,
    color: 'bg-slate-100 text-slate-700',
  },
  {
    title: 'Cosmetic Dentistry',
    description: 'Transform your smile with porcelain veneers, crowns, and professional Zoom! teeth whitening.',
    icon: Sparkles,
    color: 'bg-amber-50 text-amber-700',
  },
  {
    title: 'Orthodontics',
    description: 'Straighten your teeth discreetly with Invisalign® Clear Aligners or traditional braces.',
    icon: Smile,
    color: 'bg-emerald-50 text-emerald-700',
  },
  {
    title: 'Prosthodontics',
    description: 'Restore full function and aesthetics with custom dentures, denture repairs, and dental bridges.',
    icon: ShieldCheck,
    color: 'bg-blue-50 text-blue-700',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 bg-white relative perspective-1000">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent font-semibold tracking-widest uppercase text-xs"
          >
            Our Services
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl md:text-5xl lg:text-6xl font-serif font-medium text-primary"
          >
            Comprehensive care for your perfect smile
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-lg text-gray-600 font-light"
          >
            From routine checkups to advanced restorative procedures, we offer a full spectrum of dental services under one roof.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50, rotateX: 10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 + 0.2, ease: "easeOut" }}
              whileHover={{ 
                y: -10, 
                rotateX: 5, 
                rotateY: -5,
                scale: 1.02,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)"
              }}
              className="group p-8 rounded-[2rem] bg-surface hover:bg-white border border-gray-100 transition-colors duration-300 preserve-3d"
            >
              <div 
                className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 ${service.color} transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}
                style={{ transform: "translateZ(20px)" }}
              >
                <service.icon className="w-8 h-8" />
              </div>
              <h3 
                className="text-2xl font-serif font-medium text-primary mb-4"
                style={{ transform: "translateZ(30px)" }}
              >
                {service.title}
              </h3>
              <p 
                className="text-gray-600 leading-relaxed font-light"
                style={{ transform: "translateZ(20px)" }}
              >
                {service.description}
              </p>
              <div 
                className="mt-8 flex items-center text-accent font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ transform: "translateZ(40px)" }}
              >
                Learn more <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
