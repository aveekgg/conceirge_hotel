import { Product } from '../types';

export const products: Product[] = [
  // TAJ MAHAL PALACE - MUMBAI
  {
    id: 'taj-mumbai-1',
    name: 'Deluxe Sea View Room - Taj Mahal Palace Mumbai',
    brand: 'Taj Mahal Palace Mumbai',
    category: 'accommodation',
    price: 35000,
    originalPrice: 40000,
    sizes: ['King Bed', 'Twin Beds'],
    colors: ['Sea View', 'Premium'],
    description: 'Iconic luxury with breathtaking views of the Arabian Sea and Gateway of India. Colonial grandeur meets contemporary elegance.',
    imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=400&fit=crop',
    rating: 4.9,
    inStock: true,
    features: ['Arabian Sea view', 'Gateway of India view', 'Marble bathroom', 'Premium toiletries', 'High-speed WiFi', '24-hour butler service']
  },
  {
    id: 'taj-mumbai-2',
    name: 'Grand Presidential Suite - Taj Mahal Palace Mumbai',
    brand: 'Taj Mahal Palace Mumbai',
    category: 'accommodation',
    price: 250000,
    sizes: ['Presidential Suite'],
    colors: ['Ultra Luxury'],
    description: 'The epitome of luxury overlooking the Arabian Sea. This suite has hosted royalty, dignitaries, and celebrities from around the world.',
    imageUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=400&fit=crop',
    rating: 5.0,
    inStock: true,
    features: ['Private terrace', 'Jacuzzi', 'Personal butler', 'Grand piano', 'Dining room', 'Library', 'Private chef access']
  },
  {
    id: 'taj-mumbai-3',
    name: 'Masala Kraft - Modern Indian Cuisine Mumbai',
    brand: 'Taj Mahal Palace Mumbai',
    category: 'dining',
    price: 8500,
    sizes: ['2 guests', '4 guests', '6 guests'],
    colors: ['Fine Dining', 'Tasting Menu', 'À la carte'],
    description: 'Contemporary Indian cuisine with traditional flavors. Signature restaurant offering innovative takes on regional Indian dishes.',
    imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=400&fit=crop',
    rating: 4.8,
    inStock: true,
    features: ['Regional specialties', 'Wine pairing', 'Chef\'s table', 'Vegetarian options', 'Live kitchen', 'Waterfront views']
  },
  {
    id: 'taj-mumbai-4',
    name: 'Wasabi by Morimoto - Japanese Dining Mumbai',
    brand: 'Taj Mahal Palace Mumbai',
    category: 'dining',
    price: 12000,
    sizes: ['2 guests', '4 guests', 'Omakase'],
    colors: ['Sushi', 'Teppanyaki', 'Kaiseki'],
    description: 'Master Chef Morimoto\'s signature restaurant featuring authentic Japanese cuisine with contemporary flair.',
    imageUrl: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=400&fit=crop',
    rating: 4.9,
    inStock: true,
    features: ['Omakase experience', 'Sake collection', 'Teppanyaki counter', 'Fresh seafood', 'Japanese whisky bar']
  },
  {
    id: 'taj-mumbai-5',
    name: 'Jiva Spa - Taj Mahal Palace Mumbai',
    brand: 'Taj Mahal Palace Mumbai',
    category: 'spa',
    price: 10000,
    sizes: ['60 min', '90 min', '120 min'],
    colors: ['Royal Ayurveda', 'Aromatherapy', 'Deep Tissue'],
    description: 'Holistic wellness combining ancient Indian therapies with modern techniques. Overlooking the Arabian Sea.',
    imageUrl: 'https://images.unsplash.com/photo-1596178060810-fb4bd482ee2c?w=400&h=400&fit=crop',
    rating: 4.9,
    inStock: true,
    features: ['Ayurvedic treatments', 'Sea view therapy rooms', 'Steam & sauna', 'Vitality pool', 'Yoga sessions', 'Meditation garden']
  },

  // TAJ PALACE - DELHI
  {
    id: 'taj-delhi-1',
    name: 'Luxury Room - Taj Palace New Delhi',
    brand: 'Taj Palace New Delhi',
    category: 'accommodation',
    price: 28000,
    originalPrice: 32000,
    sizes: ['King Bed', 'Twin Beds'],
    colors: ['Garden View', 'City View'],
    description: 'Contemporary luxury in the heart of Delhi\'s diplomatic enclave. Elegant décor with modern amenities.',
    imageUrl: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=400&fit=crop',
    rating: 4.7,
    inStock: true,
    features: ['Garden views', 'Walk-in wardrobe', 'Marble bathroom', 'Nespresso machine', 'Smart TV', 'Work desk']
  },
  {
    id: 'taj-delhi-2',
    name: 'Heritage Taj Suite - Taj Palace New Delhi',
    brand: 'Taj Palace New Delhi',
    category: 'accommodation',
    price: 150000,
    sizes: ['Executive Suite'],
    colors: ['Premium Luxury'],
    description: 'Spacious suite with separate living areas, offering panoramic views of Delhi. Perfect blend of tradition and modernity.',
    imageUrl: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=400&h=400&fit=crop',
    rating: 4.8,
    inStock: true,
    features: ['Separate living room', 'Dining area', 'Walk-in closet', 'Marble bathroom', 'Butler service', 'Club lounge access']
  },
  {
    id: 'taj-delhi-3',
    name: 'Varq - Progressive Indian Delhi',
    brand: 'Taj Palace New Delhi',
    category: 'dining',
    price: 9500,
    sizes: ['2 guests', '4 guests', '6 guests'],
    colors: ['Fine Dining', 'Tasting Menu', 'Chef\'s Special'],
    description: 'Molecular gastronomy meets traditional Indian cuisine. Award-winning restaurant with innovative presentations.',
    imageUrl: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=400&fit=crop',
    rating: 4.8,
    inStock: true,
    features: ['Molecular gastronomy', 'Wine cellar', 'Open kitchen', 'Vegetarian tasting menu', 'Seasonal ingredients', 'Private dining room']
  },
  {
    id: 'taj-delhi-4',
    name: 'Orient Express - European Fine Dining Delhi',
    brand: 'Taj Palace New Delhi',
    category: 'dining',
    price: 10500,
    sizes: ['2 guests', '4 guests', 'Prix Fixe'],
    colors: ['French', 'Italian', 'Mediterranean'],
    description: 'Elegant European dining inspired by the legendary train. Classic Continental cuisine with impeccable service.',
    imageUrl: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&h=400&fit=crop',
    rating: 4.7,
    inStock: true,
    features: ['French cuisine', 'Extensive wine list', 'Live music', 'Champagne bar', 'Outdoor terrace', 'Sunday brunch']
  },
  {
    id: 'taj-delhi-5',
    name: 'J Wellness Circle - Taj Palace Delhi',
    brand: 'Taj Palace New Delhi',
    category: 'spa',
    price: 9000,
    sizes: ['60 min', '90 min', '120 min'],
    colors: ['Swedish', 'Thai', 'Hot Stone'],
    description: 'Contemporary wellness sanctuary offering global therapies. State-of-the-art fitness and spa facilities.',
    imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=400&fit=crop',
    rating: 4.7,
    inStock: true,
    features: ['International therapies', 'Heated pool', 'Fitness center', 'Steam room', 'Personal training', 'Wellness consultations']
  },

  // TAJ MALABAR - KOCHI
  {
    id: 'taj-kochi-1',
    name: 'Harbour View Room - Taj Malabar Kochi',
    brand: 'Taj Malabar Kochi',
    category: 'accommodation',
    price: 22000,
    sizes: ['King Bed', 'Twin Beds'],
    colors: ['Harbour View', 'Heritage Wing'],
    description: 'Colonial heritage meets Kerala hospitality. Overlooking the historic Kochi harbour and Arabian Sea.',
    imageUrl: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=400&h=400&fit=crop',
    rating: 4.6,
    inStock: true,
    features: ['Harbour views', 'Kerala architecture', 'Balcony', 'Traditional décor', 'Tea/coffee maker', 'WiFi']
  },
  {
    id: 'taj-kochi-2',
    name: 'Royal Suite - Taj Malabar Kochi',
    brand: 'Taj Malabar Kochi',
    category: 'accommodation',
    price: 85000,
    sizes: ['Suite'],
    colors: ['Luxury'],
    description: 'Palatial suite in the historic wing with antique furnishings and stunning waterfront views.',
    imageUrl: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=400&fit=crop',
    rating: 4.8,
    inStock: true,
    features: ['Waterfront views', 'Antique furniture', 'Private sit-out', 'Butler service', 'Separate living area', 'Heritage ambiance']
  },
  {
    id: 'taj-kochi-3',
    name: 'Rice Boat - Kerala Seafood Kochi',
    brand: 'Taj Malabar Kochi',
    category: 'dining',
    price: 6500,
    sizes: ['2 guests', '4 guests', 'Family'],
    colors: ['Seafood', 'Kerala Cuisine', 'Coastal'],
    description: 'Authentic Kerala seafood in a traditional houseboat setting. Fresh catch prepared with local spices.',
    imageUrl: 'https://images.unsplash.com/photo-1588302079100-80156045403d?q=80&w=1925&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    rating: 4.7,
    inStock: true,
    features: ['Fresh seafood', 'Kerala specialties', 'Waterfront dining', 'Toddy pairing', 'Live cooking', 'Outdoor seating']
  },
  {
    id: 'taj-kochi-4',
    name: 'Pepper - All Day Dining Kochi',
    brand: 'Taj Malabar Kochi',
    category: 'dining',
    price: 4000,
    sizes: ['2 guests', '4 guests', 'Buffet'],
    colors: ['International', 'Indian', 'Continental'],
    description: 'Global cuisines with local flavors. Interactive kitchens and harbour views.',
    imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=400&fit=crop',
    rating: 4.5,
    inStock: true,
    features: ['International buffet', 'À la carte menu', 'Live stations', 'Harbour views', 'All-day service', 'Theme nights']
  },
  {
    id: 'taj-kochi-5',
    name: 'Jiva Spa - Taj Malabar Kochi',
    brand: 'Taj Malabar Kochi',
    category: 'spa',
    price: 7500,
    sizes: ['60 min', '90 min', '120 min'],
    colors: ['Kerala Ayurveda', 'Panchakarma', 'Rejuvenation'],
    description: 'Traditional Kerala Ayurveda in a serene waterfront setting. Authentic treatments using herbal oils.',
    imageUrl: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&h=400&fit=crop',
    rating: 4.8,
    inStock: true,
    features: ['Authentic Ayurveda', 'Panchakarma therapy', 'Herbal treatments', 'Yoga pavilion', 'Waterfront location', 'Ayurvedic doctors']
  },

  // TAJ BENGAL - KOLKATA
  {
    id: 'taj-kolkata-1',
    name: 'Premier Room - Taj Bengal Kolkata',
    brand: 'Taj Bengal Kolkata',
    category: 'accommodation',
    price: 24000,
    sizes: ['King Bed', 'Twin Beds'],
    colors: ['Garden View', 'Pool View'],
    description: 'Contemporary luxury with Bengali elegance. Spacious rooms overlooking lush gardens.',
    imageUrl: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400&h=400&fit=crop',
    rating: 4.6,
    inStock: true,
    features: ['Garden/pool views', 'Spacious layout', 'Marble bathroom', 'Writing desk', 'Tea lounge access', 'WiFi']
  },
  {
    id: 'taj-kolkata-2',
    name: 'Luxury Suite - Taj Bengal Kolkata',
    brand: 'Taj Bengal Kolkata',
    category: 'accommodation',
    price: 95000,
    sizes: ['Suite'],
    colors: ['Executive Luxury'],
    description: 'Elegant suite with colonial touches and modern amenities. Separate living and dining areas.',
    imageUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=400&fit=crop',
    rating: 4.7,
    inStock: true,
    features: ['Living room', 'Dining area', 'Study', 'Walk-in closet', 'Club lounge access', 'Butler service']
  },
  {
    id: 'taj-kolkata-3',
    name: 'Sonargaon - Bengali Cuisine Kolkata',
    brand: 'Taj Bengal Kolkata',
    category: 'dining',
    price: 5500,
    sizes: ['2 guests', '4 guests', '6 guests'],
    colors: ['Traditional Bengali', 'Modern Bengali', 'Thali'],
    description: 'Authentic Bengali cuisine celebrating Kolkata\'s culinary heritage. From street food to royal recipes.',
    imageUrl: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=400&fit=crop',
    rating: 4.8,
    inStock: true,
    features: ['Authentic Bengali', 'Fish specialties', 'Mishti doi', 'Traditional ambiance', 'Family recipes', 'Regional sweets']
  },
  {
    id: 'taj-kolkata-4',
    name: 'Chinoiserie - Pan-Asian Kolkata',
    brand: 'Taj Bengal Kolkata',
    category: 'dining',
    price: 7500,
    sizes: ['2 guests', '4 guests', 'Dim Sum'],
    colors: ['Chinese', 'Thai', 'Japanese'],
    description: 'Elegant Pan-Asian dining with a focus on Cantonese and Thai cuisine. Sophisticated ambiance.',
    imageUrl: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=400&h=400&fit=crop',
    rating: 4.6,
    inStock: true,
    features: ['Dim sum', 'Wok dishes', 'Sushi bar', 'Thai curries', 'Asian cocktails', 'Garden views']
  },
  {
    id: 'taj-kolkata-5',
    name: 'The Spa - Taj Bengal Kolkata',
    brand: 'Taj Bengal Kolkata',
    category: 'spa',
    price: 8000,
    sizes: ['60 min', '90 min', '120 min'],
    colors: ['Signature Massage', 'Aromatherapy', 'Reflexology'],
    description: 'Tranquil spa sanctuary offering rejuvenating treatments. Blend of Eastern and Western therapies.',
    imageUrl: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=400&h=400&fit=crop',
    rating: 4.6,
    inStock: true,
    features: ['Signature treatments', 'Couple suites', 'Steam & sauna', 'Relaxation lounge', 'Beauty salon', 'Fitness center']
  },

  // TAJ WEST END - BANGALORE
  {
    id: 'taj-bangalore-1',
    name: 'Garden View Room - Taj West End Bangalore',
    brand: 'Taj West End Bangalore',
    category: 'accommodation',
    price: 26000,
    originalPrice: 30000,
    sizes: ['King Bed', 'Twin Beds'],
    colors: ['Garden View', 'Heritage'],
    description: 'Colonial bungalow-style rooms amidst 20 acres of landscaped gardens. Bangalore\'s garden city heritage.',
    imageUrl: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=400&h=400&fit=crop',
    rating: 4.8,
    inStock: true,
    features: ['Garden views', 'Colonial architecture', 'Private sit-out', 'Rain shower', 'Heritage décor', 'Garden access']
  },
  {
    id: 'taj-bangalore-2',
    name: 'Presidential Villa - Taj West End Bangalore',
    brand: 'Taj West End Bangalore',
    category: 'accommodation',
    price: 180000,
    sizes: ['Villa'],
    colors: ['Ultra Luxury'],
    description: 'Private villa with personal pool amidst lush gardens. Ultimate privacy and luxury in the city center.',
    imageUrl: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400&h=400&fit=crop',
    rating: 5.0,
    inStock: true,
    features: ['Private pool', 'Personal garden', 'Butler service', 'Living & dining rooms', 'Kitchen', 'Multiple bedrooms']
  },
  {
    id: 'taj-bangalore-3',
    name: 'Blue Ginger - Vietnamese Bangalore',
    brand: 'Taj West End Bangalore',
    category: 'dining',
    price: 7000,
    sizes: ['2 guests', '4 guests', 'Sharing Menu'],
    colors: ['Vietnamese', 'Asian Fusion', 'Garden Dining'],
    description: 'Authentic Vietnamese cuisine in a garden setting. Fresh ingredients and traditional recipes.',
    imageUrl: 'https://images.unsplash.com/photo-1559339352-11d035aa65aa?w=400&h=400&fit=crop',
    rating: 4.7,
    inStock: true,
    features: ['Vietnamese cuisine', 'Garden seating', 'Pho specialties', 'Fresh spring rolls', 'Asian cocktails', 'Outdoor ambiance']
  },
  {
    id: 'taj-bangalore-4',
    name: 'Mynt - Contemporary European Bangalore',
    brand: 'Taj West End Bangalore',
    category: 'dining',
    price: 9000,
    sizes: ['2 guests', '4 guests', 'Chef\'s Menu'],
    colors: ['Modern European', 'Mediterranean', 'Fusion'],
    description: 'Contemporary European cuisine with Mediterranean influences. Chic indoor and outdoor seating.',
    imageUrl: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400&h=400&fit=crop',
    rating: 4.6,
    inStock: true,
    features: ['European fusion', 'Poolside dining', 'Cocktail bar', 'Wood-fired oven', 'Sunday brunch', 'Live music']
  },
  {
    id: 'taj-bangalore-5',
    name: 'Jiva Grande Spa - Taj West End Bangalore',
    brand: 'Taj West End Bangalore',
    category: 'spa',
    price: 9500,
    sizes: ['60 min', '90 min', '120 min'],
    colors: ['Royal Wellness', 'Ayurveda', 'Signature'],
    description: 'Sprawling spa sanctuary set in tropical gardens. Holistic treatments combining ancient and modern therapies.',
    imageUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400&h=400&fit=crop',
    rating: 4.9,
    inStock: true,
    features: ['Garden spa pavilions', 'Ayurvedic treatments', 'Vitality pool', 'Yoga shala', 'Meditation garden', 'Wellness programs']
  },

  // ADDITIONAL EXPERIENCES & SERVICES
  {
    id: 'experience-1',
    name: 'Mumbai Heritage Walk - Gateway to Taj',
    brand: 'Taj Experiences Mumbai',
    category: 'experiences',
    price: 5000,
    sizes: ['2 hours', '4 hours'],
    colors: ['Cultural', 'Historical', 'Photography'],
    description: 'Guided walk through Mumbai\'s colonial heritage, including Gateway of India, Colaba, and Fort area.',
    imageUrl: 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=400&h=400&fit=crop',
    rating: 4.7,
    inStock: true,
    features: ['Expert guide', 'Heritage sites', 'Photography opportunities', 'Refreshments', 'Small group', 'Historical insights']
  },
  {
    id: 'experience-2',
    name: 'Old Delhi Food Walk - Chandni Chowk',
    brand: 'Taj Experiences Delhi',
    category: 'experiences',
    price: 4500,
    sizes: ['3 hours', 'Evening Tour'],
    colors: ['Culinary', 'Cultural', 'Street Food'],
    description: 'Explore Old Delhi\'s legendary street food scene with an expert food historian.',
    imageUrl: 'https://images.unsplash.com/photo-1601068256279-51f1999b4a1e?w=400&h=400&fit=crop',
    rating: 4.8,
    inStock: true,
    features: ['Food tastings', 'Historic sites', 'Local guide', '10+ food stops', 'Beverage included', 'Cultural insights']
  },
  {
    id: 'experience-3',
    name: 'Backwater Sunset Cruise - Kochi',
    brand: 'Taj Experiences Kochi',
    category: 'experiences',
    price: 8000,
    sizes: ['2 hours', 'Private Charter'],
    colors: ['Romantic', 'Sunset', 'Houseboat'],
    description: 'Private houseboat cruise through Kochi\'s scenic backwaters at sunset with refreshments.',
    imageUrl: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=400&fit=crop',
    rating: 4.9,
    inStock: true,
    features: ['Private boat', 'Sunset views', 'Refreshments', 'Local snacks', 'Photo opportunities', 'Peaceful ambiance']
  },
  {
    id: 'wellness-1',
    name: '7-Day Ayurveda Wellness Retreat - Multi-City',
    brand: 'Taj Wellness Programs',
    category: 'wellness',
    price: 150000,
    sizes: ['7 Days', '14 Days'],
    colors: ['Detox', 'Rejuvenation', 'Weight Management'],
    description: 'Comprehensive Ayurvedic wellness program with personalized treatments, yoga, meditation, and consultations.',
    imageUrl: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=400&h=400&fit=crop',
    rating: 4.9,
    inStock: true,
    features: ['Doctor consultations', 'Daily treatments', 'Yoga & meditation', 'Ayurvedic meals', 'Accommodation', 'Wellness coaching']
  },
  {
    id: 'business-1',
    name: 'Business Conference Package - All Cities',
    brand: 'Taj Business Services',
    category: 'business',
    price: 50000,
    sizes: ['Half Day', 'Full Day', '2 Days'],
    colors: ['Boardroom', 'Conference Hall', 'Ballroom'],
    description: 'Comprehensive business meeting package with AV equipment, catering, and support staff.',
    imageUrl: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&h=400&fit=crop',
    rating: 4.7,
    inStock: true,
    features: ['Meeting spaces', 'AV equipment', 'High-speed internet', 'Catering service', 'Business center', 'Dedicated coordinator']
  },
  {
    id: 'celebration-1',
    name: 'Luxury Wedding Package - Taj Properties',
    brand: 'Taj Celebrations',
    category: 'events',
    price: 500000,
    sizes: ['50 guests', '100 guests', '200 guests'],
    colors: ['Traditional', 'Modern', 'Destination'],
    description: 'Bespoke wedding planning and execution at any Taj property. Complete wedding management.',
    imageUrl: 'https://images.unsplash.com/photo-1519167758481-83f29da8c2b0?w=400&h=400&fit=crop',
    rating: 5.0,
    inStock: true,
    features: ['Venue decoration', 'Catering', 'Wedding planner', 'Photography', 'Entertainment', 'Guest accommodation']
  },
  {
    id: 'transport-1',
    name: 'Luxury Airport Transfer - All Cities',
    brand: 'Taj Chauffeur Services',
    category: 'transportation',
    price: 4500,
    sizes: ['Sedan', 'SUV', 'Luxury Sedan'],
    colors: ['Standard', 'Premium', 'Ultra Luxury'],
    description: 'Professional chauffeur-driven airport transfers in luxury vehicles. Available at all Taj properties.',
    imageUrl: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=400&fit=crop',
    rating: 4.8,
    inStock: true,
    features: ['Professional chauffeur', 'Luxury vehicles', 'Meet & greet', 'Flight tracking', 'Refreshments', 'WiFi']
  }
];

