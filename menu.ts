export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  badge?: string;
  spicy?: 1 | 2 | 3; // 1 = mild, 2 = medium, 3 = hot
  vegetarian?: boolean;
  popular?: boolean;
  chefNote?: string;
  allergens?: string[];
  prepTime?: string;
}

export interface MenuCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  items: MenuItem[];
}

export const menuData: MenuCategory[] = [
  {
    id: 'nigerian',
    name: 'Nigerian Classics',
    icon: 'fa-fire',
    description: 'Authentic Nigerian dishes made with love and tradition',
    items: [
      { 
        id: 'n1', 
        name: 'Jollof Rice & Chicken', 
        description: 'Smoky, tomato-rich jollof rice crowned with perfectly seasoned grilled chicken — the undisputed king of the table.', 
        price: 3500,
        popular: true,
        spicy: 2,
        prepTime: '25 mins',
        chefNote: 'Our jollof is cooked over firewood for that authentic smoky flavor.'
      },
      { 
        id: 'n2', 
        name: 'Egusi Soup & Pounded Yam', 
        description: 'Silky melon-seed soup loaded with assorted meats and spinach, served with smooth hand-pounded yam.', 
        price: 4000,
        prepTime: '30 mins',
        allergens: ['seeds']
      },
      { 
        id: 'n3', 
        name: 'Pepper Soup (Fish)', 
        description: 'Fiery, aromatic catfish pepper soup brewed with secret spices — the perfect soul-warming bowl.', 
        price: 4500,
        spicy: 3,
        prepTime: '35 mins',
        allergens: ['fish']
      },
      { 
        id: 'n4', 
        name: 'Pepper Soup (Goat)', 
        description: 'Tender goat meat slow-simmered in a peppery, herb-infused broth that tingles with every spoonful.', 
        price: 4500,
        spicy: 3,
        prepTime: '40 mins'
      },
      { 
        id: 'n5', 
        name: 'Ofada Rice & Ayamase Sauce', 
        description: 'Nutty unpolished ofada rice drenched in a rich, spicy green pepper sauce with assorted offal.', 
        price: 3800,
        spicy: 2,
        prepTime: '30 mins'
      },
      { 
        id: 'n6', 
        name: 'Suya Platter', 
        description: 'Thinly sliced, flame-kissed beef suya dusted with yaji spice, served with fresh onions and tomatoes.', 
        price: 3500, 
        badge: "Chef's Favourite",
        spicy: 2,
        popular: true,
        prepTime: '20 mins',
        chefNote: 'We use only premium cuts and our secret 12-spice yaji blend.',
        allergens: ['peanuts']
      },
      { 
        id: 'n7', 
        name: 'Efo Riro & Eba', 
        description: 'Luxurious spinach stew cooked with palm oil, locust beans, and assorted proteins alongside smooth eba.', 
        price: 3800,
        vegetarian: false,
        prepTime: '25 mins'
      },
      { 
        id: 'n8', 
        name: 'Ofe Onugbu (Bitter Leaf Soup)', 
        description: 'Thick, hearty bitter leaf soup with cocoyam thickener, stockfish, and tender beef — a true Igbo classic.', 
        price: 4200,
        prepTime: '35 mins',
        allergens: ['fish']
      },
      {
        id: 'n9',
        name: 'Amala & Ewedu with Gbegiri',
        description: 'Soft yam flour amala paired with silky ewedu and creamy gbegiri bean soup — a Yoruba delicacy.',
        price: 3500,
        prepTime: '25 mins'
      },
      {
        id: 'n10',
        name: 'Native Jollof Rice',
        description: 'Traditional palm-oil based jollof with smoky firewood flavor, served with fried fish.',
        price: 4000,
        spicy: 1,
        prepTime: '30 mins',
        allergens: ['fish']
      },
      {
        id: 'n11',
        name: 'Banga Soup & Starch',
        description: 'Rich palm fruit soup from the Niger Delta, served with soft usi starch and fresh fish.',
        price: 4500,
        prepTime: '40 mins',
        allergens: ['fish']
      },
    ],
  },
  {
    id: 'continental',
    name: 'Continental',
    icon: 'fa-utensils',
    description: 'International favorites prepared with Nigerian flair',
    items: [
      { 
        id: 'c1', 
        name: 'Spaghetti Bolognese', 
        description: 'Al dente spaghetti tossed in a slow-cooked minced beef and tomato ragù with parmesan shavings.', 
        price: 4000,
        prepTime: '20 mins',
        allergens: ['gluten', 'dairy']
      },
      { 
        id: 'c2', 
        name: 'Grilled Salmon with Herb Butter', 
        description: 'Atlantic salmon fillet grilled to perfection, finished with lemon-herb compound butter and seasonal vegetables.', 
        price: 8500,
        prepTime: '25 mins',
        allergens: ['fish', 'dairy']
      },
      { 
        id: 'c3', 
        name: 'Ribeye Steak & Fries', 
        description: 'Juicy 300g ribeye seared to your liking, served with crispy golden fries and peppercorn sauce.', 
        price: 9500, 
        badge: 'Most Ordered',
        popular: true,
        prepTime: '30 mins',
        chefNote: 'We recommend medium-rare for the perfect balance of flavor and tenderness.'
      },
      { 
        id: 'c4', 
        name: 'Chicken Cordon Bleu', 
        description: 'Tender chicken breast stuffed with ham and melted Swiss cheese, coated in golden breadcrumbs.', 
        price: 5500,
        prepTime: '25 mins',
        allergens: ['gluten', 'dairy']
      },
      { 
        id: 'c5', 
        name: 'Creamy Mushroom Pasta', 
        description: 'Penne pasta enveloped in a velvety garlic and mushroom cream sauce with fresh parsley.', 
        price: 3800,
        vegetarian: true,
        prepTime: '20 mins',
        allergens: ['gluten', 'dairy']
      },
      { 
        id: 'c6', 
        name: 'Club Sandwich', 
        description: 'Triple-decker toasted sandwich with grilled chicken, bacon, egg, lettuce, and tomato with fries.', 
        price: 3500,
        prepTime: '15 mins',
        allergens: ['gluten', 'eggs']
      },
      {
        id: 'c7',
        name: 'Chicken Alfredo',
        description: 'Fettuccine pasta in rich, creamy parmesan sauce with tender grilled chicken strips.',
        price: 4500,
        prepTime: '20 mins',
        allergens: ['gluten', 'dairy']
      },
      {
        id: 'c8',
        name: 'Grilled Lamb Chops',
        description: 'Herb-crusted lamb chops grilled to perfection, served with minted yogurt and roasted vegetables.',
        price: 9000,
        prepTime: '35 mins',
        allergens: ['dairy']
      },
      {
        id: 'c9',
        name: 'Caesar Salad with Grilled Chicken',
        description: 'Crisp romaine lettuce, parmesan, croutons, and creamy Caesar dressing topped with sliced chicken.',
        price: 3500,
        prepTime: '15 mins',
        allergens: ['gluten', 'dairy', 'eggs']
      },
    ],
  },
  {
    id: 'grills',
    name: 'Grills & BBQ',
    icon: 'fa-drumstick-bite',
    description: 'Fire-kissed perfection from our charcoal grills',
    items: [
      { 
        id: 'g1', 
        name: 'Whole Grilled Tilapia', 
        description: 'Whole tilapia marinated in spicy pepper marinade, grilled over open flames until charred and flaky.', 
        price: 5000,
        spicy: 2,
        prepTime: '30 mins',
        allergens: ['fish']
      },
      { 
        id: 'g2', 
        name: 'BBQ Pork Ribs', 
        description: 'Fall-off-the-bone pork ribs glazed with our signature smoky-sweet BBQ sauce, served with coleslaw.', 
        price: 7500,
        popular: true,
        prepTime: '45 mins'
      },
      { 
        id: 'g3', 
        name: 'Mixed Grill Platter', 
        description: 'A generous sharing platter of grilled chicken, beef medallions, and fish fillet with pepper sauce.', 
        price: 8000,
        badge: 'Share & Celebrate',
        prepTime: '40 mins',
        allergens: ['fish']
      },
      { 
        id: 'g4', 
        name: 'Grilled Spatchcock Chicken', 
        description: 'Whole butterflied chicken rubbed with herbs and spices, grilled until golden with crispy skin.', 
        price: 6500,
        prepTime: '45 mins'
      },
      { 
        id: 'g5', 
        name: 'BBQ Lamb Chops', 
        description: 'Succulent lamb chops chargrilled with rosemary and garlic, served pink with mint yoghurt dip.', 
        price: 9000,
        prepTime: '30 mins',
        allergens: ['dairy']
      },
      { 
        id: 'g6', 
        name: 'Grilled Prawns', 
        description: 'Jumbo tiger prawns basted in garlic-chili butter, grilled until pink and served with lemon wedges.', 
        price: 7000,
        spicy: 1,
        prepTime: '20 mins',
        allergens: ['shellfish', 'dairy']
      },
      {
        id: 'g7',
        name: 'Asun (Spicy Grilled Goat)',
        description: 'Tender goat meat pieces grilled with scotch bonnets and onions — a Lagos party favorite.',
        price: 5500,
        spicy: 3,
        popular: true,
        prepTime: '35 mins'
      },
      {
        id: 'g8',
        name: 'Grilled Croaker Fish',
        description: 'Whole croaker fish seasoned with African spices and grilled to crispy perfection.',
        price: 5500,
        spicy: 2,
        prepTime: '30 mins',
        allergens: ['fish']
      },
    ],
  },
  {
    id: 'fastfood',
    name: 'Fast Food',
    icon: 'fa-burger',
    description: 'Quick bites and comfort food favorites',
    items: [
      { 
        id: 'f1', 
        name: 'Crispy Chicken Burger', 
        description: 'Crunchy buttermilk-fried chicken fillet in a brioche bun with pickles, lettuce, and spicy mayo.', 
        price: 3000,
        popular: true,
        spicy: 1,
        prepTime: '15 mins',
        allergens: ['gluten', 'eggs']
      },
      { 
        id: 'f2', 
        name: 'Loaded Cheese Fries', 
        description: 'Crispy golden fries smothered in melted cheddar, bacon bits, jalapeños, and sour cream drizzle.', 
        price: 2500,
        vegetarian: false,
        spicy: 1,
        prepTime: '12 mins',
        allergens: ['dairy']
      },
      { 
        id: 'f3', 
        name: 'Chicken Shawarma', 
        description: 'Warm pita wrapped around spiced grilled chicken, crunchy vegetables, and creamy garlic sauce.', 
        price: 2500,
        popular: true,
        prepTime: '12 mins',
        allergens: ['gluten', 'dairy']
      },
      { 
        id: 'f4', 
        name: 'Buffalo Wings (6 pcs)', 
        description: 'Crispy fried chicken wings tossed in fiery buffalo sauce, served with blue cheese dip and celery.', 
        price: 3000,
        spicy: 2,
        prepTime: '18 mins',
        allergens: ['dairy']
      },
      { 
        id: 'f5', 
        name: 'Buffalo Wings (12 pcs)', 
        description: 'Double the fire — twelve crispy buffalo wings with blue cheese dip for the truly hungry.', 
        price: 5500,
        spicy: 2,
        prepTime: '20 mins',
        allergens: ['dairy']
      },
      { 
        id: 'f6', 
        name: 'Beef Kebab Wrap', 
        description: 'Seasoned beef kebab chunks wrapped in soft tortilla with hummus, pickled onions, and hot sauce.', 
        price: 2800,
        spicy: 1,
        prepTime: '15 mins',
        allergens: ['gluten', 'sesame']
      },
      { 
        id: 'f7', 
        name: 'Fish & Chips', 
        description: 'Beer-battered cod fillet with thick-cut chips, mushy peas, and homemade tartar sauce.', 
        price: 3500,
        prepTime: '18 mins',
        allergens: ['gluten', 'fish']
      },
      {
        id: 'f8',
        name: 'Classic Beef Burger',
        description: 'Juicy beef patty with cheddar cheese, caramelized onions, lettuce, tomato, and secret sauce.',
        price: 3500,
        prepTime: '15 mins',
        allergens: ['gluten', 'dairy']
      },
      {
        id: 'f9',
        name: 'Vegetable Spring Rolls (6 pcs)',
        description: 'Crispy golden spring rolls filled with seasoned vegetables, served with sweet chili sauce.',
        price: 1800,
        vegetarian: true,
        prepTime: '12 mins',
        allergens: ['gluten']
      },
      {
        id: 'f10',
        name: 'Chicken Nuggets & Fries',
        description: 'Golden crispy chicken nuggets with seasoned fries and your choice of dipping sauce.',
        price: 2500,
        prepTime: '15 mins',
        allergens: ['gluten']
      },
    ],
  },
  {
    id: 'starters',
    name: 'Small Chops & Starters',
    icon: 'fa-plate-wheat',
    description: 'Perfect party starters and appetizers',
    items: [
      { 
        id: 's1', 
        name: 'Small Chops Platter', 
        description: 'The party starter — golden puff puff, crispy spring rolls, samosas, and chicken skewers on one plate.', 
        price: 4000,
        popular: true,
        prepTime: '20 mins',
        allergens: ['gluten']
      },
      { 
        id: 's2', 
        name: 'Peppered Snail', 
        description: 'Giant African snails sautéed in a fiery blend of scotch bonnets, onions, and aromatic spices.', 
        price: 4500,
        spicy: 3,
        prepTime: '25 mins'
      },
      { 
        id: 's3', 
        name: 'Fried Plantain & Pepper Dip', 
        description: 'Sweet ripe plantain fried to caramelised perfection, paired with a tangy scotch bonnet pepper dip.', 
        price: 1500,
        vegetarian: true,
        spicy: 2,
        prepTime: '10 mins'
      },
      { 
        id: 's4', 
        name: 'Scotch Eggs', 
        description: 'Hard-boiled eggs wrapped in seasoned sausage meat, coated in breadcrumbs, and fried until golden.', 
        price: 2000,
        prepTime: '15 mins',
        allergens: ['gluten', 'eggs']
      },
      { 
        id: 's5', 
        name: 'Cream of Tomato Soup', 
        description: 'Velvety roasted tomato soup finished with cream and fresh basil, served with crusty bread.', 
        price: 2000,
        vegetarian: true,
        prepTime: '15 mins',
        allergens: ['dairy', 'gluten']
      },
      {
        id: 's6',
        name: 'Peppered Gizzard',
        description: 'Tender chicken gizzards stir-fried with peppers and onions in a spicy sauce.',
        price: 2500,
        spicy: 2,
        popular: true,
        prepTime: '20 mins'
      },
      {
        id: 's7',
        name: 'Kilishi (Nigerian Beef Jerky)',
        description: 'Thin strips of spiced dried beef — a Northern Nigerian delicacy perfect for snacking.',
        price: 3000,
        spicy: 2,
        prepTime: '5 mins',
        allergens: ['peanuts']
      },
      {
        id: 's8',
        name: 'Moi Moi (Bean Pudding)',
        description: 'Steamed bean pudding with eggs and fish, wrapped in banana leaves.',
        price: 1500,
        prepTime: '10 mins',
        allergens: ['eggs', 'fish']
      },
      {
        id: 's9',
        name: 'Akara (Bean Cakes)',
        description: 'Crispy deep-fried bean cakes served with a spicy pepper sauce.',
        price: 1200,
        vegetarian: true,
        spicy: 1,
        prepTime: '12 mins'
      },
    ],
  },
  {
    id: 'drinks',
    name: 'Drinks & Desserts',
    icon: 'fa-wine-glass',
    description: 'Refreshing drinks and sweet endings',
    items: [
      { 
        id: 'd1', 
        name: 'Chapman', 
        description: 'Nigeria\'s favourite cocktail — a refreshing mix of Fanta, Sprite, grenadine, cucumber, and citrus.', 
        price: 1500,
        popular: true,
        prepTime: '5 mins'
      },
      { 
        id: 'd2', 
        name: 'Zobo (Chilled)', 
        description: 'Ice-cold hibiscus drink infused with ginger, pineapple, and cloves — sweet, tangy, and deeply refreshing.', 
        price: 1000,
        vegetarian: true,
        prepTime: '3 mins'
      },
      { 
        id: 'd3', 
        name: 'Fresh Fruit Juice', 
        description: 'Freshly blended seasonal fruits — choose from watermelon, pineapple, orange, or mixed tropical.', 
        price: 1500,
        vegetarian: true,
        prepTime: '5 mins'
      },
      { 
        id: 'd4', 
        name: 'Chapman Mocktail', 
        description: 'A refined, non-alcoholic Chapman elevated with fresh fruit garnish and premium bitters.', 
        price: 2000,
        prepTime: '5 mins'
      },
      { 
        id: 'd5', 
        name: 'Maltina / Soft Drinks', 
        description: 'Your choice of chilled Maltina, Coca-Cola, Fanta, Sprite, or Schweppes served ice cold.', 
        price: 500,
        prepTime: '1 min'
      },
      { 
        id: 'd6', 
        name: 'Chapman Sangria', 
        description: 'Our signature twist — classic Chapman meets fruity sangria with floating orange and apple slices.', 
        price: 2500,
        prepTime: '5 mins'
      },
      { 
        id: 'd7', 
        name: 'Ice Cream (2 Scoops)', 
        description: 'Creamy artisan ice cream — choose from vanilla, chocolate, strawberry, or cookies & cream.', 
        price: 1500,
        vegetarian: true,
        prepTime: '3 mins',
        allergens: ['dairy']
      },
      { 
        id: 'd8', 
        name: 'Chocolate Lava Cake', 
        description: 'Warm, gooey chocolate fondant with a molten centre, served with vanilla ice cream and berry coulis.', 
        price: 3000,
        popular: true,
        prepTime: '15 mins',
        allergens: ['dairy', 'gluten', 'eggs']
      },
      { 
        id: 'd9', 
        name: 'Pineapple Upside-Down Cake', 
        description: 'Caramelised pineapple rings atop a buttery sponge cake, served warm with whipped cream.', 
        price: 2500,
        vegetarian: true,
        prepTime: '10 mins',
        allergens: ['dairy', 'gluten', 'eggs']
      },
      {
        id: 'd10',
        name: 'Kunu (Millet Drink)',
        description: 'Traditional Northern Nigerian millet-based drink, lightly spiced and served chilled.',
        price: 800,
        vegetarian: true,
        prepTime: '3 mins'
      },
      {
        id: 'd11',
        name: 'Tiger Nut Milk (Kunun Aya)',
        description: 'Creamy, sweet drink made from tiger nuts, dates, and coconut — naturally dairy-free.',
        price: 1200,
        vegetarian: true,
        prepTime: '3 mins',
        allergens: ['nuts']
      },
      {
        id: 'd12',
        name: 'Chin Chin (Snack Pack)',
        description: 'Crunchy, sweet fried dough bites — Nigeria\'s favorite snack.',
        price: 800,
        vegetarian: true,
        prepTime: '2 mins',
        allergens: ['gluten']
      },
      {
        id: 'd13',
        name: 'Puff Puff (6 pcs)',
        description: 'Fluffy, golden Nigerian doughnuts dusted with powdered sugar.',
        price: 1000,
        vegetarian: true,
        prepTime: '10 mins',
        allergens: ['gluten']
      },
    ],
  },
];

