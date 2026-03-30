import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Jenkins',
    role: 'Patient since 2021',
    content: "Absolutely the best dental experience I've ever had. The staff is incredibly welcoming, and the clinic is beautiful and spotless. They completely cured my dental anxiety.",
    rating: 5,
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop',
  },
  {
    name: 'Michael Chen',
    role: 'Patient since 2023',
    content: "I came in for a complete smile makeover with veneers, and the results exceeded my expectations. Dr. Smith is a true artist. Highly recommend to anyone looking for cosmetic work.",
    rating: 5,
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Patient since 2020',
    content: "My entire family comes here, including my two young kids. The pediatric team is so patient and fun. My kids actually look forward to going to the dentist now!",
    rating: 5,
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop',
  },
];

export default function Testimonials() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const yCards = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);

  return (
    <section ref={containerRef} id="reviews" className="py-32 bg-primary text-white overflow-hidden perspective-1000">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Decorative Background */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-4xl bg-accent/5 rounded-full blur-3xl pointer-events-none" />

        <div className="text-center max-w-3xl mx-auto mb-20 relative z-10">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent-light font-semibold tracking-widest uppercase text-xs"
          >
            Patient Stories
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl md:text-5xl lg:text-6xl font-serif font-medium"
          >
            Don't just take our word for it
          </motion.h2>
        </div>

        <motion.div style={{ y: yCards }} className="grid md:grid-cols-3 gap-8 relative z-10 preserve-3d">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 50, rotateY: 15 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.2, ease: "easeOut" }}
              whileHover={{ 
                scale: 1.03, 
                rotateY: 0,
                z: 50,
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)"
              }}
              className="bg-white/5 backdrop-blur-lg border border-white/10 p-10 rounded-[2rem] relative preserve-3d"
            >
              <Quote className="absolute top-10 right-10 w-12 h-12 text-accent/20" style={{ transform: "translateZ(10px)" }} />
              
              <div className="flex gap-1 mb-8" style={{ transform: "translateZ(20px)" }}>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>
              
              <p className="text-gray-300 italic mb-10 relative z-10 leading-relaxed font-light" style={{ transform: "translateZ(30px)" }}>
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center gap-5 mt-auto" style={{ transform: "translateZ(40px)" }}>
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-accent/50"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-semibold text-white">{testimonial.name}</h4>
                  <p className="text-sm text-accent-light/70">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