// Helper functions for querying services
export const getProductsByCategory = (category: string): Product[] => {
  return products.filter(p => p.category.toLowerCase() === category.toLowerCase());
};

export const getProductsByBrand = (brand: string): Product[] => {
  return products.filter(p => p.brand.toLowerCase() === brand.toLowerCase());
};

export const getProductsByPriceRange = (min: number, max: number): Product[] => {
  return products.filter(p => p.price >= min && p.price <= max);
};

export const getProductsOnSale = (): Product[] => {
  return products.filter(p => p.originalPrice && p.originalPrice > p.price);
};

export const getProductById = (id: string): Product | undefined => {
  return products.find(p => p.id === id);
};

export const searchProducts = (query: string): Product[] => {
  const lowerQuery = query.toLowerCase();
  return products.filter(p =>
    p.name.toLowerCase().includes(lowerQuery) ||
    p.brand.toLowerCase().includes(lowerQuery) ||
    p.category.toLowerCase().includes(lowerQuery) ||
    p.description.toLowerCase().includes(lowerQuery) ||
    p.features.some(f => f.toLowerCase().includes(lowerQuery))
  );
};

export const getAvailableColors = (): string[] => {
  const colors = new Set<string>();
  products.forEach(p => p.colors.forEach(c => colors.add(c)));
  return Array.from(colors);
};

export const getAvailableBrands = (): string[] => {
  const brands = new Set(products.map(p => p.brand));
  return Array.from(brands);
};

export const getAvailableCategories = (): string[] => {
  const categories = new Set(products.map(p => p.category));
  return Array.from(categories);
};
