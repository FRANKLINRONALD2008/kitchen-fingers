import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';
import Cart from './Cart';
import { useCart } from '../context/CartContext';
import { useApp } from '../context/AppContext';

const WHATSAPP_NUMBER = '2348000000000';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const { cartCount } = useCart();
  const { isOpen, showCookieConsent, acceptCookies, scrollProgress } = useApp();
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
      setShowBackToTop(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Menu', path: '/menu' },
    { label: 'Events', path: '/events' },
    { label: 'About', path: '/about' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <div className="min-h-screen bg-dark">
      {/* Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-1 bg-amber z-[60] transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-dark/90 backdrop-blur-xl shadow-lg shadow-black/20 border-b border-white/5'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link to="/" className="flex-shrink-0">
              <Logo size="sm" light />
            </Link>

            {/* Open/Closed indicator - desktop */}
            <div className="hidden lg:flex items-center gap-2 absolute left-1/2 -translate-x-1/2">
              <span className={`w-2 h-2 rounded-full ${isOpen ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
              <span className="text-white/50 text-xs font-body">
                {isOpen ? 'Open Now' : 'Closed'} · 10AM – 10PM
              </span>
            </div>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`font-body text-sm transition-colors tracking-wide ${
                    location.pathname === link.path
                      ? 'text-amber'
                      : 'text-white/70 hover:text-amber'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/menu"
                className="bg-amber hover:bg-amber-light text-dark font-semibold px-6 py-2.5 rounded-full text-sm transition-all duration-300 hover:shadow-lg hover:shadow-amber/20"
              >
                Order Now
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 relative z-[60]"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <span
                className={`w-6 h-0.5 bg-white transition-all duration-300 ${
                  mobileMenuOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              />
              <span
                className={`w-6 h-0.5 bg-white transition-all duration-300 ${
                  mobileMenuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`w-6 h-0.5 bg-white transition-all duration-300 ${
                  mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              />
            </button>
          </div>
        </div>

        {/* Mobile menu overlay */}
        <div
          className={`mobile-nav fixed inset-0 bg-dark/98 z-50 flex flex-col items-center justify-center gap-6 ${
            mobileMenuOpen ? 'open' : ''
          }`}
        >
          <div className="flex items-center gap-2 mb-4">
            <span className={`w-2 h-2 rounded-full ${isOpen ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
            <span className="text-white/50 text-sm font-body">
              {isOpen ? 'Open Now' : 'Closed'} · 10AM – 10PM
            </span>
          </div>
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`font-heading text-2xl transition-colors ${
                location.pathname === link.path ? 'text-amber' : 'text-white/80 hover:text-amber'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/menu"
            onClick={() => setMobileMenuOpen(false)}
            className="bg-amber hover:bg-amber-light text-dark font-semibold px-10 py-3 rounded-full text-lg transition-all mt-4"
          >
            Order Now
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="bg-dark-800 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-4 gap-10">
            <div className="md:col-span-2">
              <Logo size="md" light />
              <p className="font-body text-white/40 mt-4 max-w-sm text-sm leading-relaxed">
                Premium Nigerian cuisine meets international dining — where every bite tells a story.
                Barnawa, near Juthang, Kaduna.
              </p>
              <div className="flex gap-3 mt-6">
                {[
                  { icon: 'fa-instagram', href: '#' },
                  { icon: 'fa-facebook-f', href: '#' },
                  { icon: 'fa-whatsapp', href: `https://wa.me/${WHATSAPP_NUMBER}` },
                  { icon: 'fa-tiktok', href: '#' },
                  { icon: 'fa-twitter', href: '#' },
                ].map((social) => (
                  <a
                    key={social.icon}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white/5 hover:bg-amber/20 flex items-center justify-center text-white/40 hover:text-amber transition-all duration-300"
                  >
                    <i className={`fa-brands ${social.icon} text-sm`} />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-heading text-lg font-bold text-cream mb-4">Quick Links</h4>
              <ul className="space-y-2.5">
                {navLinks.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="font-body text-white/40 hover:text-amber text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/menu#combos"
                    className="font-body text-amber/70 hover:text-amber text-sm transition-colors"
                  >
                    Combo Deals ✨
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading text-lg font-bold text-cream mb-4">Contact</h4>
              <ul className="space-y-2.5 font-body text-white/40 text-sm">
                <li className="flex items-center gap-2">
                  <i className="fa-solid fa-location-dot text-amber/50 text-xs" />
                  Barnawa, near Juthang, Kaduna
                </li>
                <li className="flex items-center gap-2">
                  <i className="fa-solid fa-phone text-amber/50 text-xs" />
                  +234 800 000 0000
                </li>
                <li className="flex items-center gap-2">
                  <i className="fa-solid fa-clock text-amber/50 text-xs" />
                  Mon–Sun: 10AM – 10PM
                </li>
                <li className="flex items-center gap-2">
                  <i className="fa-solid fa-envelope text-amber/50 text-xs" />
                  hello@kitchenfingers.com
                </li>
              </ul>
              <div className="mt-4 flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${isOpen ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
                <span className={`text-xs font-medium ${isOpen ? 'text-green-500' : 'text-red-400'}`}>
                  {isOpen ? 'Open Now' : 'Currently Closed'}
                </span>
              </div>
            </div>
          </div>

          <div className="border-t border-white/5 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="font-body text-white/30 text-xs">
              © {new Date().getFullYear()} Kitchen Fingers. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link to="/privacy" className="font-body text-white/30 hover:text-white/50 text-xs transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="font-body text-white/30 hover:text-white/50 text-xs transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Cart Panel */}
      <Cart isOpen={cartOpen} onClose={() => setCartOpen(false)} />

      {/* Floating Buttons */}
      {showBackToTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 left-6 w-12 h-12 rounded-full bg-dark-700 border border-white/10 text-white/50 hover:text-amber hover:border-amber/30 flex items-center justify-center transition-all duration-300 z-30 shadow-lg"
          aria-label="Back to top"
        >
          <i className="fa-solid fa-chevron-up" />
        </button>
      )}

      {/* Cart button */}
      <button
        onClick={() => setCartOpen(true)}
        className="fixed bottom-24 right-6 w-14 h-14 rounded-full bg-amber hover:bg-amber-light text-dark flex items-center justify-center transition-all duration-300 z-30 shadow-xl shadow-amber/30 hover:-translate-y-0.5"
        aria-label="Open cart"
      >
        <i className="fa-solid fa-shopping-bag text-lg" />
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-red-500 text-white text-xs font-bold flex items-center justify-center animate-pulse">
            {cartCount}
          </span>
        )}
      </button>

      {/* WhatsApp button */}
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello Kitchen Fingers! I would like to place an order.')}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-green-600 hover:bg-green-500 text-white flex items-center justify-center transition-all duration-300 z-30 shadow-xl shadow-green-600/30 hover:-translate-y-0.5"
        aria-label="Chat on WhatsApp"
      >
        <i className="fa-brands fa-whatsapp text-2xl" />
      </a>

      {/* Cookie Consent */}
      {showCookieConsent && (
        <div className="fixed bottom-0 left-0 right-0 bg-dark-800 border-t border-white/10 p-4 z-50">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-body text-white/60 text-sm text-center sm:text-left">
              <i className="fa-solid fa-cookie-bite text-amber mr-2" />
              We use cookies to enhance your experience. By continuing to visit this site you agree to our use of cookies.
            </p>
            <div className="flex gap-3">
              <button
                onClick={acceptCookies}
                className="bg-amber hover:bg-amber-light text-dark font-semibold px-6 py-2 rounded-full text-sm transition-all"
              >
                Accept
              </button>
              <button
                onClick={acceptCookies}
                className="text-white/50 hover:text-white text-sm transition-colors"
              >
                Decline
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
