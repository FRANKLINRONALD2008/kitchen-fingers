import { useState, useEffect, useMemo } from 'react';
import { useCart } from '../context/CartContext';
import { menuData, comboDeals } from '../data/menu';
import { categoryImages, foodImages } from '../data/images';
import type { MenuItem } from '../data/menu';

function formatPrice(price: number) {
  return '₦' + price.toLocaleString();
}

export default function Menu() {
  const { addToCart } = useCart();
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    vegetarian: false,
    spicy: false,
    popular: false,
    maxPrice: 0,
  });
  const [sortBy, setSortBy] = useState<'default' | 'price-low' | 'price-high' | 'popular'>('default');
  const [addedToCart, setAddedToCart] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [specialInstructions, setSpecialInstructions] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Check for hash to scroll to combos
    if (window.location.hash === '#combos') {
      setTimeout(() => {
        document.getElementById('combos')?.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    }
  }, []);

  const handleAddToCart = (item: MenuItem, instructions?: string) => {
    addToCart(item, 1, instructions);
    setAddedToCart(item.id);
    setSelectedItem(null);
    setSpecialInstructions('');
    setTimeout(() => setAddedToCart(null), 1500);
  };

  // Get all items or filter by category
  const categoryItems = useMemo(() => {
    if (activeTab === 'all') {
      return menuData.flatMap(cat => cat.items);
    }
    return menuData.find(cat => cat.id === activeTab)?.items || [];
  }, [activeTab]);

  // Apply search and filters
  const filteredItems = useMemo(() => {
    let items = [...categoryItems];

    // Search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      items = items.filter(item => 
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
      );
    }

    // Filters
    if (filters.vegetarian) {
      items = items.filter(item => item.vegetarian);
    }
    if (filters.spicy) {
      items = items.filter(item => item.spicy && item.spicy >= 2);
    }
    if (filters.popular) {
      items = items.filter(item => item.popular || item.badge);
    }
    if (filters.maxPrice > 0) {
      items = items.filter(item => item.price <= filters.maxPrice);
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        items.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        items.sort((a, b) => b.price - a.price);
        break;
      case 'popular':
        items.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0));
        break;
    }

    return items;
  }, [categoryItems, searchQuery, filters, sortBy]);

  const activeCategory = menuData.find(cat => cat.id === activeTab);

  return (
    <div className="bg-dark min-h-screen pt-20">
      {/* Hero Banner */}
      <section className="relative h-64 md:h-80 overflow-hidden">
        <img 
          src={activeTab !== 'all' ? categoryImages[activeTab] : chefsSpecialImages[1].url}
          alt="Menu"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/70 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-cream mb-2">
              {activeTab === 'all' ? 'Our Menu' : activeCategory?.name}
            </h1>
            <p className="font-body text-white/60 max-w-md mx-auto px-4">
              {activeTab === 'all' 
                ? 'Explore our full collection of authentic Nigerian and continental dishes'
                : activeCategory?.description
              }
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="bg-dark-800 border-b border-white/5 sticky top-16 md:top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative w-full md:w-80">
              <i className="fa-solid fa-search absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
              <input
                type="text"
                placeholder="Search dishes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-full bg-dark-700 border border-white/10 focus:border-amber focus:ring-2 focus:ring-amber/20 outline-none transition-all font-body text-white placeholder-white/30 text-sm"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white"
                >
                  <i className="fa-solid fa-xmark" />
                </button>
              )}
            </div>

            {/* Quick Filters */}
            <div className="flex flex-wrap gap-2 justify-center">
              <button
                onClick={() => setFilters(f => ({ ...f, popular: !f.popular }))}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                  filters.popular 
                    ? 'bg-amber text-dark' 
                    : 'bg-dark-700 text-white/50 hover:text-white border border-white/10'
                }`}
              >
                <i className="fa-solid fa-fire mr-1" /> Popular
              </button>
              <button
                onClick={() => setFilters(f => ({ ...f, vegetarian: !f.vegetarian }))}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                  filters.vegetarian 
                    ? 'bg-green-500 text-white' 
                    : 'bg-dark-700 text-white/50 hover:text-white border border-white/10'
                }`}
              >
                <i className="fa-solid fa-leaf mr-1" /> Vegetarian
              </button>
              <button
                onClick={() => setFilters(f => ({ ...f, spicy: !f.spicy }))}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                  filters.spicy 
                    ? 'bg-red-500 text-white' 
                    : 'bg-dark-700 text-white/50 hover:text-white border border-white/10'
                }`}
              >
                🌶️ Spicy
              </button>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-4 py-2 rounded-full text-xs font-medium bg-dark-700 text-white/70 border border-white/10 outline-none"
              >
                <option value="default">Sort: Default</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="popular">Most Popular</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="bg-dark border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto gap-2 py-4 scrollbar-hide">
            <button
              onClick={() => setActiveTab('all')}
              className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeTab === 'all'
                  ? 'bg-amber text-dark shadow-lg shadow-amber/20'
                  : 'bg-dark-700 text-white/60 hover:text-white border border-white/5'
              }`}
            >
              <i className="fa-solid fa-grid-2 mr-2" />
              All Dishes
            </button>
            {menuData.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveTab(category.id)}
                className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                  activeTab === category.id
                    ? 'bg-amber text-dark shadow-lg shadow-amber/20'
                    : 'bg-dark-700 text-white/60 hover:text-white border border-white/5'
                }`}
              >
                <i className={`fa-solid ${category.icon} mr-2`} />
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Results count */}
          <div className="flex items-center justify-between mb-6">
            <p className="font-body text-white/40 text-sm">
              Showing {filteredItems.length} {filteredItems.length === 1 ? 'dish' : 'dishes'}
              {searchQuery && ` for "${searchQuery}"`}
            </p>
            {(searchQuery || filters.vegetarian || filters.spicy || filters.popular) && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setFilters({ vegetarian: false, spicy: false, popular: false, maxPrice: 0 });
                }}
                className="text-amber text-sm hover:underline"
              >
                Clear filters
              </button>
            )}
          </div>

          {filteredItems.length === 0 ? (
            <div className="text-center py-20">
              <i className="fa-solid fa-search text-white/10 text-5xl mb-4" />
              <p className="font-body text-white/40">No dishes found matching your criteria</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setFilters({ vegetarian: false, spicy: false, popular: false, maxPrice: 0 });
                  setActiveTab('all');
                }}
                className="mt-4 text-amber hover:underline text-sm"
              >
                Reset all filters
              </button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-dark-700 rounded-xl p-5 border border-white/5 hover:border-amber/30 hover:shadow-lg hover:shadow-amber/5 transition-all duration-300 group"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1 pr-2">
                      <h3 className="font-heading text-xl font-bold text-cream group-hover:text-amber transition-colors">
                        {item.name}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        {item.spicy && (
                          <span className="text-red-400 text-xs" title={`Spicy level ${item.spicy}`}>
                            {'🌶️'.repeat(item.spicy)}
                          </span>
                        )}
                        {item.vegetarian && (
                          <span className="text-green-400 text-xs" title="Vegetarian">
                            <i className="fa-solid fa-leaf" />
                          </span>
                        )}
                        {item.prepTime && (
                          <span className="text-white/30 text-xs">
                            <i className="fa-solid fa-clock mr-1" />
                            {item.prepTime}
                          </span>
                        )}
                      </div>
                    </div>
                    {item.badge && (
                      <span className="flex-shrink-0 bg-amber/20 text-amber text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wide">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  
                  <p className="font-body text-white/40 text-sm leading-relaxed mb-3">{item.description}</p>
                  
                  {item.chefNote && (
                    <p className="font-body text-amber/60 text-xs italic mb-3 flex items-start gap-2">
                      <i className="fa-solid fa-quote-left text-[10px] mt-1" />
                      {item.chefNote}
                    </p>
                  )}

                  {item.allergens && item.allergens.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-3">
                      {item.allergens.map((allergen) => (
                        <span
                          key={allergen}
                          className="bg-red-500/10 text-red-400/70 text-[10px] px-2 py-0.5 rounded-full"
                        >
                          {allergen}
                        </span>
                      ))}
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between pt-2 border-t border-white/5">
                    <span className="font-heading text-xl font-bold text-amber">{formatPrice(item.price)}</span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setSelectedItem(item)}
                        className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 text-white/50 hover:text-white flex items-center justify-center transition-all text-xs"
                        title="Add special instructions"
                      >
                        <i className="fa-solid fa-pen" />
                      </button>
                      <button
                        onClick={() => handleAddToCart(item)}
                        className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 flex items-center gap-1.5 ${
                          addedToCart === item.id
                            ? 'bg-green-500 text-white'
                            : 'bg-amber/10 hover:bg-amber text-amber hover:text-dark'
                        }`}
                      >
                        {addedToCart === item.id ? (
                          <>✓ Added</>
                        ) : (
                          <><i className="fa-solid fa-plus text-[10px]" /> Add</>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Combo Deals Section */}
      <section id="combos" className="bg-dark-800 py-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-amber font-body text-sm tracking-[0.3em] uppercase">Save More</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-cream mt-3">Combo Deals</h2>
            <p className="font-body text-white/50 mt-2">Bundle your favorites and save big</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {comboDeals.map((combo) => (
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
                  <div className="flex items-center justify-between pt-3 border-t border-white/5">
                    <div>
                      <span className="font-body text-white/30 text-sm line-through">{formatPrice(combo.originalPrice)}</span>
                      <span className="font-heading text-xl font-bold text-amber ml-2">{formatPrice(combo.comboPrice)}</span>
                    </div>
                    <button
                      onClick={() => {
                        // Add combo as a single item
                        addToCart({
                          id: combo.id,
                          name: combo.name,
                          description: combo.items.join(', '),
                          price: combo.comboPrice,
                        });
                        setAddedToCart(combo.id);
                        setTimeout(() => setAddedToCart(null), 1500);
                      }}
                      className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                        addedToCart === combo.id
                          ? 'bg-green-500 text-white'
                          : 'bg-amber hover:bg-amber-light text-dark'
                      }`}
                    >
                      {addedToCart === combo.id ? '✓ Added!' : 'Order Combo'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Instructions Modal */}
      {selectedItem && (
        <div 
          className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div 
            className="bg-dark-700 rounded-2xl p-6 max-w-md w-full border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-heading text-xl font-bold text-cream">{selectedItem.name}</h3>
                <p className="font-heading text-amber font-bold">{formatPrice(selectedItem.price)}</p>
              </div>
              <button
                onClick={() => setSelectedItem(null)}
                className="text-white/30 hover:text-white"
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>
            <div className="mb-4">
              <label className="block font-body text-sm text-white/50 mb-2">
                Special Instructions (optional)
              </label>
              <textarea
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                placeholder="E.g., No onions, extra spicy, well done..."
                className="w-full px-4 py-3 rounded-xl bg-dark-800 border border-white/10 focus:border-amber outline-none text-white placeholder-white/30 font-body text-sm resize-none"
                rows={3}
              />
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setSelectedItem(null)}
                className="flex-1 py-3 rounded-xl border border-white/10 text-white/70 hover:text-white hover:border-white/30 transition-all font-medium"
              >
                Cancel
              </button>
              <button
                onClick={() => handleAddToCart(selectedItem, specialInstructions)}
                className="flex-1 py-3 rounded-xl bg-amber hover:bg-amber-light text-dark font-semibold transition-all"
              >
                Add to Order
              </button>
            </div>
          </div>
        </div>
      )}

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
    </div>
  );
}

// Import for image
const chefsSpecialImages = [
  { url: 'https://images.pexels.com/photos/30788246/pexels-photo-30788246.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800' },
  { url: 'https://images.pexels.com/photos/36683019/pexels-photo-36683019.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800' },
];
