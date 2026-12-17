// Dummy content for the Urban Café website.
// Facts (names, phones, hours, features, dish names) come from the public
// Instagram bio (@urbancafebaku), Laptop Friendly Cafe and Wanderlog listings.
// Prices, Zorge Park's street address, menu descriptions and image captions
// are PLACEHOLDERS — replace them when the client confirms. This file is the
// seam that Supabase will replace later.

// Image sources: remote URLs taken from public listings of Urban Café.
// Swap for local files in /public/images once the client supplies originals.
export const IMG = {
  hero: 'https://media-cdn.tripadvisor.com/media/photo-s/25/35/fd/c2/steak.jpg',
  terrace: 'https://media-cdn.tripadvisor.com/media/photo-s/25/87/5a/85/terrace.jpg',
  lunch: 'https://media-cdn.tripadvisor.com/media/photo-s/2b/5c/d8/26/lunch.jpg',
  kitchen: 'https://media-cdn.tripadvisor.com/media/photo-s/10/64/16/ad/fireworks-urban-kitchen.jpg',
  oriental: 'https://media-cdn.tripadvisor.com/media/photo-s/06/fc/21/d9/fireworks-oriental-kitchen.jpg',
};

export const brand = {
  name: 'Urban Café',
  city: 'Baku',
  handle: '@urbancafebaku',
  instagram: 'https://www.instagram.com/urbancafebaku/',
  website: 'http://www.urbancafe.az/',
  hours: '09:00 – 00:00',
  hoursNote: 'Open every day',
  rating: 4.7,
  reviewCount: 580,
  followers: '14.4K',
  tagline: 'Coffee, brunch and good company in the heart of Baku.',
  story:
    'Urban Café is a cozy, clean space in Baku with two locations — White City and Zorge Park. ' +
    'Guests come for the coffee and the homemade-style kitchen: breakfast all day, business lunches, ' +
    'desserts that disappear fast, and a place to work with a laptop. Dogs are welcome, and the staff ' +
    'know most of the regulars by name.',
};

export const locations = [
  {
    id: 'white-city',
    name: 'White City',
    address: '2-ci yaşıl ada, Bakı, Azerbaijan',
    phone: '+994 99 270 77 00',
    displayPhone: '099 270 77 00',
    hours: 'Daily 09:00 – 00:00',
    features: ['Free Wi-Fi', 'Laptop friendly', 'Pet friendly', 'Dine-in & takeaway'],
    mapQuery: 'Urban Café 2-ci yaşıl ada Baku',
    mapsUrl: 'https://maps.app.goo.gl/DhFsGv6TGEYkWQ9q7',
    image: IMG.kitchen,
    note: 'Short walk from the White City promenade.',
  },
  {
    id: 'zorge-park',
    name: 'Zorge Park',
    address: 'Zorge Park, Bakı, Azerbaijan (street address to be confirmed)',
    phone: '+994 55 230 77 00',
    displayPhone: '055 230 77 00',
    hours: 'Daily 09:00 – 00:00',
    features: ['Free Wi-Fi', 'Dine-in', 'Breakfast & lunch'],
    mapQuery: 'Urban Café Zorge Park Baku',
    mapsUrl: '',
    image: IMG.oriental,
    note: 'Our second branch — same menu, same hours.',
  },
];

export const menuCategories = [
  { id: 'coffee', label: 'Coffee' },
  { id: 'breakfast', label: 'Breakfast' },
  { id: 'lunch', label: 'Lunch' },
  { id: 'desserts', label: 'Desserts' },
  { id: 'drinks', label: 'Drinks' },
];

// Menu photo path: an explicit `image` wins, otherwise public/images/menu/<id>.jpg.
// Drop the client's photos into that folder using the item id as the file name.
export const menuImage = (item) => item.image || `/images/menu/${item.id}.jpg`;

