import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { aboutImages } from '../data/images';

const WHATSAPP_NUMBER = '2348000000000';

export default function Contact() {
  const { isOpen } = useApp();
  const [formSuccess, setFormSuccess] = useState(false);
  const [vipSuccess, setVipSuccess] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll('.fade-section').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleContactForm = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    let msg = '📩 *New Message from Website*\n\n';
    msg += `👤 Name: ${data.get('name')}\n`;
    msg += `📧 Email: ${data.get('email')}\n`;
    msg += `📞 Phone: ${data.get('phone')}\n`;
    msg += `📝 Subject: ${data.get('subject')}\n`;
    msg += `\n💬 Message:\n${data.get('message')}\n`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
    setFormSuccess(true);
    form.reset();
    setTimeout(() => setFormSuccess(false), 5000);
  };

  const handleVipSignup = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setVipSuccess(true);
    (e.target as HTMLFormElement).reset();
    setTimeout(() => setVipSuccess(false), 5000);
  };

  return (
    <div className="bg-dark min-h-screen pt-20">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-forest/20 to-dark" />
        <div className="relative max-w-6xl mx-auto px-4 text-center">
          <span className="text-amber font-body text-sm tracking-[0.3em] uppercase">Get in Touch</span>
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-cream mt-2 mb-4">Contact Us</h1>
          <p className="font-body text-white/60 max-w-lg mx-auto">
            Questions, reservations, or just want to say hello? We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="py-12 fade-section">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="flex items-start gap-4 bg-dark-700 rounded-xl p-5 border border-white/5">
                <div className="w-12 h-12 rounded-xl bg-amber/10 flex items-center justify-center flex-shrink-0">
                  <i className="fa-solid fa-location-dot text-amber text-lg" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-cream">Our Location</h3>
                  <p className="font-body text-white/50 text-sm">Barnawa, near Juthang<br />Kaduna, Nigeria</p>
                  <a
                    href="https://maps.google.com/?q=Barnawa+Kaduna+Nigeria"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-amber text-sm mt-2 hover:underline"
                  >
                    <i className="fa-solid fa-directions text-xs" />
                    Get Directions
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-dark-700 rounded-xl p-5 border border-white/5">
                <div className="w-12 h-12 rounded-xl bg-amber/10 flex items-center justify-center flex-shrink-0">
                  <i className="fa-solid fa-clock text-amber text-lg" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-cream">Opening Hours</h3>
                  <p className="font-body text-white/50 text-sm">Monday – Sunday<br />10:00 AM – 10:00 PM</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className={`w-2 h-2 rounded-full ${isOpen ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
                    <span className={`text-sm font-medium ${isOpen ? 'text-green-500' : 'text-red-500'}`}>
                      {isOpen ? 'Open Now' : 'Currently Closed'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-dark-700 rounded-xl p-5 border border-white/5">
                <div className="w-12 h-12 rounded-xl bg-amber/10 flex items-center justify-center flex-shrink-0">
                  <i className="fa-solid fa-phone text-amber text-lg" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-cream">Phone</h3>
                  <p className="font-body text-white/50 text-sm">+234 800 000 0000</p>
                  <a href="tel:+2348000000000" className="text-amber text-sm mt-1 hover:underline inline-block">
                    Call Now
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-dark-700 rounded-xl p-5 border border-white/5">
                <div className="w-12 h-12 rounded-xl bg-amber/10 flex items-center justify-center flex-shrink-0">
                  <i className="fa-solid fa-envelope text-amber text-lg" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-cream">Email</h3>
                  <p className="font-body text-white/50 text-sm">hello@kitchenfingers.com</p>
                  <a href="mailto:hello@kitchenfingers.com" className="text-amber text-sm mt-1 hover:underline inline-block">
                    Send Email
                  </a>
                </div>
              </div>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-green-600/10 hover:bg-green-600/20 rounded-xl p-5 border border-green-600/20 transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-green-600/20 flex items-center justify-center flex-shrink-0">
                  <i className="fa-brands fa-whatsapp text-green-500 text-xl" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-cream">WhatsApp</h3>
                  <p className="font-body text-green-500 text-sm group-hover:underline">Chat with us instantly →</p>
                </div>
              </a>

              {/* Social Links */}
              <div className="pt-4">
                <h4 className="font-body text-white/40 text-sm mb-3">Follow Us</h4>
                <div className="flex gap-3">
                  {[
                    { icon: 'fa-instagram', href: '#', color: 'hover:bg-pink-500/20 hover:text-pink-400' },
                    { icon: 'fa-facebook-f', href: '#', color: 'hover:bg-blue-500/20 hover:text-blue-400' },
                    { icon: 'fa-twitter', href: '#', color: 'hover:bg-sky-500/20 hover:text-sky-400' },
                    { icon: 'fa-tiktok', href: '#', color: 'hover:bg-white/20 hover:text-white' },
                  ].map((social) => (
                    <a
                      key={social.icon}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white/40 transition-all ${social.color}`}
                    >
                      <i className={`fa-brands ${social.icon}`} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="bg-dark-700 rounded-2xl p-6 sm:p-8 border border-white/5">
                <h2 className="font-heading text-2xl font-bold text-cream mb-6">Send Us a Message</h2>
                
                {formSuccess ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                      <i className="fa-solid fa-check text-green-500 text-2xl" />
                    </div>
                    <h3 className="font-heading text-xl font-bold text-cream mb-2">Message Sent!</h3>
                    <p className="font-body text-white/50">We'll get back to you shortly.</p>
                  </div>
                ) : (
                  <form onSubmit={handleContactForm} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-body text-sm text-white/50 mb-1.5">Full Name *</label>
                        <input
                          name="name"
                          required
                          className="w-full px-4 py-3 rounded-xl bg-dark-800 border border-white/10 focus:border-amber focus:ring-2 focus:ring-amber/20 outline-none font-body text-white placeholder-white/30"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="block font-body text-sm text-white/50 mb-1.5">Phone</label>
                        <input
                          name="phone"
                          type="tel"
                          className="w-full px-4 py-3 rounded-xl bg-dark-800 border border-white/10 focus:border-amber focus:ring-2 focus:ring-amber/20 outline-none font-body text-white placeholder-white/30"
                          placeholder="080..."
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block font-body text-sm text-white/50 mb-1.5">Email *</label>
                      <input
                        name="email"
                        type="email"
                        required
                        className="w-full px-4 py-3 rounded-xl bg-dark-800 border border-white/10 focus:border-amber focus:ring-2 focus:ring-amber/20 outline-none font-body text-white placeholder-white/30"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <label className="block font-body text-sm text-white/50 mb-1.5">Subject *</label>
                      <select
                        name="subject"
                        required
                        className="w-full px-4 py-3 rounded-xl bg-dark-800 border border-white/10 focus:border-amber focus:ring-2 focus:ring-amber/20 outline-none font-body text-white"
                      >
                        <option value="">Select a subject</option>
                        <option>General Inquiry</option>
                        <option>Reservation Question</option>
                        <option>Event Booking</option>
                        <option>Catering Request</option>
                        <option>Feedback</option>
                        <option>Partnership Opportunity</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-body text-sm text-white/50 mb-1.5">Message *</label>
                      <textarea
                        name="message"
                        required
                        rows={5}
                        className="w-full px-4 py-3 rounded-xl bg-dark-800 border border-white/10 focus:border-amber focus:ring-2 focus:ring-amber/20 outline-none font-body text-white placeholder-white/30 resize-none"
                        placeholder="How can we help you?"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-amber hover:bg-amber-light text-dark font-semibold py-4 rounded-xl transition-all"
                    >
                      <i className="fa-solid fa-paper-plane mr-2" />
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-12 fade-section">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-dark-700 rounded-2xl overflow-hidden border border-white/5 relative min-h-[400px] flex items-center justify-center">
            <div className="absolute inset-0">
              <img 
                src={aboutImages.restaurant}
                alt="Kitchen Fingers location"
                className="w-full h-full object-cover opacity-30"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-700 via-dark-700/80 to-transparent" />
            </div>
            <div className="relative text-center p-8">
              <div className="w-24 h-24 rounded-full bg-amber/20 flex items-center justify-center mx-auto mb-6 border-2 border-amber/30">
                <i className="fa-solid fa-location-dot text-amber text-4xl" />
              </div>
              <h3 className="font-heading text-3xl font-bold text-cream mb-2">Kitchen Fingers</h3>
              <p className="font-body text-white/50 text-lg mb-6">Barnawa, near Juthang<br />Kaduna, Nigeria</p>
              <a
                href="https://maps.google.com/?q=Barnawa+Kaduna+Nigeria"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-amber hover:bg-amber-light text-dark px-8 py-4 rounded-full font-semibold transition-all shadow-lg shadow-amber/20"
              >
                <i className="fa-solid fa-directions" />
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* VIP List */}
      <section className="bg-forest py-16 fade-section">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <i className="fa-solid fa-crown text-amber text-2xl mb-4" />
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-cream mb-3">
            Join Our VIP List
          </h2>
          <p className="font-body text-white/50 mb-8 max-w-lg mx-auto">
            Get exclusive deals, early access to new dishes, and special event invitations.
          </p>

          {vipSuccess ? (
            <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-6 py-3">
              <i className="fa-solid fa-check-circle text-amber" />
              <span className="font-body text-cream text-sm">You're on the list! 🎉</span>
            </div>
          ) : (
            <form onSubmit={handleVipSignup} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
              <input
                required
                type="text"
                placeholder="Your email or phone number"
                className="flex-1 px-5 py-3.5 rounded-full bg-white/10 border border-white/10 text-white placeholder-white/40 outline-none focus:border-amber/50 transition-all font-body"
              />
              <button
                type="submit"
                className="bg-amber hover:bg-amber-light text-dark font-semibold px-8 py-3.5 rounded-full transition-all whitespace-nowrap"
              >
                Join VIP
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
