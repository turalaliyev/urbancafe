// Content for the Urban Café website, in English, Azerbaijani and Russian.
// Facts (names, phones, hours, features, dish names) come from the public
// Instagram bio (@urbancafebaku), Laptop Friendly Cafe and Wanderlog listings.
// Prices, Zorge Park's street address, menu descriptions, translations and
// gallery captions are PLACEHOLDERS to confirm with the client. This file is
// the seam that Supabase will replace later.
//
// Localised fields are { en, az, ru } objects; read them with L() from
// useI18n(). Plain strings (brand names, phone numbers) are used as they are.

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
  hoursNote: {
    en: 'Open every day',
    az: 'Hər gün açıqdır',
    ru: 'Открыто каждый день',
  },
  rating: 4.7,
  reviewCount: 580,
  followers: '14.4K',
  tagline: {
    en: 'Coffee, brunch and good company in the heart of Baku.',
    az: 'Bakının mərkəzində kofe, brunch və xoş söhbət.',
    ru: 'Кофе, бранч и хорошая компания в самом сердце Баку.',
  },
  story: {
    en: 'Urban Café is a cozy, clean space in Baku with two locations — White City and Zorge Park. Guests come for the coffee and the homemade-style kitchen: breakfast all day, business lunches, desserts that disappear fast, and a place to work with a laptop. Dogs are welcome, and the staff know most of the regulars by name.',
    az: 'Urban Café Bakıda yerləşən rahat və təmiz məkandır, iki filialı var — White City və Zorge Park. Qonaqlar qəhvəyə və ev yeməkləri tipli mətbəxə gəlirlər: bütün gün səhər yeməyi, biznes naharları, tez tükənən desertlər və noutbuklə işləmək üçün yer. Heyvanlar da xoş qarşılanır, əməkdaşlarımız daimi qonaqların əksəriyyətini adı ilə tanıyır.',
    ru: 'Urban Café — уютное и чистое место в Баку с двумя филиалами: White City и Zorge Park. Сюда приходят за кофе и домашней кухней: завтрак весь день, бизнес-ланчи, десерты, которые быстро заканчиваются, и место, где можно работать с ноутбуком. Здесь рады собакам, а персонал знает большинство постоянных гостей по имени.',
  },
};

export const locations = [
  {
    id: 'white-city',
    name: 'White City',
    address: {
      en: '2-ci yaşıl ada, Bakı, Azerbaijan',
      az: '2-ci yaşıl ada, Bakı, Azərbaycan',
      ru: '2-й Зелёный остров, Баку, Азербайджан',
    },
    phone: '+994 99 270 77 00',
    displayPhone: '099 270 77 00',
    hours: {
      en: 'Daily 09:00 – 00:00',
      az: 'Hər gün 09:00 – 00:00',
      ru: 'Ежедневно 09:00 – 00:00',
    },
    features: {
      en: ['Free Wi-Fi', 'Laptop friendly', 'Pet friendly', 'Dine-in & takeaway'],
      az: ['Pulsuz Wi-Fi', 'Noutbuk üçün əlverişli', 'Heyvanlar üçün uyğun', 'Yerində və götürmək'],
      ru: ['Бесплатный Wi-Fi', 'Удобно с ноутбуком', 'Можно с питомцами', 'В зале и с собой'],
    },
    mapQuery: 'Urban Café 2-ci yaşıl ada Baku',
    mapsUrl: 'https://maps.app.goo.gl/DhFsGv6TGEYkWQ9q7',
    image: IMG.kitchen,
    note: {
      en: 'Short walk from the White City promenade.',
      az: 'White City gəzinti zonasına piyada bir neçə dəqiqə.',
      ru: 'Несколько минут пешком от набережной White City.',
    },
  },
  {
    id: 'zorge-park',
    name: 'Zorge Park',
    address: {
      en: 'Zorge Park, Bakı, Azerbaijan (street address to be confirmed)',
      az: 'Zorge Park, Bakı, Azərbaycan (küçə ünvanı təsdiqlənməlidir)',
      ru: 'Zorge Park, Баку, Азербайджан (адрес уточняется)',
    },
    phone: '+994 55 230 77 00',
    displayPhone: '055 230 77 00',
    hours: {
      en: 'Daily 09:00 – 00:00',
      az: 'Hər gün 09:00 – 00:00',
      ru: 'Ежедневно 09:00 – 00:00',
    },
    features: {
      en: ['Free Wi-Fi', 'Dine-in', 'Breakfast & lunch'],
      az: ['Pulsuz Wi-Fi', 'Yerində', 'Səhər yeməyi və nahar'],
      ru: ['Бесплатный Wi-Fi', 'В зале', 'Завтрак и обед'],
    },
    mapQuery: 'Urban Café Zorge Park Baku',
    mapsUrl: '',
    image: IMG.oriental,
    note: {
      en: 'Our second branch — same menu, same hours.',
      az: 'İkinci filialımız — eyni menyu, eyni iş saatları.',
      ru: 'Наш второй филиал — то же меню и те же часы работы.',
    },
  },
];

