import { useState, useEffect } from 'react';
import { galleryImages } from '../data/images';

export default function Gallery() {
  const [lightboxImage, setLightboxImage] = useState<{url: string; label: string} | null>(null);
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'food', label: 'Food' },
    { id: 'events', label: 'Events' },
    { id: 'interior', label: 'Interior' },
    { id: 'kitchen', label: 'Kitchen' },
    { id: 'drinks', label: 'Drinks' },
  ];

  const filteredImages = activeFilter === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeFilter);

  return (
    <div className="bg-dark min-h-screen pt-20">
      {/* Lightbox */}
      {lightboxImage && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button 
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            onClick={() => setLightboxImage(null)}
          >
            <i className="fa-solid fa-xmark text-xl" />
          </button>
          <div className="max-w-5xl max-h-[85vh] relative" onClick={(e) => e.stopPropagation()}>
            <img 
              src={lightboxImage.url} 
              alt={lightboxImage.label}
              className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
            />
            <p className="text-center text-white/70 mt-4 font-body">{lightboxImage.label}</p>
          </div>
        </div>
      )}

      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-forest/20 to-dark" />
        <div className="relative max-w-6xl mx-auto px-4 text-center">
          <span className="text-amber font-body text-sm tracking-[0.3em] uppercase">A Taste in Pictures</span>
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-cream mt-2 mb-4">Our Gallery</h1>
          <p className="font-body text-white/60 max-w-lg mx-auto">
            Take a visual journey through Kitchen Fingers — from sizzling dishes to memorable events.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="sticky top-16 md:top-20 bg-dark-800 border-b border-white/5 z-30">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveFilter(cat.id)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeFilter === cat.id
                    ? 'bg-amber text-dark'
                    : 'bg-dark-700 text-white/60 hover:text-white border border-white/5'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {filteredImages.map((item, i) => (
              <div
                key={item.id}
                onClick={() => setLightboxImage({ url: item.url, label: item.label })}
                className={`relative overflow-hidden rounded-xl group cursor-pointer ${
                  i % 5 === 0 ? 'md:col-span-2 md:row-span-2' : ''
                }`}
                style={{ minHeight: i % 5 === 0 ? '400px' : '200px' }}
              >
                <img 
                  src={item.url}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                <div className="absolute inset-0 bg-amber/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex items-center gap-2 mb-1">
                      <i className="fa-solid fa-expand text-amber/80 text-xs" />
                      <span className="text-amber/80 text-xs font-body">Click to enlarge</span>
                    </div>
                    <span className="font-heading text-white text-lg font-medium">{item.label}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredImages.length === 0 && (
            <div className="text-center py-20">
              <i className="fa-solid fa-images text-white/10 text-5xl mb-4" />
              <p className="font-body text-white/40">No images in this category yet</p>
            </div>
          )}
        </div>
      </section>

      {/* Instagram CTA */}
      <section className="bg-dark-800 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <i className="fa-brands fa-instagram text-4xl text-amber mb-4" />
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-cream mb-3">
            Follow Us on Instagram
          </h2>
          <p className="font-body text-white/50 mb-6">
            See more behind-the-scenes content, daily specials, and customer stories.
          </p>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white px-8 py-3 rounded-full font-semibold transition-all hover:shadow-lg hover:shadow-pink-500/30"
          >
            <i className="fa-brands fa-instagram" />
            @kitchenfingers
          </a>
        </div>
      </section>
    </div>
  );
}
