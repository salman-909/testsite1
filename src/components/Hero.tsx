import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Star } from 'lucide-react';

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacityText = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const yImage = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const scaleImage = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  return (
    <section ref={ref} id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-surface perspective-1000">
      {/* Background Elements */}
      <motion.div style={{ y: yText }} className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-accent-light/50 rounded-bl-[100px] md:rounded-bl-[200px]" />
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 -left-20 w-72 h-72 bg-gray-200/50 rounded-full blur-3xl" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <motion.div style={{ y: yText, opacity: opacityText }} className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-100 shadow-sm mb-8"
            >
              <span className="flex items-center gap-1 text-accent">
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
              </span>
              <span className="text-xs font-semibold text-primary uppercase tracking-widest">
                Affordable Dentist Dallas, Texas
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20, rotateX: 20 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ type: "spring", stiffness: 80, damping: 20, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-serif font-medium text-primary leading-[1.1] mb-6 text-balance preserve-3d"
            >
              Dentistry for your <br />
              <span className="text-accent italic">Entire Family.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 80, damping: 20, delay: 0.2 }}
              className="text-lg text-gray-600 mb-10 max-w-lg leading-relaxed font-light"
            >
              Family-focused practice offering comprehensive dental treatment for all ages at an affordable rate. 
              Let our exceptional team introduce you to a fun, pleasant dentistry experience.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 80, damping: 20, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-5"
            >
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white bg-primary rounded-full hover:bg-primary/90 transition-all hover:scale-105 gap-2 group shadow-xl shadow-primary/20"
              >
                Book Consultation
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-primary bg-white border border-gray-200 rounded-full hover:bg-gray-50 transition-all hover:scale-105 shadow-sm"
              >
                Explore Services
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="mt-16 grid grid-cols-3 gap-8 pt-8 border-t border-gray-200/60"
            >
              <div>
                <div className="text-3xl font-serif font-semibold text-primary">12<span className="text-accent">+</span></div>
                <div className="text-xs text-gray-500 mt-2 uppercase tracking-wider font-medium">Years Exp</div>
              </div>
              <div>
                <div className="text-3xl font-serif font-semibold text-primary">5k<span className="text-accent">+</span></div>
                <div className="text-xs text-gray-500 mt-2 uppercase tracking-wider font-medium">Happy Smiles</div>
              </div>
              <div>
                <div className="text-3xl font-serif font-semibold text-primary">4.9</div>
                <div className="text-xs text-gray-500 mt-2 uppercase tracking-wider font-medium">Google Rating</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Image Content */}
          <motion.div
            style={{ y: yImage, scale: scaleImage }}
            initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ type: "spring", stiffness: 60, damping: 25, delay: 0.2 }}
            className="relative lg:h-[650px] flex items-center justify-center preserve-3d"
          >
            <div className="relative w-full max-w-md mx-auto aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1974&auto=format&fit=crop"
                alt="Smiling patient"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
            </div>
            
            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, x: 30, y: 30, translateZ: 50 }}
              animate={{ opacity: 1, x: 0, y: 0, translateZ: 50 }}
              transition={{ type: "spring", stiffness: 80, damping: 15, delay: 1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="absolute bottom-12 -left-8 md:-left-16 bg-white/90 backdrop-blur-md p-5 rounded-2xl shadow-2xl flex items-center gap-5 border border-white/50"
            >
              <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center shadow-lg shadow-accent/30">
                <span className="text-white font-bold text-2xl">✓</span>
              </div>
              <div>
                <p className="text-base font-semibold text-primary">High-Quality Care</p>
                <p className="text-sm text-gray-600 font-medium">Affordable Rates</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