export const menuCategories = [
  { id: 'coffee', label: { en: 'Coffee', az: 'Kofe', ru: 'Кофе' } },
  { id: 'breakfast', label: { en: 'Breakfast', az: 'Səhər yeməyi', ru: 'Завтрак' } },
  { id: 'lunch', label: { en: 'Lunch', az: 'Nahar', ru: 'Обед' } },
  { id: 'desserts', label: { en: 'Desserts', az: 'Desertlər', ru: 'Десерты' } },
  { id: 'drinks', label: { en: 'Drinks', az: 'İçkilər', ru: 'Напитки' } },
];

const TAG = {
  classic: { en: 'Classic', az: 'Klassik', ru: 'Классика' },
  best: { en: 'Bestseller', az: 'Ən çox satılan', ru: 'Хит продаж' },
  signature: { en: 'Signature', az: 'Fırma', ru: 'Фирменный' },
  guest: { en: 'Guest favourite', az: 'Qonaqların sevimlisi', ru: 'Любимое гостями' },
  business: { en: 'Business lunch', az: 'Biznes nahar', ru: 'Бизнес-ланч' },
};

// Dish and drink names are from listings and Instagram captions/alt text.
// Descriptions, translations and prices are placeholders (AZN).
export const menuItems = [
  { id: 'espresso', category: 'coffee', name: { en: 'Espresso', az: 'Espresso', ru: 'Эспрессо' }, description: { en: 'Double shot, rich crema.', az: 'İki dozalı, zəngin krema.', ru: 'Двойной шот, плотная крема.' }, price: 2.5, tag: TAG.classic },
  { id: 'cappuccino', category: 'coffee', name: { en: 'Cappuccino', az: 'Kapuçino', ru: 'Капучино' }, description: { en: 'Silky steamed milk, deep espresso base.', az: 'Yumşaq buxarlanmış süd, güclü espresso əsası.', ru: 'Шелковистое взбитое молоко, насыщенная основа эспрессо.' }, price: 3.5, tag: TAG.best },
  { id: 'lavender-raf', category: 'coffee', name: { en: 'Lavender Raf', az: 'Lavanda Raf', ru: 'Раф с лавандой' }, description: { en: 'Velvety raf coffee with lavender syrup.', az: 'Lavanda siropu ilə yumşaq raf qəhvəsi.', ru: 'Нежный раф с лавандовым сиропом.' }, price: 4.5, tag: TAG.signature },
  { id: 'bounty-raf', category: 'coffee', name: { en: 'Bounty Raf', az: 'Bounty Raf', ru: 'Раф Bounty' }, description: { en: 'Raf with coconut and chocolate notes.', az: 'Kokos və şokolad notları ilə raf.', ru: 'Раф с кокосом и шоколадом.' }, price: 4.5, tag: TAG.guest },
  { id: 'matcha', category: 'coffee', name: { en: 'Matcha Latte', az: 'Matça latte', ru: 'Матча латте' }, description: { en: 'Ceremonial-style matcha with oat or milk.', az: 'Ənənəvi matça, yulaf və ya süd ilə.', ru: 'Матча в церемониальном стиле с овсяным или обычным молоком.' }, price: 4.5 },
  { id: 'hot-chocolate', category: 'coffee', name: { en: 'Hot Chocolate', az: 'İsti şokolad', ru: 'Горячий шоколад' }, description: { en: 'Rich and thick — a guest favourite.', az: 'Zəngin və qalın — qonaqların sevimlisi.', ru: 'Густой и насыщенный — любимый напиток гостей.' }, price: 4 },

  { id: 'syrniki', category: 'breakfast', name: { en: 'Syrniki', az: 'Sırniki', ru: 'Сырники' }, description: { en: 'Cottage cheese pancakes with berry sauce and sour cream.', az: 'Giləmeyvə souslu, qaymaqlı kottec pendirli bliny.', ru: 'Творожные сырники с ягодным соусом и сметаной.' }, price: 8.5, tag: TAG.best },
  { id: 'egg-benedict', category: 'breakfast', name: { en: 'Egg Benedict', az: 'Eqq Benedikt', ru: 'Яйца Бенедикт' }, description: { en: 'Poached eggs, hollandaise, toasted English muffin.', az: 'Bişmiş yumurta, hollandez sousu, qovrulmuş ingilis çörəyi.', ru: 'Яйца пашот, соус голландез, тост из английской булочки.' }, price: 9 },
  { id: 'salmon-breakfast', category: 'breakfast', name: { en: 'Salmon Breakfast', az: 'Qırmızı balıqlı səhər yeməyi', ru: 'Завтрак с лососем' }, description: { en: 'Smoked salmon, poached egg, crumpet.', az: 'Tüstülənmiş qırmızı balıq, bişmiş yumurta, krampet.', ru: 'Копчёный лосось, яйцо пашот, крампет.' }, price: 12 },
  { id: 'french-toast', category: 'breakfast', name: { en: 'French Toast', az: 'Fransız tostu', ru: 'Французский тост' }, description: { en: 'Brioche, caramelised fruit, maple.', az: 'Brioş, karamelləşmiş meyvə, akçaağac siropu.', ru: 'Бриошь, карамелизированные фрукты, кленовый сироп.' }, price: 8 },

  { id: 'burrata-salad', category: 'lunch', name: { en: 'Burrata Salad', az: 'Burrata salatı', ru: 'Салат буррата' }, description: { en: 'Burrata, tomatoes, basil, olive oil.', az: 'Burrata, pomidor, reyhan, zeytun yağı.', ru: 'Буррата, томаты, базилик, оливковое масло.' }, price: 11 },
  { id: 'meat-bowl', category: 'lunch', name: { en: 'Meat Bowl', az: 'Ətli boul', ru: 'Боул с мясом' }, description: { en: 'Warm grain bowl with grilled meat and vegetables. Guest favourite for lunch.', az: 'Qril ət və tərəvəzlə isti taxıl boulu. Nahar üçün qonaqların sevimlisi.', ru: 'Тёплый боул с зерновыми, жареным мясом и овощами. Любимый обед гостей.' }, price: 13, tag: TAG.business },
  { id: 'pasta-tomato', category: 'lunch', name: { en: 'Pasta Pomodoro', az: 'Pomodoro makaron', ru: 'Паста помодоро' }, description: { en: 'Tomato sauce, parmesan, fresh basil.', az: 'Pomidor sousu, parmezan, təzə reyhan.', ru: 'Томатный соус, пармезан, свежий базилик.' }, price: 10 },
  { id: 'burger-fries', category: 'lunch', name: { en: 'Burger & Fries', az: 'Burger və kartof fri', ru: 'Бургер с картофелем фри' }, description: { en: 'Beef burger, cheddar, house sauce, fries.', az: 'Mal əti burger, çedar, evin sousu, kartof fri.', ru: 'Бургер с говядиной, чеддером, фирменным соусом и картофелем фри.' }, price: 12.5 },

  { id: 'cheesecake', category: 'desserts', name: { en: 'Cheesecake', az: 'Çizkeyk', ru: 'Чизкейк' }, description: { en: 'Baked, creamy, with seasonal topping.', az: 'Bişmiş, kremli, mövsümi üst örtüklə.', ru: 'Запечённый, кремовый, с сезонной начинкой.' }, price: 6.5, tag: TAG.best },
  { id: 'tiramisu', category: 'desserts', name: { en: 'Tiramisu', az: 'Tiramisu', ru: 'Тирамису' }, description: { en: 'Espresso-soaked ladyfingers, mascarpone cream.', az: 'Espresso ilə isladılmış biskvit, mascarpone krem.', ru: 'Бисквиты савоярди, пропитанные эспрессо, крем маскарпоне.' }, price: 6.5 },
  { id: 'chiffon-cake', category: 'desserts', name: { en: 'Chiffon Cake', az: 'Şifon tort', ru: 'Шифоновый торт' }, description: { en: 'Light sponge with fresh cream.', az: 'Təzə kremli yüngül biskvit.', ru: 'Лёгкий бисквит со свежими сливками.' }, price: 5.5 },

  { id: 'fresh-juice', category: 'drinks', name: { en: 'Fresh Juice', az: 'Təzə şirə', ru: 'Свежевыжатый сок' }, description: { en: 'Freshly pressed seasonal fruit.', az: 'Mövsümi meyvələrdən təzə sıxılmış şirə.', ru: 'Свежевыжатый сок из сезонных фруктов.' }, price: 5 },
  { id: 'cocktail', category: 'drinks', name: { en: 'Signature Cocktail', az: 'Fırma kokteyli', ru: 'Фирменный коктейль' }, description: { en: 'Seasonal cocktail from the bar. Ask your server.', az: 'Barın mövsümi kokteyli. Ofisiantdan soruşun.', ru: 'Сезонный коктейль от бара. Спросите у официанта.' }, price: 10 },
];

