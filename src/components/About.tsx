import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export default function About() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Parallax effects for the image grid
  const y1 = useTransform(scrollYProgress, [0, 1], ["15%", "-15%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  const features = [
    'Family-focused & comprehensive care',
    'Affordable rates for all treatments',
    'Honest care with high integrity',
    'Patient education focused',
  ];

  return (
    <section ref={containerRef} id="about" className="py-32 bg-surface overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          {/* Image Grid with 3D Parallax */}
          <div className="relative perspective-1000">
            <div className="grid grid-cols-2 gap-6 preserve-3d">
              <motion.div
                style={{ y: y1 }}
                className="space-y-6 pt-12"
              >
                <img
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2068&auto=format&fit=crop"
                  alt="Modern dental clinic"
                  className="w-full h-72 object-cover rounded-3xl shadow-2xl"
                  referrerPolicy="no-referrer"
                />
                <img
                  src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=2070&auto=format&fit=crop"
                  alt="Dental tools"
                  className="w-full h-56 object-cover rounded-3xl shadow-xl"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              <motion.div
                style={{ y: y2 }}
                className="space-y-6"
              >
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=2070&auto=format&fit=crop"
                  alt="Happy patient"
                  className="w-full h-56 object-cover rounded-3xl shadow-xl"
                  referrerPolicy="no-referrer"
                />
                <img
                  src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2080&auto=format&fit=crop"
                  alt="Doctor consulting"
                  className="w-full h-72 object-cover rounded-3xl shadow-2xl"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </div>
            
            {/* Decorative Element */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-accent/10 rounded-full blur-3xl -z-10" />
          </div>

          {/* Content */}
          <div className="relative z-10">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-accent font-semibold tracking-widest uppercase text-xs"
            >
              Why Choose Us
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.1 }}
              className="mt-4 text-4xl md:text-5xl lg:text-6xl font-serif font-medium text-primary leading-tight"
            >
              Exceptional dentistry you can trust.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-lg text-gray-600 leading-relaxed font-light"
            >
              We strive to provide honest dental care with a strong sense of integrity. 
              Our focus on patient education equips you to make guided decisions about your oral health, 
              backed by Dr. Morris's 12+ years of clinical expertise.
            </motion.p>

            <motion.ul
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.3 }}
              className="mt-10 space-y-5"
            >
              {features.map((feature, index) => (
                <li key={index} className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-accent-light flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-accent" />
                  </div>
                  <span className="text-primary font-medium">{feature}</span>
                </li>
              ))}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.4 }}
              className="mt-12"
            >
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-10 py-4 text-base font-medium text-white bg-primary rounded-full hover:bg-primary/90 transition-all hover:scale-105 shadow-xl shadow-primary/20"
              >
                Meet Our Team
              </a>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
