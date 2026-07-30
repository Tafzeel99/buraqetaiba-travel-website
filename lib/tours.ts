// International-tour catalogue. Tour list, names, prices, locations and
// durations mirror the Buraq e Taiba / vendor catalogue; all written
// descriptions are original.

export type ItineraryDay = { day: number; title: string; desc: string };

export type Tour = {
  slug: string;
  name: string; // exact card title, e.g. "5 Days Turkey Tour"
  location: string; // pin label, e.g. "Istanbul"
  country: string; // used for WhatsApp messages & metadata
  tagline: string;
  nights: string;
  days: string;
  price?: string; // optional — omitted shows "Contact for price"
  tag?: string;
  tagType?: "popular" | "luxury";
  imageLabel: string;
  short: string; // 2-line card description
  bestTime: string;
  overview: string;
  cities: string[];
  highlights: string[];
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  gallery: string[];
};

const baseInclusions = ["Return flights", "Visa assistance", "Hotels with breakfast", "Airport & inter-city transfers", "Guided sightseeing"];
const baseExclusions = ["Lunch & dinner unless stated", "Optional excursions", "Personal expenses & tips", "Travel insurance"];

export const tours: Tour[] = [
  {
    slug: "turkey-5-days",
    name: "5 Days Turkey Tour",
    location: "Turkey",
    country: "Turkey",
    tagline: "Istanbul: history, culture, and natural beauty.",
    nights: "4 Nights",
    days: "5 Days",
    price: "PKR 140,000",
    tag: "Most Popular",
    tagType: "popular",
    imageLabel: "Istanbul · Türkiye",
    short: "A 5-day Turkey tour is one of the most popular short trips—usually covering Istanbul which gives you a mix of history, culture, and natural beauty.",
    bestTime: "April–June & September–November",
    overview: "A 5-day Turkey tour is one of the most popular short trips—usually covering Istanbul which gives you a mix of history, culture, and natural beauty.",
    cities: ["Istanbul"],
    highlights: [
      "Airport to Istanbul City-Center Hotel Private Transfer",
      "Istanbul Old-City Highlights Tour With Lunch & Tickets",
      "Full Day Two Continents Tour with Lunch (Bosphorus Cruise)",
      "Full Day Princes' Islands Tour With Lunch",
      "Istanbul City-Center Hotel to Airport Private Transfer"
    ],
    itinerary: [
      { day: 1, title: "IST/SAW Airport to Istanbul Hotel Transfer", desc: "Private transfer in Mercedes Vito/Sprinter or VW Caravelle/Crafter. Luggage assistance. Overnight in Istanbul." },
      { day: 2, title: "Istanbul Old-City Highlights Tour", desc: "Visit Hippodrome, German Fountain, Obelisk, Serpent Column, Blue Mosque, Hagia Sophia, Topkapi Palace, Grand Bazaar. Includes transfers, certified English guide, and lunch. Overnight in Istanbul." },
      { day: 3, title: "Full Day Two Continents Tour & Bosphorus Cruise", desc: "Explore Golden Horn, Pierre Loti Cable Car, Eyup Mosque, 1.5-Hour Bosphorus Cruise (exterior of Rumeli Fortress), Beylerbeyi Palace, Camlica Hill. Includes transfers, certified guide, and lunch. Overnight in Istanbul." },
      { day: 4, title: "Full Day Princes' Islands Tour", desc: "Ferry boat ride to the islands, lunch by the sea, and free time. Includes round-trip transfers and lunch. Overnight in Istanbul." },
      { day: 5, title: "Istanbul Hotel to Airport Transfer", desc: "Private vehicle transfer back to Istanbul Airport for your departure flight." }
    ],
    inclusions: [
      "04 Nights Hotel Accommodation at 3* ALPINN HOTEL or similar (Twin Sharing)",
      "All tours include entrance fees, guide, transport, and 3-course lunch on tour days (Group Basis)",
      "Round-trip private airport transfers in private Mercedes Vito/Sprinter or VW vehicles",
      "All taxes and service charges included"
    ],
    exclusions: [
      "Visa & International Air Tickets",
      "Personal expenses, tips, and drinks with meals",
      "Optional excursions not mentioned"
    ],
    gallery: ["Istanbul", "Blue Mosque", "Bosphorus", "Cappadocia"]
  },
  {
    slug: "uzbekistan",
    name: "Uzbekistan Tour",
    location: "Uzbekistan",
    country: "Uzbekistan",
    tagline: "Uzbekistan offers incredible Silk Road history and stunning Islamic architecture.",
    nights: "7 Nights",
    days: "8 Days",
    price: "PKR 287,500",
    imageLabel: "Samarkand · Uzbekistan",
    short: "Uzbekistan, a rapidly growing Central Asian destination, offers incredible Silk Road history, featuring stunning Islamic architecture in Samarkand, Bukhara, and Khiva.",
    bestTime: "April–June & September–November",
    overview: "Uzbekistan, a rapidly growing Central Asian destination, offers incredible Silk Road history, featuring stunning Islamic architecture in Samarkand, Bukhara, and Khiva. Known for its hospitality, safety, and affordability, the country boasts vibrant bazaars, delicious cuisine (like plov), desert adventures, and mountain landscapes.",
    cities: ["Tashkent", "Samarkand", "Bukhara"],
    highlights: [
      "Islamic history and turquoise domes",
      "Registan Square, Samarkand",
      "Shah-i-Zinda complex",
      "Bukhara Old City & Ark Fortress",
      "Afrosiyob high-speed train experience"
    ],
    itinerary: [
      { day: 1, title: "Arrival in Tashkent", desc: "Airport pickup and transfer to hotel. Rest of the day at leisure to relax or explore nearby streets." },
      { day: 2, title: "Tashkent City Tour", desc: "Visit Khast Imam complex (featuring the oldest Quran), Chorsu Bazaar, Kukeldash Madrasah, and Tashkent Metro." },
      { day: 3, title: "High-Speed Train to Samarkand", desc: "Board the Afrosiyob high-speed train to Samarkand. Afternoon tour of Gur-e-Amir (Mausoleum of Tamerlane)." },
      { day: 4, title: "Samarkand Wonders", desc: "Explore the legendary Registan Square, Bibi-Khanym Mosque, Ulugh Beg Observatory, and the breathtaking Shah-i-Zinda necropolis." },
      { day: 5, title: "Train to Bukhara", desc: "Travel to Bukhara. Check into hotel and enjoy an evening walk around Lyabi-Khauz, the central pond area." },
      { day: 6, title: "Bukhara Heritage Tour", desc: "Guided tour of Bukhara Old City: Poi Kalyan complex (Kalyan Minaret & Mosque), Ark Fortress, Chor Minor, and ancient trading domes." },
      { day: 7, title: "Return to Tashkent", desc: "Take the afternoon high-speed train back to Tashkent. Last-minute shopping at modern malls or bazaars." },
      { day: 8, title: "Departure", desc: "Complete check-out and transfer to Tashkent airport for your return flight." }
    ],
    inclusions: [
      "Group Visa processing support",
      "Comfortable hotel accommodations in Tashkent, Samarkand & Bukhara",
      "Inter-city high-speed train tickets",
      "Guided city tours showcasing history, nature & culture",
      "Round-trip private airport transfers",
      "Return International Direct Flight Ticket"
    ],
    exclusions: [
      "Lunch and dinner unless stated",
      "Optional activities and museum entrance fees not explicitly mentioned",
      "Personal expenses & tips",
      "Travel insurance"
    ],
    gallery: ["Registan Square", "Shah-i-Zinda", "Bukhara", "Tashkent"]
  },
  {
    slug: "sri-lanka-maldives",
    name: "Sri Lanka & Maldives Tour",
    location: "Maldives",
    country: "Sri Lanka & Maldives",
    tagline: "Sri Lanka provides cultural depth, while the Maldives offers ultimate coastal relaxation.",
    nights: "5 Nights",
    days: "6 Days",
    price: "PKR 363,500",
    tag: "Luxury Tour",
    tagType: "luxury",
    imageLabel: "Sri Lanka & Maldives",
    short: "Sri Lanka and Maldives both destinations are frequently combined because they offer complementary experiences: Sri Lanka provides cultural depth and adventure, while the Maldives offers ultimate coastal relaxation.",
    bestTime: "December–April",
    overview: "Sri Lanka and Maldives both destinations are frequently combined because they offer complementary experiences: Sri Lanka provides cultural depth and adventure, while the Maldives offers ultimate coastal relaxation.",
    cities: ["Colombo", "Malé"],
    highlights: [
      "Overwater villa stay in Maldives",
      "Speedboat transfer to resort island",
      "Pristine beaches and coral lagoon snorkeling",
      "Colombo city tour",
      "Gangaramaya Temple and Lotus Tower"
    ],
    itinerary: [
      { day: 1, title: "Arrival in Maldives", desc: "Arrive at Malé Airport; transfer to your resort island by speedboat. Relax and check in." },
      { day: 2, title: "Maldives Island Leisure", desc: "Enjoy beach time, tropical vibes, and pure island bliss in the turquoise lagoon." },
      { day: 3, title: "Maldives Beach & Water Sports", desc: "Free day in Maldives to swim, snorkel, or take an optional dolphin cruise." },
      { day: 4, title: "Fly to Colombo", desc: "Take a flight from Malé to Colombo. Meet your driver and transfer to hotel. Evening at leisure." },
      { day: 5, title: "Colombo City Tour", desc: "Explore Colombo's heritage, including local bazaars, Gangaramaya Temple, Lotus Tower, and seaside walk." },
      { day: 6, title: "Departure", desc: "Enjoy breakfast, complete check-out, and transfer to Colombo Airport for your return flight." }
    ],
    inclusions: [
      "Sri Lanka E-Visa processing support",
      "02 Nights hotel accommodation in Colombo (Sri Lanka)",
      "03 Nights hotel accommodation in Maldives (Resort)",
      "Daily buffet breakfast at all hotels",
      "All transfers & guided sightseeing tours as per program",
      "Round-trip speedboat transfers in Maldives",
      "Return international air tickets from Lahore (LHE) & Karachi (KHI)"
    ],
    exclusions: [
      "Entrance tickets to historical sites",
      "Lunch & dinner, personal expenses, shopping, and tips"
    ],
    gallery: ["Overwater villa", "Bentota beach", "Colombo", "Coral reef"]
  },
  {
    slug: "trio-thailand-malaysia-sri-lanka",
    name: "Thailand Malaysia Sri Lanka",
    location: "Thailand",
    country: "Thailand, Malaysia & Sri Lanka",
    tagline: "Three countries offering a blend of Southeast Asian culture, tropical beaches, and history.",
    nights: "9 Nights",
    days: "10 Days",
    price: "PKR 393,500",
    tag: "Most Popular",
    tagType: "popular",
    imageLabel: "Trio Package",
    short: "Thailand, Malaysia, and Sri Lanka are popular combined travel destinations offering a blend of Southeast Asian urban culture, tropical beaches, and South Asian history.",
    bestTime: "November–April",
    overview: "Thailand, Malaysia, and Sri Lanka are popular combined travel destinations offering a blend of Southeast Asian urban culture, tropical beaches, and South Asian history. Frequently packaged together for 10-day tours, these routes connect bustling cities like Kuala Lumpur and Bangkok with Sri Lanka's cultural sites.",
    cities: ["Pattaya", "Bangkok", "Kuala Lumpur", "Colombo"],
    highlights: [
      "Pattaya Coral Island speedboat tour",
      "Chaophraya Princess Dinner Cruise, Bangkok",
      "Genting Highlands day tour with Cable Car",
      "Batu Caves visit in Malaysia",
      "Colombo city highlights and temple visits"
    ],
    itinerary: [
      { day: 1, title: "Arrival in Bangkok & Pattaya Transfer", desc: "Arrive at Bangkok Airport, pickup and transfer directly to Pattaya hotel. Free evening." },
      { day: 2, title: "Coral Island Tour by Speedboat", desc: "Full-day trip to Coral Island by speedboat. Enjoy water sports, sandy beaches, and a buffet lunch." },
      { day: 3, title: "Pattaya to Bangkok & Dinner Cruise", desc: "Transfer to Bangkok. In the evening, enjoy the elegant Chaophraya Princess Dinner Cruise on the river." },
      { day: 4, title: "Bangkok City Tour", desc: "Explore Bangkok's temples, Grand Palace area, and famous shopping districts." },
      { day: 5, title: "Fly to Kuala Lumpur", desc: "Transfer to Bangkok airport for your flight to Kuala Lumpur. Pickup and check in; evening at Bukit Bintang." },
      { day: 6, title: "Genting Highlands Tour", desc: "Full-day excursion to Genting Highlands. Includes stopover at Batu Caves and a one-way cable car ticket." },
      { day: 7, title: "Kuala Lumpur City Highlights", desc: "Explore KL Twin Towers, KL Tower, National Mosque, and shopping hubs." },
      { day: 8, title: "Fly to Colombo", desc: "Flight from KL to Colombo, Sri Lanka. Check into your hotel and relax." },
      { day: 9, title: "Colombo City Tour", desc: "Discover Gangaramaya Temple, Lotus Tower, and historic Colombo landmarks." },
      { day: 10, title: "Departure", desc: "Enjoy breakfast, complete check-out, and transfer to Colombo Airport for return flight." }
    ],
    inclusions: [
      "E-Visas included for Thailand 🇹🇭, Malaysia 🇲🇾, and Sri Lanka 🇱🇰",
      "02 Nights Accommodation in Pattaya (3/4*)",
      "02 Nights Accommodation in Bangkok (3/4*)",
      "03 Nights Accommodation in Kuala Lumpur (3/4*)",
      "02 Nights Accommodation in Colombo (3/4*)",
      "Daily Buffet Breakfast at all hotels",
      "Coral Island Tour with lunch in Pattaya (Speedboat, sharing basis)",
      "Chaophraya Princess Dinner Cruise in Bangkok (including private transfers)",
      "Full-Day Genting Highlands Tour with Batu Caves & 1-way cable car ticket",
      "Private Airport and hotel transfers (Airport ⇆ Hotel ⇆ Airport)",
      "All international and inter-country flight tickets included"
    ],
    exclusions: [
      "Lunches and dinners not explicitly mentioned",
      "Optional activities and sightseeing entry tickets",
      "Personal expenses, tips, and travel insurance"
    ],
    gallery: ["Bangkok", "KL Twin Towers", "Pattaya beach", "Colombo"]
  },
  {
    slug: "bali-indonesia",
    name: "Bali Indonesia Tour",
    location: "Bali",
    country: "Indonesia",
    tagline: "Bali represents the core of harmony among people, nature, and God.",
    nights: "6 Nights",
    days: "7 Days",
    price: "PKR 397,000",
    tag: "Luxury Tour",
    tagType: "luxury",
    imageLabel: "Bali · Indonesia",
    short: "Home to most of Indonesia’s Hindu minority population, the island represents the core of the Tri Hita Karana philosophy — harmony among people, nature, and God.",
    bestTime: "April–October",
    overview: "Unique among 17,504 islands that make up the Indonesian archipelago, Bali is a province and a state of mind. Home to most of Indonesia’s Hindu minority population, the island represents the core of the Tri Hita Karana philosophy — put simply, harmony among people, nature, and God.",
    cities: ["Kuta", "Nusa Dua"],
    highlights: [
      "Kintamani Volcano & Cultural Ubud Tour",
      "ATV Adventure & Whitewater Rafting + Lunch",
      "UNESCO Jatiluwih Rice Terraces & Temples",
      "Handpicked hotels in Kuta & Nusa Dua",
      "Private Airport & Tour Transfers"
    ],
    itinerary: [
      { day: 1, title: "Welcome to Paradise", desc: "Arrive at Denpasar Airport. Meet your private driver and transfer to your hotel in Kuta. Free evening." },
      { day: 2, title: "Kintamani Volcano & Cultural Ubud Tour", desc: "Full-day tour visiting the Kintamani volcano view, coffee plantations, Tegalalang rice terraces, and Ubud art market." },
      { day: 3, title: "ATV Adventure & Whitewater Rafting", desc: "Enjoy an action-packed adventure day with ATV riding and rafting, including a buffet lunch." },
      { day: 4, title: "UNESCO Jatiluwih & Sacred Temples", desc: "Explore the vast Jatiluwih rice terraces, and visit iconic temples like Tanah Lot and Ulun Danu Beratan." },
      { day: 5, title: "Leisure Day in Nusa Dua", desc: "Transfer to your resort in Nusa Dua. Enjoy the beach, resorts, and coastal relaxation." },
      { day: 6, title: "Nusa Dua Leisure", desc: "Free day to relax on the beach, explore Nusa Dua, or do optional water sports." },
      { day: 7, title: "Departure", desc: "Complete check-out and take your private transfer to the airport for your flight back home." }
    ],
    inclusions: [
      "Return Airfare (Batik Air or similar)",
      "Bali Visa Fees",
      "Private Airport & Tour Transfers",
      "6 Nights Accommodation with Daily Breakfast",
      "01 Buffet Lunch on the Adventure Day",
      "Daily Bottled Water during tours",
      "ZIA Bali Hotel – Kuta (3 Nights, Superior Room with Breakfast)",
      "Mercure Bali – Nusa Dua (3 Nights, Superior Room with Breakfast)"
    ],
    exclusions: [
      "Meals other than those specified in inclusions",
      "Optional activities and entrance fees not listed",
      "Personal expenses, shopping, tips, and travel insurance"
    ],
    gallery: ["Ubud terraces", "Nusa Penida", "Tanah Lot", "Bali swing"]
  },
  {
    slug: "sri-lanka",
    name: "Sri Lanka Tour",
    location: "Colombo",
    country: "Sri Lanka",
    tagline: "Enjoy exciting tours, luxury hotel stays, and diverse culture in Sri Lanka.",
    nights: "5 Nights",
    days: "6 Days",
    price: "PKR 293,500",
    imageLabel: "Colombo · Sri Lanka",
    short: "Book your tour to Sri Lanka and enjoy, exciting tours, luxury hotel stay and an opportunity to enjoy diverse culture and food of Sri Lanka.",
    bestTime: "December–April",
    overview: "Sri Lanka, often referred to as the 'Pearl of the Indian Ocean,' has become an increasingly popular destination for Pakistani tourists seeking a unique and diverse travel experience. The allure of pristine beaches, lush landscapes, and a rich cultural tapestry make Sri Lanka an ideal choice for those looking to explore beyond conventional tourist spots.",
    cities: ["Colombo", "Nuwara Eliya", "Hikkaduwa"],
    highlights: [
      "Nuwara Eliya mountain tea country",
      "Madu River boat safari",
      "Bentota water sports opportunities",
      "Colombo Gangaramaya Temple & Lotus Tower",
      "Deluxe hotels like Black Pool Hotel Nuwara Eliya"
    ],
    itinerary: [
      { day: 1, title: "Welcome to Paradise: Colombo to Nuwara Eliya", desc: "Arrival at Colombo Airport. Meet and assist, then drive up to the mountains of Nuwara Eliya. Check in at Black Pool Hotel or similar. Enjoy the cool mountain air." },
      { day: 2, title: "Colonial Elegance: Nuwara Eliya", desc: "Full-day sightseeing in Nuwara Eliya: visit the historic colonial Post Office, St. Xavier's Church, Victoria Park, and Gregory Lake." },
      { day: 3, title: "Highlands to Coast: Nuwara Eliya to Hikkaduwa", desc: "Drive down from the tea-growing highlands to Hikkaduwa on the south coast. Check in and relax at your beach hotel." },
      { day: 4, title: "Coastal Adventures: Hikkaduwa to Colombo", desc: "Enjoy a Madu River boat safari, Bentota water sports, and transfer to Colombo for an evening walk and shopping." },
      { day: 5, title: "Urban Discovery: Colombo City Tour", desc: "Guided tour of Colombo visiting Gangaramaya Temple, Lotus Tower, Independence Square, and the National Museum." },
      { day: 6, title: "Farewell to Paradise", desc: "Enjoy breakfast, complete check-out, and take your private transfer to Colombo Airport for your return flight." }
    ],
    inclusions: [
      "Accommodation at specified hotels on double sharing basis",
      "Daily breakfast at all hotels",
      "Private A/C van transportation throughout the tour",
      "English-speaking tour guide/chauffeur services",
      "Airport meet and assist service",
      "International air ticket (LHE-KHI connections and international flights)",
      "Sri Lanka Visa processing",
      "Airport transfers (private vehicle)",
      "Guided tours and excursions as per itinerary",
      "Value-added tax (VAT) and government taxes"
    ],
    exclusions: [
      "Lunches and dinners not mentioned",
      "Supplementary entry fees to sights not listed",
      "Chauffeur accommodation costs if staying outside",
      "Early check-in and late check-out charges",
      "Personal expenses, shopping, tips, and porterage"
    ],
    gallery: ["Kandy temple", "Tea hills", "Bentota beach", "Colombo"]
  },
  {
    slug: "baku",
    name: "Baku Tour",
    location: "Baku",
    country: "Azerbaijan",
    tagline: "Explore Baku, where historical significance meets modern icons.",
    nights: "4 Nights",
    days: "5 Days",
    price: "PKR 235,000",
    imageLabel: "Baku · Azerbaijan",
    short: "Baku offers an array of experiences that will leave you awe-struck. Immerse yourself in Baku's Old City, Flame Towers, and regional sights.",
    bestTime: "April–June & September–October",
    overview: "Nestled at the crossroads of Europe and Asia, Baku is a captivating blend of modernity and tradition. Its picturesque landscapes, intriguing architecture, and rich history make it an enticing destination for travelers. From the cobblestone streets of the Old City to the futuristic Flame Towers, Baku offers a spectrum of experiences that cater to diverse interests.",
    cities: ["Baku"],
    highlights: [
      "Old City (UNESCO World Heritage Site)",
      "Flame Towers modern skyscrapers & Caspian Boulevard",
      "Absheron Fire Temple and Burning Mountain",
      "Gobustan mud volcanoes and prehistoric rock art",
      "Day trip to mountains of Gabala or Shahdag"
    ],
    itinerary: [
      { day: 1, title: "Arrival & Panoramic Baku City Tour", desc: "Airport pickup and private transfer to hotel. Enjoy a panoramic tour of the city, including Highland Park, Flame Towers, and Baku Boulevard." },
      { day: 2, title: "Absheron & Gobustan Tour", desc: "Explore Gobustan's petroglyphs and active mud volcanoes, then visit the Ateshgah Fire Temple and Yanardag (Burning Mountain) in Absheron." },
      { day: 3, title: "Shahdag or Gabala Mountain Tour", desc: "Take a full-day regional tour to the beautiful resort of Shahdag or Gabala. Enjoy cable car rides and stunning mountain scenery." },
      { day: 4, title: "Leisure & Shopping Day", desc: "Free day in Baku for shopping at local bazaars (like Yashil Bazar), modern malls, and walking the Old City streets." },
      { day: 5, title: "Departure", desc: "Enjoy breakfast, complete check-out, and take your private transfer to the airport for your return flight." }
    ],
    inclusions: [
      "Return International Flights",
      "Azerbaijan Visa processing support",
      "4 Nights accommodation in Baku (Hotel with breakfast)",
      "Private airport transfers (Mercedes/Volkswagen private vehicles)",
      "All tours mentioned in itinerary with guide, entrance fees, and transfers",
      "All taxes and service charges included"
    ],
    exclusions: [
      "Visa fee itself",
      "Lunches and dinners not listed in itinerary",
      "Optional activities (like Shahdag snow activities or Gabala shooting club)",
      "Personal expenses, tips, and travel insurance"
    ],
    gallery: ["Flame Towers", "Old City", "Gobustan", "Gabala"]
  },
  {
    slug: "malaysia-5-days",
    name: "5 Days Malaysia Tour",
    location: "Kuala Lumpur",
    country: "Malaysia",
    tagline: "Kuala Lumpur is famous for its cultural diversity and high-rise structures.",
    nights: "4 Nights",
    days: "5 Days",
    price: "PKR 197,500",
    imageLabel: "Kuala Lumpur · Malaysia",
    short: "Kuala Lumpur, Malaysia's Capital city is a must visit destination. It is famous because of its cultural diversity and high rise building structures.",
    bestTime: "Year-round (drier May–July)",
    overview: "Kuala Lumpur, Malaysia's capital city, is a must-visit destination, famous for its cultural diversity, modern skyscrapers like Petronas Twin Towers, and lush tropical parks. DTravel.pk's curated package provides a perfect blend of city sightseeing, coastal wonders, and highland escapes.",
    cities: ["Kuala Lumpur", "Genting"],
    highlights: [
      "Petronas Twin Towers & city tour",
      "Sky Mirror Tour (ticket included)",
      "Batu Caves visit",
      "Genting Highlands day trip with 2-way Cable Car",
      "Stay in central Bukit Bintang area"
    ],
    itinerary: [
      { day: 1, title: "Arrival in Kuala Lumpur", desc: "Arrive at KLIA Airport. Private vehicle transfer to Metro Hotel Bukit Bintang or similar. Free evening at Bukit Bintang." },
      { day: 2, title: "Kuala Lumpur City Tour", desc: "Explore the Petronas Twin Towers, KL Tower, National Mosque, Independence Square, and local shopping landmarks." },
      { day: 3, title: "Sky Mirror Tour", desc: "Take a full-day excursion to the famous Sky Mirror (mirror-like beach reflection). Sky Mirror admission tickets and transfers are included." },
      { day: 4, title: "Genting Highlands Tour", desc: "Full-day excursion to the cool Genting Highlands. Includes a stopover at the historic Batu Caves and a 2-way cable car ticket." },
      { day: 5, title: "Departure", desc: "Enjoy breakfast, complete check-out, and take your private transfer to KLIA Airport for your return flight." }
    ],
    inclusions: [
      "04 Nights accommodation at 3★ Metro Hotel Bukit Bintang, Kuala Lumpur or similar (Twin Sharing basis)",
      "Daily breakfast at the hotel restaurant",
      "Round-trip private airport transfers (KLIA – Kuala Lumpur Hotel – KLIA)",
      "Full-day Kuala Lumpur City Tour + Sky Mirror Tour (Sky Mirror tickets and private vehicle included)",
      "Full-day Genting Highlands Tour (Sharing vehicle, includes Batu Caves stop and 2-way cable car tickets)",
      "All government taxes and service charges included"
    ],
    exclusions: [
      "Air tickets and visa processing charges",
      "Lunches and dinners not listed",
      "Tourism Tax (RM 10 per room per night, to be paid by guests upon check-in)",
      "Entrance fees / tickets to sights not mentioned in inclusions",
      "Personal expenses, tips, and travel insurance"
    ],
    gallery: ["Petronas Towers", "Batu Caves", "Genting", "KL skyline"]
  },
  {
    slug: "thailand-5-days",
    name: "5 Days Thailand Tour",
    location: "Bangkok",
    country: "Thailand",
    tagline: "Thailand has emerged as one of the most visited tourist destinations in the world.",
    nights: "4 Nights",
    days: "5 Days",
    price: "PKR 90,000",
    imageLabel: "Bangkok · Thailand",
    short: "Thailand is known for its tranquil beaches, exotic cuisine, magnificent temples, and scenery. It is an ideal destination for you!",
    bestTime: "November–March",
    overview: "Thailand has emerged as one of the most visited tourist destinations in the world. Thailand is known for its tranquil beaches, exotic cuisine, magnificent temples and scenery, colorful history, cultural and archeological sites. Thailand is an ideal destination for you!",
    cities: ["Bangkok", "Pattaya"],
    highlights: [
      "Pattaya Coral Island speedboat tour with buffet lunch",
      "Chaophraya Princess Dinner Cruise in Bangkok",
      "Bangkok city and temple tours",
      "Central hotel stays in Bangkok & Pattaya",
      "Full private vehicle transfers"
    ],
    itinerary: [
      { day: 1, title: "Arrival in Bangkok & Pattaya Transfer", desc: "Arrive at Bangkok Airport, meet your driver, and take a private vehicle transfer to your Pattaya hotel. Free evening in Pattaya." },
      { day: 2, title: "Coral Island Tour by Speedboat", desc: "Full-day trip to Coral Island by speedboat. Enjoy water sports, sandy beaches, and a buffet lunch (sharing basis)." },
      { day: 3, title: "Pattaya to Bangkok & Dinner Cruise", desc: "Check out and take a private transfer to your Bangkok hotel. In the evening, enjoy the elegant Chaophraya Princess Dinner Cruise on the Chao Phraya River." },
      { day: 4, title: "Bangkok City Tour", desc: "Explore Bangkok's grand temples, local landmarks, and popular shopping hubs on a guided city tour." },
      { day: 5, title: "Departure", desc: "Enjoy breakfast, complete check-out, and take your private transfer to Bangkok Airport for your departure flight." }
    ],
    inclusions: [
      "02 Nights Accommodation in Pattaya (3/4/5* Hotel on double sharing)",
      "02 Nights Accommodation in Bangkok (3/4/5* Hotel on double sharing)",
      "Daily Buffet Breakfast at hotel",
      "Chaophraya Princess Dinner Cruise in Bangkok (Private Transfer)",
      "Coral Island Tour by Speedboat with Buffet Lunch in Pattaya (Sharing Basis)",
      "Round-trip private vehicle transfers (Bangkok Airport ⇆ Pattaya Hotel ⇆ Bangkok Hotel ⇆ Bangkok Airport)",
      "Thailand Tourist Visa charges included",
      "All hotel taxes and service charges"
    ],
    exclusions: [
      "International and domestic air tickets",
      "Any type of travel insurance",
      "Hotel guest joiner fees, if applicable",
      "Early check-in and late check-out at hotel",
      "Personal expenses, shopping, and tips"
    ],
    gallery: ["Grand Palace", "Pattaya beach", "Floating market", "Coral Island"]
  },
  {
    slug: "dubai-5-days",
    name: "5 Days Dubai Tour",
    location: "Dubai",
    country: "Dubai",
    tagline: "Treat yourself with an amazing holiday to Dubai and enjoy sun, sand and sea.",
    nights: "4 Nights",
    days: "5 Days",
    price: "PKR 120,000",
    imageLabel: "Burj Khalifa · Dubai",
    short: "From shopping to sight-seeing and city tours, this journey is ideal for friends, family and honeymooners.",
    bestTime: "November–March",
    overview: "Treat yourself with an amazing holiday to Dubai and enjoy sun, sand and sea all at one place. From shopping to sight-seeing and city tours, this journey is ideal for friends, family and honeymooners.",
    cities: ["Dubai"],
    highlights: [
      "Dubai Desert Safari with BBQ Dinner (4x4 vehicle)",
      "Deira Dhow Cruise with Dinner along Deira Creek",
      "Half-day Dubai city tour",
      "Stay in City Max Hotel Bur Dubai (3 Star)",
      "Tourist Visa included"
    ],
    itinerary: [
      { day: 1, title: "Arrival in Dubai", desc: "Arrive at Dubai Airport. Private vehicle transfer to City Max Hotel Bur Dubai. Check in and spend the evening at leisure." },
      { day: 2, title: "Half Day Dubai City Tour", desc: "Explore both old and new Dubai's top landmarks, including Dubai Museum, Jumeirah Mosque, and Burj Al Arab photo stop." },
      { day: 3, title: "Desert Safari with BBQ Dinner", desc: "Afternoon dune bashing safari in a 4x4 vehicle, camel riding, sandboarding, and traditional BBQ dinner with live shows." },
      { day: 4, title: "Deira Dhow Cruise Dinner", desc: "Spend the day shopping or at leisure. In the evening, enjoy a dinner cruise along Deira Creek with traditional entertainment." },
      { day: 5, title: "Departure", desc: "Enjoy breakfast, complete check-out, and transfer to Dubai Airport by private vehicle for return flight." }
    ],
    inclusions: [
      "Dubai Tourist Visa",
      "04 Nights Stay in City Max Hotel Bur Dubai (3 Star) or similar (Twin sharing room)",
      "Daily breakfast at the hotel restaurant",
      "Dubai Desert Safari with BBQ Dinner (4x4 vehicle, sharing basis)",
      "Deira Dhow Cruise with Dinner-Creek (sharing basis)",
      "Half-day Dubai City Tour (sharing basis)",
      "Return airport transfer by private vehicle"
    ],
    exclusions: [
      "International air tickets",
      "Tourism Dirham fee (paid directly to the hotel)",
      "Personal expenses, shopping, tips, and travel insurance"
    ],
    gallery: ["Burj Khalifa", "Desert safari", "Dubai Marina", "Sheikh Zayed Mosque"]
  },
  {
    slug: "turkey-11-days",
    name: "11 Days Turkey Tour",
    location: "Istanbul",
    country: "Turkey",
    tagline: "Enjoy 10 nights and 11 days tour to Turkey with DTravel.",
    nights: "10 Nights",
    days: "11 Days",
    price: "PKR 452,500",
    tag: "Luxury Tour",
    tagType: "luxury",
    imageLabel: "Istanbul · Türkiye",
    short: "Explore Turkey's rich history, beautiful landscapes, and delicious cuisine from Istanbul to Cappadocia.",
    bestTime: "April–June & September–November",
    overview: "Enjoy 10 nights and 11 days tour to Turkey with DTravel. Turkey is located in Eurasian region, and distributed across Asia and Europe geographically. Enjoy delicious Turkish cuisine and unbelievable views. A trip to remember.",
    cities: ["Istanbul", "Ankara", "Cappadocia", "Antalya", "Pamukkale", "Bursa"],
    highlights: [
      "Full Board Meals (Breakfast, Lunch, Dinner included)",
      "Guided tours in Istanbul, Ankara, Cappadocia, Antalya, Pamukkale & Bursa",
      "Bosphorus Dinner Cruise with traditional shows",
      "Salt Lake visit & optional hot air balloon in Cappadocia",
      "Return flights and private transfers included"
    ],
    itinerary: [
      { day: 1, title: "Arrival in Istanbul", desc: "Arrive at Istanbul Airport, private vehicle transfer to hotel. Check-in and relax." },
      { day: 2, title: "Istanbul to Ankara", desc: "Breakfast, check-out, and drive to Ankara. Afternoon sightseeing, dinner, and overnight stay in Ankara." },
      { day: 3, title: "Ankara to Cappadocia", desc: "Drive to Cappadocia via Salt (Tuz) Lake. Lunch included. Check-in, dinner, and overnight stay in Cappadocia." },
      { day: 4, title: "Cappadocia Cave & Valley Tour", desc: "Optional hot air balloon ride (€175/person). Full-day tour visiting Devrent Valley, Zelve Open-Air Museum, Ozkonak Underground City, Pasabag Valley, and Avanos town. Lunch, dinner, and overnight stay." },
      { day: 5, title: "Cappadocia to Konya & Antalya", desc: "Drive to Konya, visit Sultanhanı Caravanserai and Mevlana Rumi Mausoleum. Continue drive to Antalya for dinner and overnight stay." },
      { day: 6, title: "Antalya City & Waterfalls Tour", desc: "Full-day city tour visiting Duden Waterfalls, Hadrian's Gate, Old Town & Marina, and Konyaalti Beach. Lunch, dinner, and overnight stay." },
      { day: 7, title: "Antalya to Pamukkale", desc: "Drive to Pamukkale, visit Hierapolis Ancient City and the spectacular white travertine terraces (Cotton Castle). Lunch, dinner, and overnight stay." },
      { day: 8, title: "Pamukkale to Bursa", desc: "Drive to Bursa, visit Osman Ghazi Tomb, Grand Mosque (Ulu Cami), and the Green Bazaar. Lunch, dinner, and overnight stay in Bursa." },
      { day: 9, title: "Bursa to Istanbul", desc: "Drive back to Istanbul. Visit the Tomb of Abu Ayyub Al-Ansari. Free time for shopping at the Grand Bazaar. Dinner and overnight stay in Istanbul." },
      { day: 10, title: "Istanbul Historical Old City Tour", desc: "Full-day historical tour visiting Topkapi Palace, Blue Mosque, Hippodrome, and Hagia Sophia. In the evening, enjoy a Bosphorus Dinner Cruise with traditional shows." },
      { day: 11, title: "Departure", desc: "Enjoy breakfast, check-out, and take your private transfer to Istanbul Airport for your return flight home." }
    ],
    inclusions: [
      "Visa support assistance (excluding visa fee)",
      "Return international air tickets",
      "10 Nights accommodation in luxury 3* / 4* hotels (double sharing basis)",
      "Luxury AC transportation with a professional driver",
      "Private airport transfers (Mercedes/Volkswagen private vehicles)",
      "All tours, activities, and entry tickets mentioned in the program",
      "Daily breakfast, lunch, and dinner (Full Board)",
      "One bottled water per person daily",
      "All taxes and service charges"
    ],
    exclusions: [
      "Turkish Visa fee itself",
      "Optional Cappadocia Hot Air Balloon Ride",
      "Personal expenses, tips, and travel insurance"
    ],
    gallery: ["Istanbul", "Cappadocia", "Blue Mosque", "Bosphorus"]
  },
  {
    slug: "egypt",
    name: "5 Days Egypt Tour",
    location: "Cairo",
    country: "Egypt",
    tagline: "Explore Cairo and the Great Pyramids of Egypt.",
    nights: "4 Nights",
    days: "5 Days",
    price: "Contact for price",
    imageLabel: "Pyramids of Giza · Egypt",
    short: "Egypt is a country spreading over two continents, North Africa and the Middle East. Indulge yourself in this historical destination.",
    bestTime: "October–April",
    overview: "Egypt is a country spreading over two continents, North Africa and the Middle East. Indulge yourself in this historical destination with lots of amazing places to visit. Roam around the city of Cairo and explore the Great Pyramids of Egypt.",
    cities: ["Cairo", "Giza"],
    highlights: [
      "Giza Pyramids and Sphinx guided tour",
      "Egyptian Museum historic treasures",
      "Khan el-Khalili bazaar and Citadel",
      "5-star deluxe hotel stay",
      "Visa processing support included"
    ],
    itinerary: [
      { day: 1, title: "Arrival in Cairo", desc: "Airport pickup and private transfer to your 5-star hotel. Check-in and relax." },
      { day: 2, title: "Cairo City Tour", desc: "Explore Cairo's historical landmarks, including the Egyptian Museum, Khan el-Khalili bazaar, and the Citadel of Saladin." },
      { day: 3, title: "Great Pyramids of Giza & Sphinx", desc: "Full-day excursion to the Pyramids of Giza, the Valley Temple, and the iconic Sphinx." },
      { day: 4, title: "Cairo Leisure Day", desc: "Free day to explore Cairo on your own, take an optional Nile cruise, or shop for souvenirs." },
      { day: 5, title: "Departure", desc: "Complete hotel check-out and take your private transfer to Cairo Airport for your return flight." }
    ],
    inclusions: [
      "Egypt Tourist Visa Processing (subject to embassy's approval)",
      "04 Nights stay in a 5-star deluxe hotel (double sharing basis)",
      "Cairo city and Pyramids guided tour with transfers",
      "Round-trip private airport transfers",
      "Daily breakfast at hotel"
    ],
    exclusions: [
      "International air tickets (calculated according to your travel dates)",
      "Lunches and dinners not listed",
      "Entrance fees inside the Pyramids",
      "Personal expenses, tips, and travel insurance"
    ],
    gallery: ["Pyramids of Giza", "Sphinx", "Egyptian Museum", "Nile cruise"]
  },
  {
    slug: "mauritius",
    name: "7 Days Mauritius Tour",
    location: "Mauritius",
    country: "Mauritius",
    tagline: "Mauritius is known for its exotic beaches, lagoons and reefs.",
    nights: "6 Nights",
    days: "7 Days",
    price: "Contact for price",
    imageLabel: "Mauritius",
    short: "Recreate and relax in Mauritius with your friends or loved ones. Pleasant weather and calm atmosphere await.",
    bestTime: "May–December",
    overview: "Mauritius is known for its exotic beaches, lagoons and reefs. Recreate and relax in Mauritius with your friends or loved ones. If you love beaches, pleasant weather and calm atmosphere, Mauritius is ideal destination for you!",
    cities: ["Port Louis", "Trou Aux Cerfs"],
    highlights: [
      "6 Nights stay in premium pool villas",
      "Trou Aux Cerfs, Ganga Talao & Black River Gorges",
      "Caudan Waterfront shopping & North Tour",
      "Full day private car at disposal for 1 day",
      "Daily breakfast & transfers included"
    ],
    itinerary: [
      { day: 1, title: "Arrival & Resort Transfer", desc: "Meet and assist at airport, private transfer to your pool villa resort. Free time to relax on the beach." },
      { day: 2, title: "Trou Aux Cerfs & Southern Wonders Tour", desc: "8-hour southern tour visiting Trou Aux Cerfs natural crater, Ganga Talao sacred lake & 180 ft statues, Alexandra Falls, and Black River Gorges." },
      { day: 3, title: "North Island Highlights Tour", desc: "8-hour northern tour visiting Port Louis capital, Caudan Waterfront shopping center, local markets, and optional submarine ride." },
      { day: 4, title: "Catamaran Cruise & Snorkeling", desc: "Full-day cruise to Île aux Cerfs island. Enjoy snorkeling, water sports, and a BBQ lunch on board." },
      { day: 5, title: "Full Day Car at Disposal", desc: "8 hours of private car at disposal for you to explore the island, beaches, or go shopping on your own." },
      { day: 6, title: "Leisure Day in Mauritius", desc: "Free day to enjoy the beach, pool villa, or try optional zipline/buggy activities at Vallee des Couleurs." },
      { day: 7, title: "Departure", desc: "Complete check-out and private vehicle transfer to airport for departure." }
    ],
    inclusions: [
      "06 Nights stay in premium pool villas / resort",
      "Private airport transfers (meet & assist at airport)",
      "02 Full-day guided tours (North Tour & South Tour)",
      "Private car at disposal for 1 full day (8 hours)",
      "Daily breakfast at the resort"
    ],
    exclusions: [
      "Air Ticket (added separately according to your travel dates and airline of choice)",
      "Mauritius visa charges",
      "Meals and drinks other than specified in inclusions",
      "Entry fees to attractions and optional activities (Buggy, Zipline, etc.)",
      "Personal expenses, tips, and travel insurance"
    ],
    gallery: ["Île aux Cerfs", "Chamarel", "Grand Baie", "Catamaran"]
  },
  {
    slug: "south-africa",
    name: "7 Days South Africa Tour",
    location: "Cape Town",
    country: "South Africa",
    tagline: "Cape Town, Table Mountain, Johannesburg and Durban.",
    nights: "6 Nights",
    days: "7 Days",
    price: "Contact for price",
    imageLabel: "Cape Town · South Africa",
    short: "Book your tour to South Africa and enjoy a week full of exciting tours, luxury hotel stay and diverse culture.",
    bestTime: "October–April",
    overview: "Book your tour to South Africa and enjoy a week full of exciting tours, luxury hotel stay and an opportunity to enjoy diverse culture and food of South Africa. Travel through Johannesburg and Durban with a perfect balance of city sights and prehistoric wonders.",
    cities: ["Johannesburg", "Durban"],
    highlights: [
      "City Sightseeing Johannesburg Hop-on Hop-off Tour",
      "Maropeng Cradle of Humankind & Sterkfontein Caves",
      "Durban City half-day tour & Golden Mile beachfront",
      "4-star hotel stay in Johannesburg (The Reef Hotel)",
      "Return flights, domestic flight & one-way bus included"
    ],
    itinerary: [
      { day: 1, title: "Arrival in Johannesburg", desc: "Arrive at Johannesburg Airport. Meet your driver and take your private transfer to The Reef Hotel 4* or similar. Free evening." },
      { day: 2, title: "City Sightseeing Johannesburg Tour", desc: "Explore the City of Gold on a hop-on hop-off red bus tour visiting over 16 stops and Johannesburg's top historical sights." },
      { day: 3, title: "Johannesburg to Durban Scenic Journey", desc: "Travel from Johannesburg to Durban by luxury bus. Check in at Centre Court guest house or similar in Durban North." },
      { day: 4, title: "Durban City Highlights Tour", desc: "Half-day Durban tour traveling along the Golden Mile beachfront, Point Waterfront, City Hall, and historic areas." },
      { day: 5, title: "Durban to Johannesburg Flight", desc: "Check out and take a domestic flight from Durban back to Johannesburg. Transfer to The Reef Hotel for a relaxing evening." },
      { day: 6, title: "Cradle of Humankind & Caves Tour", desc: "Full-day guided excursion to Maropeng Cradle of Humankind (UNESCO World Heritage Site, interactive museum) & Sterkfontein Caves." },
      { day: 7, title: "Departure", desc: "Enjoy breakfast, check-out, and private transfer to Johannesburg Airport for your return flight home." }
    ],
    inclusions: [
      "Return International Air Ticket (Pakistan - Johannesburg - Pakistan)",
      "Domestic Air Ticket (Durban - Johannesburg)",
      "One-Way Bus Ticket (Johannesburg - Durban)",
      "Visa assistance & appointment booking fee (USD 50)",
      "04 Nights stay in Johannesburg (The Reef Hotel 4* or similar)",
      "02 Nights stay in Durban (Centre Court Guest House or similar)",
      "Daily breakfast at all hotels",
      "City Sightseeing Johannesburg Hop-on Hop-off Tour",
      "Durban City Half Day Tour",
      "Maropeng Cradle of Humankind & Sterkfontein Cave Tour (in small group)",
      "Round-trip private airport and station transfers"
    ],
    exclusions: [
      "Lunch & dinner unless specified",
      "Optional excursions and entrance fees not listed in inclusions",
      "South Africa Visa application fee paid to embassy",
      "Personal expenses, tips, and travel insurance"
    ],
    gallery: ["Table Mountain", "Cape of Good Hope", "Garden Route", "Wine-lands"]
  },
];

export function getTour(slug: string) {
  return tours.find((t) => t.slug === slug);
}