// Menu photo path: an explicit `image` wins, otherwise public/images/menu/<id>.jpg.
// Drop the client's photos into that folder using the item id as the file name.
export const menuImage = (item) => item.image || `/images/menu/${item.id}.jpg`;

export const highlights = [
  {
    title: { en: 'Breakfast', az: 'Səhər yeməyi', ru: 'Завтрак' },
    text: { en: 'Served all day — the perfect start, or a slow second coffee.', az: 'Bütün gün verilir — günün mükəmməl başlanğıcı və ya yavaş ikinci qəhvə.', ru: 'Подаётся весь день — идеальное начало или неспешная вторая чашка кофе.' },
  },
  {
    title: { en: 'Business lunch', az: 'Biznes nahar', ru: 'Бизнес-ланч' },
    text: { en: 'Quick, filling and made for a working lunch.', az: 'Sürətli, doyurucu və iş naharı üçün hazırlanıb.', ru: 'Быстро, сытно и идеально для рабочего обеда.' },
  },
  {
    title: { en: 'Laptop friendly', az: 'Noutbuk üçün əlverişli', ru: 'Удобно с ноутбуком' },
    text: { en: 'Free Wi-Fi and a designated place to plug in.', az: 'Pulsuz Wi-Fi və enerji rozetkası üçün ayrılmış yer.', ru: 'Бесплатный Wi-Fi и специальное место, чтобы подключить ноутбук.' },
  },
  {
    title: { en: 'Pet friendly', az: 'Heyvanlar üçün uyğun', ru: 'Можно с питомцами' },
    text: { en: 'Dogs are welcome, inside and out.', az: 'İçəridə və çöldə itlər xoş qarşılanır.', ru: 'Собаки желанные гости — и внутри, и снаружи.' },
  },
];