export const comboDeals = [
  {
    id: 'combo1',
    name: 'Date Night Special',
    description: 'Perfect for two — share a romantic dinner',
    items: ['Suya Platter', 'Ribeye Steak', '2x Chapman', 'Chocolate Lava Cake'],
    originalPrice: 17500,
    comboPrice: 14500,
    savings: 3000,
    image: 'steak',
    popular: true,
  },
  {
    id: 'combo2',
    name: 'Family Feast',
    description: 'Feed the whole family with this generous spread',
    items: ['Jollof Rice (4 portions)', 'Grilled Chicken (whole)', 'Fried Plantain', '4x Soft Drinks'],
    originalPrice: 18000,
    comboPrice: 14000,
    savings: 4000,
    image: 'jollof',
  },
  {
    id: 'combo3',
    name: 'Party Starter Pack',
    description: 'Get the party going with our small chops bundle',
    items: ['Small Chops Platter x2', 'Peppered Snail', 'Peppered Gizzard', '4x Chapman'],
    originalPrice: 16500,
    comboPrice: 13000,
    savings: 3500,
    image: 'smallchops',
  },
  {
    id: 'combo4',
    name: 'Quick Lunch Deal',
    description: 'Fast and satisfying — perfect for your lunch break',
    items: ['Chicken Shawarma', 'Loaded Cheese Fries', 'Soft Drink'],
    originalPrice: 5500,
    comboPrice: 4500,
    savings: 1000,
    image: 'fastfood',
  },
  {
    id: 'combo5',
    name: 'Grill Master Platter',
    description: 'For serious meat lovers — a carnivore\'s dream',
    items: ['Mixed Grill Platter', 'Asun', 'Suya Platter', '2x Zobo'],
    originalPrice: 19000,
    comboPrice: 15500,
    savings: 3500,
    image: 'grill',
    popular: true,
  },
];

