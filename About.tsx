import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { aboutImages, chefsSpecialImages, teamMembers } from '../data/images';

export default function About() {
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

  const values = [
    { icon: 'fa-heart', title: 'Passion', desc: 'Every dish we serve carries the love and dedication of our team.' },
    { icon: 'fa-leaf', title: 'Quality', desc: 'We source only the finest ingredients, locally and sustainably.' },
    { icon: 'fa-users', title: 'Community', desc: 'We\'re more than a restaurant — we\'re a gathering place for Kaduna.' },
    { icon: 'fa-lightbulb', title: 'Innovation', desc: 'Traditional recipes meet modern techniques for unforgettable flavors.' },
  ];

  const milestones = [
    { year: '2017', event: 'Kitchen Fingers opens in Barnawa, Kaduna' },
    { year: '2018', event: 'Expanded outdoor garden for events' },
    { year: '2019', event: 'Launched delivery service across Kaduna' },
    { year: '2020', event: 'Introduced continental menu' },
    { year: '2022', event: 'Hosted our 500th event' },
    { year: '2024', event: 'Renovated with new grill station' },
  ];

  return (
    <div className="bg-dark min-h-screen pt-20">
      {/* Hero */}
      <section className="relative h-80 md:h-[28rem] overflow-hidden">
        <img 
          src={aboutImages.chef}
          alt="Our kitchen team"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/60 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center px-4">
            <span className="text-amber font-body text-sm tracking-[0.3em] uppercase">Our Story</span>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-cream mt-2">About Kitchen Fingers</h1>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 fade-section">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-cream mb-6">
                Where Every Bite Tells a Story
              </h2>
              <div className="space-y-4 font-body text-white/60 leading-relaxed">
                <p>
                  Kitchen Fingers began in 2017 with a simple dream: to bring the rich, vibrant flavors of Nigerian cuisine 
                  to a premium dining experience in Kaduna. What started as a small eatery has grown into one of the city's 
                  most beloved restaurants.
                </p>
                <p>
                  Founded by Chef Emeka Okonkwo, who trained in some of Africa's finest kitchens, Kitchen Fingers combines 
                  traditional Nigerian recipes with modern culinary techniques. Every dish is a tribute to our heritage — 
                  from the smoky Jollof rice cooked over firewood to the perfectly grilled suya dusted with our secret yaji blend.
                </p>
                <p>
                  Today, we're not just a restaurant. We're a gathering place for families, friends, and communities. 
                  We've hosted over 500 events, from intimate birthday dinners to grand wedding receptions, each one 
                  infused with the warmth and hospitality that defines Kitchen Fingers.
                </p>
              </div>
            </div>
            <div className="relative">
              <img 
                src={chefsSpecialImages[0].url}
                alt="Our food"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-amber rounded-xl p-5 shadow-xl">
                <div className="font-heading text-4xl font-bold text-dark">2017</div>
                <div className="font-body text-dark/70 text-sm">Established</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-dark-800 py-20 fade-section">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-amber font-body text-sm tracking-[0.3em] uppercase">What We Stand For</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-cream mt-2">Our Values</h2>
            <div className="w-16 h-0.5 bg-amber mx-auto mt-4" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div
                key={value.title}
                className="text-center p-6 bg-dark-700 rounded-2xl border border-white/5 hover:border-amber/20 transition-all"
              >
                <div className="w-16 h-16 rounded-full bg-amber/10 flex items-center justify-center mx-auto mb-4">
                  <i className={`fa-solid ${value.icon} text-amber text-xl`} />
                </div>
                <h3 className="font-heading text-xl font-bold text-cream mb-2">{value.title}</h3>
                <p className="font-body text-white/50 text-sm">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 fade-section">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-amber font-body text-sm tracking-[0.3em] uppercase">The People Behind the Food</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-cream mt-2">Meet Our Team</h2>
            <div className="w-16 h-0.5 bg-amber mx-auto mt-4" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="group bg-dark-700 rounded-2xl overflow-hidden border border-white/5 hover:border-amber/20 transition-all"
              >
                <div className="h-64 relative overflow-hidden">
                  <img 
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-700 via-transparent to-transparent" />
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-lg font-bold text-cream">{member.name}</h3>
                  <p className="font-body text-amber text-sm mb-2">{member.role}</p>
                  <p className="font-body text-white/40 text-xs leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-cream py-20 fade-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-amber-dark font-body text-sm tracking-[0.3em] uppercase">Our Journey</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-forest mt-2">Milestones</h2>
            <div className="w-16 h-0.5 bg-amber mx-auto mt-4" />
          </div>

          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-forest/20 md:-translate-x-1/2" />
            
            <div className="space-y-8">
              {milestones.map((milestone, i) => (
                <div 
                  key={milestone.year}
                  className={`relative flex items-center gap-6 ${
                    i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'} pl-12 md:pl-0`}>
                    <div className="bg-white rounded-xl p-5 shadow-lg inline-block">
                      <span className="font-heading text-2xl font-bold text-amber-dark">{milestone.year}</span>
                      <p className="font-body text-forest/70 text-sm mt-1">{milestone.event}</p>
                    </div>
                  </div>
                  <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full bg-amber border-4 border-cream" />
                  <div className="flex-1 hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-forest py-20 fade-section">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-cream mb-4">
            Come Experience Kitchen Fingers
          </h2>
          <p className="font-body text-white/60 mb-8 max-w-lg mx-auto">
            Whether you're craving a quick lunch, planning a special dinner, or hosting an event — we're here to serve you.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/menu"
              className="bg-amber hover:bg-amber-light text-dark px-8 py-3 rounded-full font-semibold transition-all"
            >
              View Our Menu
            </Link>
            <Link
              to="/contact"
              className="border border-white/20 hover:border-amber text-white hover:text-amber px-8 py-3 rounded-full font-semibold transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