export const gallery = [
  { id: 'g1', src: IMG.hero, caption: { en: 'Lunch service', az: 'Nahar xidməti', ru: 'Обеденное время' }, size: 'tall' },
  { id: 'g2', src: IMG.terrace, caption: { en: 'The terrace', az: 'Terras', ru: 'Терраса' }, size: 'wide' },
  { id: 'g3', src: IMG.lunch, caption: { en: 'Business lunch', az: 'Biznes nahar', ru: 'Бизнес-ланч' }, size: 'normal' },
  { id: 'g4', src: IMG.kitchen, caption: { en: 'From our kitchen', az: 'Mətbəximizdən', ru: 'Из нашей кухни' }, size: 'normal' },
  { id: 'g5', src: IMG.oriental, caption: { en: 'Inside', az: 'Daxildən', ru: 'Внутри' }, size: 'tall' },
];

export const stats = [
  { value: brand.followers, label: { en: 'Instagram followers', az: 'Instagram izləyici', ru: 'Подписчиков в Instagram' } },
  { value: brand.rating.toString(), label: { en: 'Average rating', az: 'Orta reytinq', ru: 'Средняя оценка' } },
  { value: `${brand.reviewCount}+`, label: { en: 'Guest reviews', az: 'Qonaq rəyi', ru: 'Отзывов гостей' } },
  { value: '2', label: { en: 'Locations in Baku', az: 'Bakıda filial', ru: 'Локации в Баку' } },
];

// Menu item ids shown in the scrolling strip on the home page.
export const marqueeIds = ['espresso', 'egg-benedict', 'burrata-salad', 'cheesecake', 'meat-bowl', 'tiramisu', 'lavender-raf', 'syrniki'];