// Dish and drink names are from listings and Instagram captions/alt text.
// Descriptions and prices are placeholders (AZN).
export const menuItems = [
  { id: 'espresso', category: 'coffee', name: 'Espresso', description: 'Double shot, rich crema.', price: 2.5, tag: 'Classic' },
  { id: 'cappuccino', category: 'coffee', name: 'Cappuccino', description: 'Silky steamed milk, deep espresso base.', price: 3.5, tag: 'Bestseller' },
  { id: 'lavender-raf', category: 'coffee', name: 'Lavender Raf', description: 'Velvety raf coffee with lavender syrup.', price: 4.5, tag: 'Signature' },
  { id: 'bounty-raf', category: 'coffee', name: 'Bounty Raf', description: 'Raf with coconut and chocolate notes.', price: 4.5, tag: 'Guest favourite' },
  { id: 'matcha', category: 'coffee', name: 'Matcha Latte', description: 'Ceremonial-style matcha with oat or milk.', price: 4.5 },
  { id: 'hot-chocolate', category: 'coffee', name: 'Hot Chocolate', description: 'Rich and thick — a guest favourite.', price: 4 },

  { id: 'syrniki', category: 'breakfast', name: 'Syrniki', description: 'Cottage cheese pancakes with berry sauce and sour cream.', price: 8.5, tag: 'Bestseller' },
  { id: 'egg-benedict', category: 'breakfast', name: 'Egg Benedict', description: 'Poached eggs, hollandaise, toasted English muffin.', price: 9 },
  { id: 'salmon-breakfast', category: 'breakfast', name: 'Salmon Breakfast', description: 'Smoked salmon, poached egg, crumpet.', price: 12 },
  { id: 'french-toast', category: 'breakfast', name: 'French Toast', description: 'Brioche, caramelised fruit, maple.', price: 8 },

  { id: 'burrata-salad', category: 'lunch', name: 'Burrata Salad', description: 'Burrata, tomatoes, basil, olive oil.', price: 11 },
  { id: 'meat-bowl', category: 'lunch', name: 'Meat Bowl', description: 'Warm grain bowl with grilled meat and vegetables. Guest favourite for lunch.', price: 13, tag: 'Business lunch' },
  { id: 'pasta-tomato', category: 'lunch', name: 'Pasta Pomodoro', description: 'Tomato sauce, parmesan, fresh basil.', price: 10 },
  { id: 'burger-fries', category: 'lunch', name: 'Burger & Fries', description: 'Beef burger, cheddar, house sauce, fries.', price: 12.5 },

  { id: 'cheesecake', category: 'desserts', name: 'Cheesecake', description: 'Baked, creamy, with seasonal topping.', price: 6.5, tag: 'Bestseller' },
  { id: 'tiramisu', category: 'desserts', name: 'Tiramisu', description: 'Espresso-soaked ladyfingers, mascarpone cream.', price: 6.5 },
  { id: 'chiffon-cake', category: 'desserts', name: 'Chiffon Cake', description: 'Light sponge with fresh cream.', price: 5.5 },

  { id: 'fresh-juice', category: 'drinks', name: 'Fresh Juice', description: 'Freshly pressed seasonal fruit.', price: 5 },
  { id: 'cocktail', category: 'drinks', name: 'Signature Cocktail', description: 'Seasonal cocktail from the bar. Ask your server.', price: 10 },
];

export const highlights = [
  { title: 'Breakfast', text: 'Served all day — the perfect start, or a slow second coffee.' },
  { title: 'Business lunch', text: 'Quick, filling and made for a working lunch.' },
  { title: 'Laptop friendly', text: 'Free Wi-Fi and a designated place to plug in.' },
  { title: 'Pet friendly', text: 'Dogs are welcome, inside and out.' },
];

export const gallery = [
  { id: 'g1', src: IMG.hero, alt: 'Urban Café dining', caption: 'Lunch service', size: 'tall' },
  { id: 'g2', src: IMG.terrace, alt: 'Urban Café terrace', caption: 'The terrace', size: 'wide' },
  { id: 'g3', src: IMG.lunch, alt: 'Lunch plate', caption: 'Business lunch', size: 'normal' },
  { id: 'g4', src: IMG.kitchen, alt: 'Urban Café kitchen', caption: 'From our kitchen', size: 'normal' },
  { id: 'g5', src: IMG.oriental, alt: 'Urban Café interior', caption: 'Inside', size: 'tall' },
];

export const stats = [
  { value: brand.followers, label: 'Instagram followers' },
  { value: brand.rating.toString(), label: 'Average rating' },
  { value: `${brand.reviewCount}+`, label: 'Guest reviews' },
  { value: '2', label: 'Locations in Baku' },
];

export const marqueeItems = ['Espresso', 'Lavender Raf', 'Syrniki', 'Egg Benedict', 'Burrata Salad', 'Cheesecake', 'Meat Bowl', 'Tiramisu'];
