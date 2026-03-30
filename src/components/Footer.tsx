import { Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary pt-20 pb-10 border-t border-white/5 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-16">
          
          {/* Brand */}
          <div className="space-y-8">
            <a href="#" className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-primary font-serif text-2xl font-bold group-hover:scale-105 transition-transform duration-300">
                DA
              </div>
              <span className="font-serif text-2xl font-medium tracking-tight text-white">
                Dallas Affordable <span className="text-accent italic">Dentistry</span>
              </span>
            </a>
            <p className="text-sm leading-relaxed font-light">
              Providing world-class, affordable dental care to the Dallas community. 
              Your smile is our priority.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-primary transition-all hover:scale-110">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-primary transition-all hover:scale-110">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-primary transition-all hover:scale-110">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-serif font-medium mb-8 text-lg">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="hover:text-accent transition-colors font-light">Home</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors font-light">Services</a></li>
              <li><a href="#about" className="hover:text-accent transition-colors font-light">About Us</a></li>
              <li><a href="#reviews" className="hover:text-accent transition-colors font-light">Patient Reviews</a></li>
              <li><a href="#contact" className="hover:text-accent transition-colors font-light">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-serif font-medium mb-8 text-lg">Services</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-accent transition-colors font-light">General Dentistry</a></li>
              <li><a href="#" className="hover:text-accent transition-colors font-light">Cosmetic Dentistry</a></li>
              <li><a href="#" className="hover:text-accent transition-colors font-light">Dental Implants</a></li>
              <li><a href="#" className="hover:text-accent transition-colors font-light">Orthodontics</a></li>
              <li><a href="#" className="hover:text-accent transition-colors font-light">Pediatric Care</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-serif font-medium mb-8 text-lg">Stay Updated</h4>
            <p className="text-sm mb-6 font-light">Subscribe to our newsletter for dental tips and exclusive offers.</p>
            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full px-5 py-3 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:border-accent text-white placeholder:text-gray-600 transition-colors font-light"
              />
              <button className="w-full px-5 py-3 bg-accent hover:bg-accent/90 text-primary rounded-xl font-medium transition-colors">
                Subscribe
              </button>
            </form>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-light">
          <p>&copy; {new Date().getFullYear()} Dallas Affordable Dentistry. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
