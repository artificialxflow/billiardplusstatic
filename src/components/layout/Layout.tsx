import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ShoppingCart, User, Search, ChevronDown } from 'lucide-react';
import { Button } from '../ui/Common';
import { Link } from 'react-router-dom';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'صفحه اصلی', href: '/' },
    { name: 'فروشگاه محصولات', href: '/shop' },
    { name: 'گالری لوکس', href: '#gallery' },
    { name: 'درباره برند', href: '#about' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 h-20 flex items-center shrink-0 ${
        isScrolled ? 'glass-nav' : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-8">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center shadow-lg shadow-amber-900/20">
              <div className="w-4 h-4 bg-black rounded-full" />
            </div>
            <span className="text-2xl font-bold tracking-tighter text-luxury-gold">
              BILLIARD PLUS
            </span>
          </Link>

          {/* Navigation - Desktop */}
          <nav className="hidden lg:flex items-center gap-6 mt-1">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.href}
                className="text-sm font-light opacity-70 hover:opacity-100 hover:text-luxury-gold transition-all"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        {/* Actions/Mobile Toggle */}
        <div className="flex items-center gap-4">
          <Link to="/login" className="hidden md:block">
            <button className="px-5 py-2 border border-luxury-gold text-luxury-gold rounded-sm text-sm hover:bg-luxury-gold hover:text-black transition-all">
              ورود به پنل کاربری
            </button>
          </Link>
          <button 
            className="lg:hidden text-white hover:text-luxury-gold transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 300 }}
            className="fixed inset-0 z-40 bg-matte-black lg:hidden"
          >
            <div className="flex flex-col h-full p-10 pt-24">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.href}
                  className="text-2xl font-bold py-4 border-b border-white/5 hover:text-luxury-gold transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="mt-auto">
                <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button className="w-full">پنل کاربری</Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};


export const Footer = () => {
  return (
    <footer className="h-16 bg-black border-t border-white/5 flex items-center shrink-0 mt-auto">
      <div className="container mx-auto px-12 flex items-center justify-between">
        <div className="flex gap-8 text-[11px] font-light opacity-40 uppercase tracking-widest">
          <span>Professional Logistics</span>
          <span>Precision Engineering</span>
          <span>Premium Materials</span>
        </div>
        <div className="flex items-center gap-6">
          <span className="text-[11px] opacity-40">© ۲۰۲۴ Billiard Plus Luxury Brand</span>
          <div className="flex gap-3 opacity-60">
            <div className="w-2 h-2 rounded-full bg-white" />
            <div className="w-2 h-2 rounded-full bg-white" />
            <div className="w-2 h-2 rounded-full bg-white" />
          </div>
        </div>
      </div>
    </footer>
  );
};