export const chefsSpecials = [
  {
    ...menuData[0].items[5], // Suya Platter
    badge: "Chef's Favourite",
    poeticDescription: 'Hand-sliced premium beef, kissed by open flame and dusted with our legendary yaji spice blend — each bite a celebration of smoke, heat, and tradition.',
  },
  {
    ...menuData[1].items[2], // Ribeye Steak
    badge: 'Most Ordered',
    poeticDescription: 'A magnificent 300g cut, seared until a perfect crust forms, revealing a blushing, buttery interior — paired with golden fries and our signature peppercorn sauce.',
  },
  {
    ...menuData[2].items[2], // Mixed Grill
    badge: 'Share & Celebrate',
    poeticDescription: 'A feast for the table — tender chicken, succulent beef medallions, and flaky fish fillet, all kissed by charcoal flames and served with our house pepper sauce.',
  },
];

export const cateringPackages = [
  {
    id: 'catering1',
    name: 'Starter Package',
    description: 'Perfect for intimate gatherings and small parties',
    serves: '20-30 guests',
    price: 150000,
    includes: [
      'Jollof Rice',
      'Fried Rice',
      'Grilled Chicken',
      'Small Chops Platter',
      'Soft Drinks',
      'Disposable plates & cutlery',
    ],
  },
  {
    id: 'catering2',
    name: 'Classic Package',
    description: 'Our most popular choice for medium-sized events',
    serves: '50-80 guests',
    price: 350000,
    includes: [
      'Jollof Rice',
      'Fried Rice',
      'Pounded Yam & Egusi',
      'Grilled Chicken & Fish',
      'Suya Platter',
      'Small Chops Variety',
      'Assorted Drinks',
      'Premium disposables',
      'Service staff (2)',
    ],
    popular: true,
  },
  {
    id: 'catering3',
    name: 'Premium Package',
    description: 'The full Kitchen Fingers experience for large celebrations',
    serves: '100-150 guests',
    price: 650000,
    includes: [
      'Full Nigerian spread (5 dishes)',
      'Continental options (3 dishes)',
      'Live grill station',
      'Premium small chops',
      'Full bar setup',
      'Premium dinnerware',
      'Service staff (5)',
      'Event coordinator',
    ],
  },
  {
    id: 'catering4',
    name: 'Royal Package',
    description: 'No limits — the ultimate celebration experience',
    serves: '200+ guests',
    price: 1200000,
    includes: [
      'Complete Nigerian & Continental menu',
      'Multiple live cooking stations',
      'Premium bar with mixologist',
      'Luxury dinnerware & decor',
      'Full service team (10+)',
      'Event manager',
      'Custom menu design',
      'Post-event cleaning',
    ],
  },
];
