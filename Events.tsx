import { useState, useEffect } from 'react';
import { eventImages, aboutImages } from '../data/images';
import { cateringPackages } from '../data/menu';

const WHATSAPP_NUMBER = '2348000000000';

function formatPrice(price: number) {
  return '₦' + price.toLocaleString();
}

export default function Events() {
  const [bookingTab, setBookingTab] = useState<'table' | 'event'>('event');
  const [formSuccess, setFormSuccess] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (window.location.hash === '#packages') {
      setTimeout(() => {
        document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    }
  }, []);

  useEffect(() => {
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

  const handleTableBooking = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    let msg = '🪑 *Table Reservation — Kitchen Fingers*\n\n';
    msg += `👤 Name: ${data.get('name')}\n`;
    msg += `📞 Phone: ${data.get('phone')}\n`;
    msg += `📅 Date: ${data.get('date')}\n`;
    msg += `🕐 Time: ${data.get('time')}\n`;
    msg += `👥 Guests: ${data.get('guests')}\n`;
    if (data.get('requests')) msg += `📝 Special Requests: ${data.get('requests')}\n`;
    msg += '\nThank you! We look forward to hosting you. 🙏';
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
    setFormSuccess('table');
    form.reset();
    setTimeout(() => setFormSuccess(null), 5000);
  };

  const handleEventBooking = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    let msg = '🎉 *Event Booking — Kitchen Fingers*\n\n';
    msg += `👤 Name: ${data.get('name')}\n`;
    msg += `📞 Phone/WhatsApp: ${data.get('phone')}\n`;
    msg += `🎊 Event Type: ${data.get('eventType')}\n`;
    msg += `👥 Expected Guests: ${data.get('guestCount')}\n`;
    msg += `📅 Preferred Date: ${data.get('date')}\n`;
    msg += `💰 Budget Range: ${data.get('budget')}\n`;
    if (data.get('package')) msg += `📦 Interested in: ${data.get('package')} Package\n`;
    if (data.get('details')) msg += `📝 Additional Details: ${data.get('details')}\n`;
    msg += '\nThank you! Our events team will get back to you shortly. 🙏';
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
    setFormSuccess('event');
    form.reset();
    setTimeout(() => setFormSuccess(null), 5000);
  };

  const eventTypes = [
    { icon: 'fa-ring', title: 'Weddings & Receptions', desc: 'Celebrate your special day in our elegant garden and indoor spaces with full catering.', capacity: '50 – 500 guests', image: eventImages.wedding },
    { icon: 'fa-tree', title: 'Garden Parties', desc: 'Lush green settings with ambient lighting for birthday parties, hangouts, and celebrations.', capacity: '20 – 200 guests', image: eventImages.garden },
    { icon: 'fa-briefcase', title: 'Corporate Events', desc: 'Professional setups for team outings, product launches, and corporate dinners.', capacity: '20 – 150 guests', image: aboutImages.restaurant },
    { icon: 'fa-cake-candles', title: 'Birthday Celebrations', desc: 'Make birthdays unforgettable with custom decoration, curated menus, and a private space.', capacity: '10 – 100 guests', image: eventImages.outdoor },
    { icon: 'fa-music', title: 'Outdoor Owambe', desc: 'Big energy, big party — open-air celebrations with DJ, grill stations, and full-service bar.', capacity: '100 – 1,000 guests', image: eventImages.party },
    { icon: 'fa-graduation-cap', title: 'Graduations', desc: 'Celebrate academic achievements with family and friends in a memorable setting.', capacity: '20 – 200 guests', image: eventImages.garden },
  ];

  return (
    <div className="bg-dark min-h-screen pt-20">
      {/* Hero */}
      <section className="relative h-80 md:h-96 overflow-hidden">
        <img 
          src={eventImages.wedding}
          alt="Events at Kitchen Fingers"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/70 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center px-4">
            <span className="text-amber font-body text-sm tracking-[0.3em] uppercase">Celebrate With Us</span>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-cream mt-2 mb-4">Events & Hosting</h1>
            <p className="font-body text-white/60 max-w-lg mx-auto">
              From intimate dinners to grand celebrations — our space transforms to fit your vision.
            </p>
          </div>
        </div>
      </section>

      {/* Event Types Grid */}
      <section className="py-16 fade-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-cream">What We Host</h2>
            <div className="w-16 h-0.5 bg-amber mx-auto mt-4" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {eventTypes.map((event) => (
              <div
                key={event.title}
                className="group bg-dark-700 rounded-2xl overflow-hidden border border-white/5 hover:border-amber/20 transition-all"
              >
                <div className="h-48 relative overflow-hidden">
                  <img 
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-700 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <div className="w-12 h-12 rounded-full bg-amber flex items-center justify-center">
                      <i className={`fa-solid ${event.icon} text-dark`} />
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-xl font-bold text-cream mb-2">{event.title}</h3>
                  <p className="font-body text-white/50 text-sm mb-3 leading-relaxed">{event.desc}</p>
                  <div className="flex items-center gap-2 text-amber/70">
                    <i className="fa-solid fa-users text-xs" />
                    <span className="font-body text-xs">{event.capacity}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Catering Packages */}
      <section id="packages" className="bg-dark-800 py-16 fade-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-amber font-body text-sm tracking-[0.3em] uppercase">All-Inclusive</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-cream mt-2">Catering Packages</h2>
            <p className="font-body text-white/50 mt-3 max-w-lg mx-auto">
              Let us handle everything — from food to service staff. Choose a package that fits your event.
            </p>
            <div className="w-16 h-0.5 bg-amber mx-auto mt-4" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cateringPackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`relative bg-dark-700 rounded-2xl p-6 border transition-all ${
                  pkg.popular 
                    ? 'border-amber/50 ring-2 ring-amber/20' 
                    : 'border-white/5 hover:border-amber/20'
                }`}
              >
                {pkg.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber text-dark text-xs font-bold px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                )}
                <h3 className="font-heading text-xl font-bold text-cream mb-1">{pkg.name}</h3>
                <p className="font-body text-white/40 text-sm mb-4">{pkg.description}</p>
                <div className="font-heading text-3xl font-bold text-amber mb-1">
                  {formatPrice(pkg.price)}
                </div>
                <p className="font-body text-white/30 text-xs mb-4">Serves {pkg.serves}</p>
                <ul className="space-y-2 mb-6">
                  {pkg.includes.map((item, i) => (
                    <li key={i} className="font-body text-white/50 text-xs flex items-start gap-2">
                      <i className="fa-solid fa-check text-amber text-[10px] mt-1" />
                      {item}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => {
                    const section = document.getElementById('booking');
                    section?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`w-full py-3 rounded-xl font-semibold transition-all ${
                    pkg.popular
                      ? 'bg-amber hover:bg-amber-light text-dark'
                      : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
                  }`}
                >
                  Get Quote
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 fade-section">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-amber font-body text-sm tracking-[0.3em] uppercase">Why Choose Us</span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-cream mt-2 mb-6">
                Your Event, Our Expertise
              </h2>
              <div className="space-y-6">
                {[
                  { icon: 'fa-utensils', title: 'Custom Menus', desc: 'Work with our chef to create a menu tailored to your event and dietary needs.' },
                  { icon: 'fa-users', title: 'Professional Staff', desc: 'Trained servers, bartenders, and coordinators ensure everything runs smoothly.' },
                  { icon: 'fa-wand-magic-sparkles', title: 'Full Setup & Decor', desc: 'From tables to lighting, we transform the space to match your vision.' },
                  { icon: 'fa-headset', title: 'Dedicated Coordinator', desc: 'A single point of contact from planning to execution.' },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-amber/10 flex items-center justify-center flex-shrink-0">
                      <i className={`fa-solid ${item.icon} text-amber`} />
                    </div>
                    <div>
                      <h4 className="font-heading text-lg font-bold text-cream">{item.title}</h4>
                      <p className="font-body text-white/50 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img 
                src={eventImages.garden}
                alt="Event setup"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-amber rounded-xl p-4 shadow-xl">
                <div className="font-heading text-3xl font-bold text-dark">500+</div>
                <div className="font-body text-dark/70 text-xs">Events Hosted</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="booking" className="bg-cream py-16 fade-section">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-amber-dark font-body text-sm tracking-[0.3em] uppercase">Reserve</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-forest mt-2">Book Your Experience</h2>
            <div className="w-16 h-0.5 bg-amber mx-auto mt-4" />
          </div>

          {/* Tabs */}
          <div className="flex justify-center gap-2 mb-8">
            <button
              onClick={() => setBookingTab('table')}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                bookingTab === 'table'
                  ? 'bg-forest text-white'
                  : 'bg-white text-forest/70 border border-forest/10'
              }`}
            >
              <i className="fa-solid fa-utensils mr-2" />
              Book a Table
            </button>
            <button
              onClick={() => setBookingTab('event')}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                bookingTab === 'event'
                  ? 'bg-forest text-white'
                  : 'bg-white text-forest/70 border border-forest/10'
              }`}
            >
              <i className="fa-solid fa-champagne-glasses mr-2" />
              Book an Event
            </button>
          </div>

          {/* Table booking form */}
          {bookingTab === 'table' && (
            <form onSubmit={handleTableBooking} className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl">
              {formSuccess === 'table' ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <i className="fa-solid fa-check text-green-600 text-2xl" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-forest mb-2">Table Reserved!</h3>
                  <p className="font-body text-forest/60">Your booking has been sent via WhatsApp.</p>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block font-body text-sm text-forest/70 mb-1.5">Full Name *</label>
                    <input name="name" required className="w-full px-4 py-3 rounded-xl border border-forest/10 focus:border-amber focus:ring-2 focus:ring-amber/20 outline-none font-body text-forest" />
                  </div>
                  <div>
                    <label className="block font-body text-sm text-forest/70 mb-1.5">Phone Number *</label>
                    <input name="phone" type="tel" required className="w-full px-4 py-3 rounded-xl border border-forest/10 focus:border-amber focus:ring-2 focus:ring-amber/20 outline-none font-body text-forest" />
                  </div>
                  <div>
                    <label className="block font-body text-sm text-forest/70 mb-1.5">Number of Guests *</label>
                    <input name="guests" type="number" min="1" max="50" required className="w-full px-4 py-3 rounded-xl border border-forest/10 focus:border-amber focus:ring-2 focus:ring-amber/20 outline-none font-body text-forest" />
                  </div>
                  <div>
                    <label className="block font-body text-sm text-forest/70 mb-1.5">Date *</label>
                    <input name="date" type="date" required className="w-full px-4 py-3 rounded-xl border border-forest/10 focus:border-amber focus:ring-2 focus:ring-amber/20 outline-none font-body text-forest" />
                  </div>
                  <div>
                    <label className="block font-body text-sm text-forest/70 mb-1.5">Time *</label>
                    <input name="time" type="time" required className="w-full px-4 py-3 rounded-xl border border-forest/10 focus:border-amber focus:ring-2 focus:ring-amber/20 outline-none font-body text-forest" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block font-body text-sm text-forest/70 mb-1.5">Special Requests</label>
                    <textarea name="requests" rows={3} className="w-full px-4 py-3 rounded-xl border border-forest/10 focus:border-amber focus:ring-2 focus:ring-amber/20 outline-none font-body text-forest resize-none" />
                  </div>
                  <div className="sm:col-span-2">
                    <button type="submit" className="w-full bg-forest hover:bg-amber text-white hover:text-dark font-semibold py-4 rounded-xl transition-all">
                      <i className="fa-brands fa-whatsapp mr-2" />
                      Reserve via WhatsApp
                    </button>
                  </div>
                </div>
              )}
            </form>
          )}

          {/* Event booking form */}
          {bookingTab === 'event' && (
            <form onSubmit={handleEventBooking} className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl">
              {formSuccess === 'event' ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <i className="fa-solid fa-check text-green-600 text-2xl" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-forest mb-2">Booking Request Sent!</h3>
                  <p className="font-body text-forest/60">Our events team will contact you shortly.</p>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block font-body text-sm text-forest/70 mb-1.5">Full Name *</label>
                    <input name="name" required className="w-full px-4 py-3 rounded-xl border border-forest/10 focus:border-amber focus:ring-2 focus:ring-amber/20 outline-none font-body text-forest" />
                  </div>
                  <div>
                    <label className="block font-body text-sm text-forest/70 mb-1.5">Phone / WhatsApp *</label>
                    <input name="phone" type="tel" required className="w-full px-4 py-3 rounded-xl border border-forest/10 focus:border-amber focus:ring-2 focus:ring-amber/20 outline-none font-body text-forest" />
                  </div>
                  <div>
                    <label className="block font-body text-sm text-forest/70 mb-1.5">Event Type *</label>
                    <select name="eventType" required className="w-full px-4 py-3 rounded-xl border border-forest/10 focus:border-amber focus:ring-2 focus:ring-amber/20 outline-none font-body text-forest">
                      <option value="">Select event type</option>
                      <option>Wedding & Reception</option>
                      <option>Garden Party</option>
                      <option>Corporate Event</option>
                      <option>Birthday Celebration</option>
                      <option>Outdoor Owambe</option>
                      <option>Graduation</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-body text-sm text-forest/70 mb-1.5">Expected Guests *</label>
                    <input name="guestCount" type="number" min="1" required className="w-full px-4 py-3 rounded-xl border border-forest/10 focus:border-amber focus:ring-2 focus:ring-amber/20 outline-none font-body text-forest" />
                  </div>
                  <div>
                    <label className="block font-body text-sm text-forest/70 mb-1.5">Preferred Date *</label>
                    <input name="date" type="date" required className="w-full px-4 py-3 rounded-xl border border-forest/10 focus:border-amber focus:ring-2 focus:ring-amber/20 outline-none font-body text-forest" />
                  </div>
                  <div>
                    <label className="block font-body text-sm text-forest/70 mb-1.5">Budget Range *</label>
                    <select name="budget" required className="w-full px-4 py-3 rounded-xl border border-forest/10 focus:border-amber focus:ring-2 focus:ring-amber/20 outline-none font-body text-forest">
                      <option value="">Select budget</option>
                      <option>Under ₦200,000</option>
                      <option>₦200,000 – ₦500,000</option>
                      <option>₦500,000 – ₦1,000,000</option>
                      <option>Above ₦1,000,000</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-body text-sm text-forest/70 mb-1.5">Catering Package</label>
                    <select name="package" className="w-full px-4 py-3 rounded-xl border border-forest/10 focus:border-amber focus:ring-2 focus:ring-amber/20 outline-none font-body text-forest">
                      <option value="">Select package (optional)</option>
                      <option>Starter Package</option>
                      <option>Classic Package</option>
                      <option>Premium Package</option>
                      <option>Royal Package</option>
                      <option>Custom Package</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block font-body text-sm text-forest/70 mb-1.5">Additional Details</label>
                    <textarea name="details" rows={3} placeholder="Theme, decoration preferences, menu requirements..." className="w-full px-4 py-3 rounded-xl border border-forest/10 focus:border-amber focus:ring-2 focus:ring-amber/20 outline-none font-body text-forest resize-none" />
                  </div>
                  <div className="sm:col-span-2">
                    <button type="submit" className="w-full bg-forest hover:bg-amber text-white hover:text-dark font-semibold py-4 rounded-xl transition-all">
                      <i className="fa-brands fa-whatsapp mr-2" />
                      Send Booking Request
                    </button>
                  </div>
                </div>
              )}
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
