import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useCart } from '../context/CartContext';
import { chefsSpecials, comboDeals } from '../data/menu';
import { chefsSpecialImages, aboutImages, foodImages } from '../data/images';

function formatPrice(price: number) {
  return '₦' + price.toLocaleString();
}

function useAnimatedCounter(end: number, duration: number = 2000) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !hasStarted) {
            setHasStarted(true);
          }
        },
        { threshold: 0.5 }
      );
      observer.observe(ref.current);
      return () => observer.disconnect();
    }
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;
    let startTime: number;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [hasStarted, end, duration]);

  return { count, ref };
}

export default function Home() {
  const { isOpen, currentGreeting } = useApp();
  const { addToCart, recentlyOrdered } = useCart();
  const [addedToCart, setAddedToCart] = useState<string | null>(null);

  const yearsCounter = useAnimatedCounter(7, 2000);
  const dishesCounter = useAnimatedCounter(50, 2000);
  const eventsCounter = useAnimatedCounter(500, 2500);
  const customersCounter = useAnimatedCounter(10000, 3000);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    document.querySelectorAll('.fade-section').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleAddToCart = (item: any) => {
    addToCart(item);
    setAddedToCart(item.id);
    setTimeout(() => setAddedToCart(null), 1500);
  };

  const testimonials = [
    {
      name: 'Chidinma Okwuosa',
      location: 'Barnawa, Kaduna',
      rating: 5,
      ordered: 'Jollof Rice & Suya Platter',
      quote: 'Kitchen Fingers is my go-to for every celebration. The jollof hits different here — smoky, rich, and perfectly seasoned. My family won\'t eat jollof anywhere else!',
    },
    {
      name: 'Ibrahim Yusuf',
      location: 'Ungwan Rimi, Kaduna',
      rating: 5,
      ordered: 'Ribeye Steak & Chapman',
      quote: 'I brought my business partners here for dinner and they were blown away. The steak was cooked to perfection and the service was absolutely world-class.',
    },
    {
      name: 'Ngozi Amadi',
      location: 'Sabon Tasha, Kaduna',
      rating: 5,
      ordered: 'Small Chops Platter',
      quote: 'We hosted our daughter\'s wedding reception here and it was magical. The food was incredible, the venue was beautifully set up, and the staff were so professional.',
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={chefsSpecialImages[0].url}
            alt="Kitchen Fingers cooking"
            className="w-full h-full object-cover"
          />
          <div 
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(135deg, rgba(9,9,9,0.92) 0%, rgba(15,35,24,0.85) 50%, rgba(9,9,9,0.95) 100%)',
            }}
          />
        </div>

        {/* Animated gradient overlay */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-50"
          style={{
            background: 'linear-gradient(135deg, transparent 0%, rgba(212,130,42,0.1) 50%, transparent 100%)',
            backgroundSize: '400% 400%',
            animation: 'gradientPulse 15s ease infinite',
          }}
        />

        {/* Floating particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                width: `${Math.random() * 4 + 2}px`,
                height: `${Math.random() * 4 + 2}px`,
                left: `${Math.random() * 100}%`,
                bottom: '-10px',
                background: i % 3 === 0 ? '#D4822A' : i % 3 === 1 ? '#0F2318' : 'rgba(255,255,255,0.15)',
                animation: `float ${Math.random() * 10 + 10}s linear ${Math.random() * 10}s infinite`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto pt-20">
          <div className="mb-6 inline-block">
            <span className="text-amber/80 font-body text-sm tracking-[0.3em] uppercase flex items-center justify-center gap-2">
              <span className={`w-2 h-2 rounded-full ${isOpen ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
              {currentGreeting} — {isOpen ? 'We\'re Open' : 'Opening at 10AM'}
            </span>
          </div>
          <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-cream leading-tight mb-6">
            Where Every Bite <br />
            <span className="text-amber italic">Tells a Story</span>
          </h1>
          <p className="font-body text-white/60 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Premium Nigerian cuisine, continental flavours, and unforgettable grills — served with warmth in the heart of Kaduna.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/menu"
              className="bg-amber hover:bg-amber-light text-dark font-semibold px-10 py-4 rounded-full text-base transition-all duration-300 hover:shadow-xl hover:shadow-amber/30 hover:-translate-y-0.5 group inline-flex items-center justify-center"
            >
              <i className="fa-solid fa-utensils mr-2 group-hover:rotate-12 transition-transform" />
              Order Now
            </Link>
            <Link
              to="/menu"
              className="border border-white/20 hover:border-amber/50 text-white font-medium px-10 py-4 rounded-full text-base transition-all duration-300 hover:bg-white/5 inline-flex items-center justify-center"
            >
              View Full Menu
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-white/30 text-xs tracking-widest uppercase font-body">Scroll</span>
          <i className="fa-solid fa-chevron-down text-amber/50 text-sm" />
        </div>
      </section>

      {/* Stats Strip */}
      <section className="bg-dark-800 border-y border-white/5 fade-section">
        <div className="max-w-6xl mx-auto px-4 py-12 md:py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div ref={yearsCounter.ref}>
              <div className="font-heading text-4xl md:text-5xl font-bold text-amber mb-2">{yearsCounter.count}+</div>
              <div className="font-body text-white/50 text-sm">Years Serving Kaduna</div>
            </div>
            <div ref={dishesCounter.ref}>
              <div className="font-heading text-4xl md:text-5xl font-bold text-amber mb-2">{dishesCounter.count}+</div>
              <div className="font-body text-white/50 text-sm">Dishes on Menu</div>
            </div>
            <div ref={eventsCounter.ref}>
              <div className="font-heading text-4xl md:text-5xl font-bold text-amber mb-2">{eventsCounter.count}+</div>
              <div className="font-body text-white/50 text-sm">Events Hosted</div>
            </div>
            <div ref={customersCounter.ref}>
              <div className="font-heading text-4xl md:text-5xl font-bold text-amber mb-2">{customersCounter.count.toLocaleString()}+</div>
              <div className="font-body text-white/50 text-sm">Happy Customers</div>
            </div>
          </div>
        </div>
      </section>

      {/* Recently Ordered - if user has history */}
      {recentlyOrdered.length > 0 && (
        <section className="bg-dark py-12 fade-section">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-amber font-body text-sm tracking-[0.2em] uppercase">Quick Reorder</span>
                <h2 className="font-heading text-2xl font-bold text-cream mt-1">Your Recent Orders</h2>
              </div>
              <Link to="/menu" className="text-amber hover:text-amber-light text-sm font-medium transition-colors">
                View Full Menu →
              </Link>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              {recentlyOrdered.slice(0, 5).map((item) => (
                <div
                  key={item.id}
                  className="flex-shrink-0 w-64 bg-dark-700 rounded-xl p-4 border border-white/5 hover:border-amber/20 transition-all"
                >
                  <h3 className="font-body text-cream font-medium mb-1 truncate">{item.name}</h3>
                  <p className="font-heading text-amber font-bold">{formatPrice(item.price)}</p>
                  <button
                    onClick={() => handleAddToCart(item)}
                    className="mt-3 w-full bg-amber/10 hover:bg-amber text-amber hover:text-dark py-2 rounded-lg text-sm font-medium transition-all"
                  >
                    {addedToCart === item.id ? '✓ Added!' : 'Order Again'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Chef's Specials */}
      <section className="bg-cream py-20 md:py-28 fade-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-amber-dark font-body text-sm tracking-[0.3em] uppercase">From Our Kitchen</span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-forest mt-3">Chef's Specials</h2>
            <div className="w-16 h-0.5 bg-amber mx-auto mt-6" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {chefsSpecials.map((dish, idx) => (
              <div
                key={dish.id}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >
                <div className="h-56 relative overflow-hidden">
                  <img 
                    src={chefsSpecialImages[idx]?.url}
                    alt={dish.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  {dish.badge && (
                    <span className="absolute top-4 left-4 bg-amber text-dark text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-lg">
                      {dish.badge}
                    </span>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-2xl font-bold text-forest mb-3">{dish.name}</h3>
                  <p className="font-body text-forest/50 text-sm leading-relaxed mb-4">{dish.poeticDescription}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-2xl font-bold text-amber-dark">{formatPrice(dish.price)}</span>
                    <button
                      onClick={() => handleAddToCart(dish)}
                      className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                        addedToCart === dish.id 
                          ? 'bg-green-500 text-white' 
                          : 'bg-forest hover:bg-amber text-white hover:text-dark'
                      }`}
                    >
                      {addedToCart === dish.id ? '✓ Added!' : 'Order This'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 text-forest hover:text-amber-dark font-medium transition-colors"
            >
              Explore Full Menu <i className="fa-solid fa-arrow-right" />
            </Link>
          </div>
        </div>
      </section>

      {/* Combo Deals */}
      <section className="bg-dark py-20 md:py-28 fade-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-amber font-body text-sm tracking-[0.3em] uppercase">Save More</span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-cream mt-3">Combo Deals</h2>
            <p className="font-body text-white/50 mt-4 max-w-xl mx-auto">
              Bundle your favorites and save. Perfect for sharing or treating yourself.
            </p>
            <div className="w-16 h-0.5 bg-amber mx-auto mt-6" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {comboDeals.slice(0, 3).map((combo) => (
              <div
                key={combo.id}
                className="relative bg-dark-700 rounded-2xl overflow-hidden border border-white/5 hover:border-amber/20 transition-all group"
              >
                <div className="h-40 relative overflow-hidden">
                  <img 
                    src={foodImages[combo.image as keyof typeof foodImages] || foodImages.jollof}
                    alt={combo.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-700 via-dark-700/50 to-transparent" />
                  <div className="absolute top-4 right-4 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    Save {formatPrice(combo.savings)}
                  </div>
                  {combo.popular && (
                    <div className="absolute top-4 left-4 bg-amber text-dark text-xs font-bold px-3 py-1 rounded-full">
                      Popular
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-xl font-bold text-cream mb-1">{combo.name}</h3>
                  <p className="font-body text-white/40 text-sm mb-3">{combo.description}</p>
                  <ul className="space-y-1 mb-4">
                    {combo.items.map((item, i) => (
                      <li key={i} className="font-body text-white/50 text-xs flex items-center gap-2">
                        <i className="fa-solid fa-check text-amber text-[10px]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-body text-white/30 text-sm line-through">{formatPrice(combo.originalPrice)}</span>
                      <span className="font-heading text-xl font-bold text-amber ml-2">{formatPrice(combo.comboPrice)}</span>
                    </div>
                    <Link
                      to="/menu#combos"
                      className="bg-amber/10 hover:bg-amber text-amber hover:text-dark px-4 py-2 rounded-full text-sm font-semibold transition-all"
                    >
                      Order
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/menu#combos"
              className="inline-flex items-center gap-2 text-amber hover:text-amber-light font-medium transition-colors"
            >
              View All Combos <i className="fa-solid fa-arrow-right" />
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="bg-cream py-20 md:py-28 fade-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={aboutImages.chef}
                  alt="Our professional kitchen team"
                  className="w-full h-[400px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/60 via-transparent to-transparent" />
              </div>
              <div className="absolute -bottom-6 -right-6 md:right-8 bg-amber rounded-xl p-4 shadow-xl">
                <div className="font-heading text-3xl font-bold text-dark">7+</div>
                <div className="font-body text-dark/70 text-xs">Years of Excellence</div>
              </div>
            </div>
            <div>
              <span className="text-amber-dark font-body text-sm tracking-[0.3em] uppercase">Our Story</span>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-forest mt-3 mb-6">
                More Than Just a Restaurant
              </h2>
              <p className="font-body text-forest/60 leading-relaxed mb-6">
                At Kitchen Fingers, we believe food is an experience — a journey through flavour, tradition, and innovation. 
                Every dish we serve tells a story of Nigeria's rich culinary heritage, reimagined with modern techniques 
                and the finest ingredients.
              </p>
              <p className="font-body text-forest/60 leading-relaxed mb-8">
                From our signature smoky Jollof to perfectly grilled steaks, every plate that leaves our kitchen 
                carries the warmth and passion of our dedicated team.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 bg-forest hover:bg-amber text-white hover:text-dark px-8 py-3 rounded-full font-semibold transition-all"
              >
                Learn Our Story <i className="fa-solid fa-arrow-right" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Events CTA */}
      <section className="bg-forest py-20 md:py-28 fade-section relative overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={foodImages.grill}
            alt="Events"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest via-forest/90 to-forest" />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-amber font-body text-sm tracking-[0.3em] uppercase">Celebrate With Us</span>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-cream mt-3 mb-6">
                Host Your Next Event at Kitchen Fingers
              </h2>
              <p className="font-body text-white/60 leading-relaxed mb-8">
                From intimate dinners to grand weddings, our versatile venue transforms to match your vision. 
                Let us handle the food, drinks, and setup while you enjoy your celebration.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/events"
                  className="bg-amber hover:bg-amber-light text-dark px-8 py-3 rounded-full font-semibold transition-all"
                >
                  Plan Your Event
                </Link>
                <Link
                  to="/events#packages"
                  className="border border-white/20 hover:border-amber text-white hover:text-amber px-8 py-3 rounded-full font-semibold transition-all"
                >
                  View Packages
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: 'fa-ring', label: 'Weddings', count: '200+' },
                { icon: 'fa-briefcase', label: 'Corporate', count: '150+' },
                { icon: 'fa-cake-candles', label: 'Birthdays', count: '300+' },
                { icon: 'fa-music', label: 'Parties', count: '500+' },
              ].map((item) => (
                <div key={item.label} className="bg-white/5 rounded-xl p-5 text-center backdrop-blur-sm border border-white/10">
                  <i className={`fa-solid ${item.icon} text-amber text-2xl mb-2`} />
                  <div className="font-heading text-2xl font-bold text-cream">{item.count}</div>
                  <div className="font-body text-white/50 text-sm">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-cream py-20 md:py-28 fade-section">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-amber-dark font-body text-sm tracking-[0.3em] uppercase">Testimonials</span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-forest mt-3">What People Say</h2>
            <div className="w-16 h-0.5 bg-amber mx-auto mt-6" />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border border-forest/5"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <i
                      key={i}
                      className={`fa-solid fa-star text-sm ${i < t.rating ? 'text-amber' : 'text-forest/10'}`}
                    />
                  ))}
                </div>
                <p className="font-body text-forest/60 text-sm leading-relaxed mb-6 italic">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-forest flex items-center justify-center">
                    <span className="font-heading text-amber font-bold text-sm">
                      {t.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <div className="font-body text-forest text-sm font-semibold">{t.name}</div>
                    <div className="font-body text-forest/40 text-xs">{t.location}</div>
                    <div className="font-body text-amber-dark/80 text-xs mt-0.5">
                      <i className="fa-solid fa-utensils mr-1 text-[10px]" />
                      {t.ordered}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section
        className="py-20 md:py-28 relative overflow-hidden fade-section"
        style={{ background: 'linear-gradient(135deg, #0F2318 0%, #1a3a28 40%, #0F2318 100%)' }}
      >
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(212,130,42,0.15) 0%, transparent 60%)' }}
          />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-cream mb-4">
            Hungry? Order in <span className="text-amber">60 Seconds.</span>
          </h2>
          <p className="font-body text-white/50 text-lg mb-10 max-w-lg mx-auto">
            Fresh food. Fast delivery. Right to your door in Kaduna.
          </p>
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 bg-amber hover:bg-amber-light text-dark font-bold px-14 py-5 rounded-full text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-amber/30 hover:-translate-y-1 group"
          >
            <i className="fa-solid fa-utensils group-hover:rotate-12 transition-transform" />
            Order Now
          </Link>
        </div>
      </section>

      {/* Toast notification */}
      {addedToCart && (
        <div 
          className="fixed top-24 left-1/2 -translate-x-1/2 bg-green-600 text-white px-6 py-3 rounded-full shadow-xl z-50 flex items-center gap-2"
          style={{ animation: 'successPop 0.3s ease' }}
        >
          <i className="fa-solid fa-check-circle" />
          <span className="font-body text-sm font-medium">Added to cart!</span>
        </div>
      )}
    </>
  );
}
