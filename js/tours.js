/*
 * Tours data - edit tour names, prices, timing, descriptions and images HERE.
 * Images live in the img/ folder. Each tour needs a unique "slug".
 * Categories: sea, safari, sightseeing, entertainment, private
 */
const WHATSAPP = "201556477716";
const MAPS = "https://maps.app.goo.gl/JPR1qwcbUWvwiHmz9";

const tours = [
  // ---------- SEA, SUN & ISLANDS ----------
  {
    slug: "hula-hula-island",
    name: "Hula Hula Island",
    category: "sea",
    price: "28€",
    timing: "Daily · 8:30am - 4:30pm · Giftun Island",
    summary: "Cruise to the vibrant and lively Hula Hula beach on Giftun Island with two reef snorkeling stops and buffet lunch.",
    heroText: "Cruise to the vibrant and lively Hula Hula beach on Giftun Island. Enjoy tropical music, comfortable beach cabanas, clear swimming waters, and family-friendly beach vibes, along with two exciting reef snorkeling sessions.",
    image: "assets/sea&islands/59.jpg",
    overview: [
      "Cruise to the vibrant and lively Hula Hula beach on Giftun Island. Enjoy tropical music, comfortable beach cabanas, clear swimming waters, and family-friendly beach vibes, along with two exciting reef snorkeling sessions."
    ],
    highlights: [
      "Boat cruise to Hula Hula Island beach",
      "Two guided coral reef snorkeling stops",
      "Snorkeling equipment included (masks, fins, vests)",
      "Buffet lunch and soft drinks on board",
      "Island entrance and beach leisure time",
      "Round-trip hotel pickup and drop-off"
    ],
    pickup: "Daily from 8:30 AM to 4:30 PM with round-trip transfers from Hurghada.",
    bring: "Bring sunscreen, swimwear, towel, and camera for vibrant photo stops on the beach swings and hammocks.",
    bookingNote: "All programs include transfer from and to hotel! Private trips available on request."
  },
  {
    slug: "orange-bay",
    name: "Orange Bay",
    category: "sea",
    price: "31€",
    timing: "Daily, 8:00 am — 5:00 pm · Hotel transfer included",
    summary: "A full day at sea, with the island and lunch taken care of. Two coral reef snorkeling stops, island entry and lunch on board.",
    heroText: "A full day at sea, with the island and lunch taken care of.",
    image: "assets/sea&islands/b1.jpg",
    detailSubtitle: "Orange Bay — Two snorkeling stops, island entry and lunch on board",
    overview: [
      "Orange Bay is a full-day boat trip from Hurghada built around the water. You head out on our boat, stop twice to snorkel at coral reefs, and spend the rest of the day cruising and relaxing between swims.",
      "Everything you need for a straightforward day is covered: snorkeling equipment, lunch and soft drinks on board, and entry to the island. Your hotel transfer is included, so the day starts and ends at your door.",
      "If you want a classic Red Sea snorkeling day without extra planning, this is a simple, well-rounded choice."
    ],
    highlights: [
      "Hotel transfer (to and from)",
      "Boat trip",
      "Two snorkeling stops at coral reefs",
      "Snorkeling equipment included",
      "Lunch on board",
      "Soft drinks on board",
      "Island entry included",
      "Can be arranged as a private trip"
    ],
    itinerary: [
      "Hotel pickup (time confirmed at booking).",
      "Transfer to the boat and departure.",
      "Enjoy the boat ride.",
      "First Snorkeling Stop — explore the coral reef scenery at the first stop.",
      "Second Snorkeling Stop — get back in the water for another snorkeling stop at the coral reefs.",
      "Lunch and soft drinks on board.",
      "Island visit, with entry included.",
      "Return to your hotel (the program runs until about 5:00 pm)."
    ],
    pickup: "Hotel transfer is included. Operating hours are listed as 8:00 am — 5:00 pm.",
    bring: "Swimwear, a towel, sunscreen and a hat are sensible for a day on the water.",
    faq: [
      { q: "How many times do we snorkel?", a: "Two snorkeling stops at coral reefs." },
      { q: "Is equipment provided?", a: "Yes, snorkeling equipment is included." },
      { q: "Is lunch included?", a: "Yes, lunch and soft drinks are served on board." },
      { q: "Is island entry included?", a: "Yes." },
      { q: "Can we book privately?", a: "Express Safari states all trips can be made private." }
    ],
    bookingNote: "Ready for a day on the Red Sea? Message Express Safari on WhatsApp to reserve your Orange Bay trip."
  },
  {
    slug: "orange-bay-lunch-on-island",
    name: "Orange Bay, Lunch on Island",
    category: "sea",
    price: "35€",
    timing: "Daily · 8:00am - 5:00pm",
    summary: "The full Orange Bay experience featuring two coral reef snorkeling stops, island entry, and fresh hot lunch served directly on the island.",
    heroText: "The full Orange Bay experience featuring two coral reef snorkeling stops, island entry, and lunch served directly on the island.",
    image: "assets/sea&islands/b1.jpg",
    overview: [
      "Upgrade your day at Orange Bay with lunch served directly at the island's beach restaurant. Cruise over turquoise waters, enjoy two guided snorkeling stops at pristine coral reefs with full equipment provided, and relax on the white sands of Giftun Island with entry included."
    ],
    highlights: [
      "Cruise ride on our boat",
      "Two times snorkeling at coral reefs",
      "Snorkeling equipment included",
      "Orange Bay island entry included",
      "Lunch served on the island",
      "Soft drinks included",
      "Hotel transfer from and to your hotel"
    ],
    pickup: "Runs daily from 8:00 AM to 5:00 PM. Hotel pickup and drop-off in Hurghada are included.",
    bring: "Please bring towels, swimwear, sunglasses, and sun cream. Enjoy more relaxing beach dining time with this upgraded package.",
    bookingNote: "All programs include transfer from and to hotel! Private boat trips can also be arranged."
  },
  {
    slug: "paradise-island",
    name: "Paradise Island",
    category: "sea",
    price: "45€",
    timing: "Daily, 8:00 am — 5:00 pm · Hotel transfer included",
    summary: "Sail out for two snorkeling stops at coral reefs, then enjoy Paradise Island with entry, lunch and soft drinks all covered on boat.",
    heroText: "Your own day on Paradise Island, starting with the boat.",
    image: "assets/sea&islands/1000022469.jpg",
    detailImage: "assets/sea&islands/1000022469.jpg",
    detailSubtitle: "Paradise Island — Boat ride, two snorkeling stops and island entry",
    overview: [
      "This full-day trip takes you out to Paradise Island by boat, with time in the water at two snorkeling stops along the way. The program is built to be easy: the equipment, the island entry, lunch and soft drinks are all part of the day.",
      "You spend the day on and around the water with your hotel transfer included at both ends. It suits anyone who wants an island day with snorkeling and no need to organise the details.",
      "The island you are visiting is named in the package: entry to Paradise Island itself is included."
    ],
    highlights: [
      "Hotel transfer (to and from)",
      "Boat ride out to Paradise Island",
      "Two snorkeling stops at coral reefs",
      "Snorkeling equipment included",
      "Lunch and soft drinks on board",
      "Entry to Paradise Island"
    ],
    itinerary: [
      "Hotel pickup (time confirmed at booking).",
      "Transfer to the boat and departure.",
      "Boat ride.",
      "First Snorkeling Stop — explore the coral reefs at the first stop.",
      "Second Snorkeling Stop — another snorkeling stop at the coral reefs.",
      "Lunch and soft drinks on board.",
      "Paradise Island, with entry included.",
      "Return to your hotel (the program runs until about 5:00 pm)."
    ],
    pickup: "Hotel transfer is included; program hours 8:00 am — 5:00 pm.",
    bring: "Swimwear, a towel, sunscreen and a hat.",
    faq: [
      { q: "Is Paradise Island entry included?", a: "Yes." },
      { q: "Is snorkeling equipment included?", a: "Yes." },
      { q: "Is lunch on the island or on the boat?", a: "The sheet says lunch and soft drinks are on board." }
    ],
    bookingNote: "Pick your day for Paradise Island and message Express Safari on WhatsApp to book."
  },
  {
    slug: "seascope-paradise-glass-boat",
    aliases: ["glass-boat", "seascope"],
    name: "Seascope",
    category: "sea",
    price: "18€",
    timing: "3 hours, daily · 10:00 am or 2:00 pm · Hotel transfer included",
    summary: "See the reef without getting wet, then jump in if you like. A short boat trip with a glass window onto the underwater world and a snorkeling stop.",
    heroText: "See the reef without getting wet, then jump in if you like.",
    image: "assets/sea&islands/img_7.jpg",
    detailSubtitle: "Seascope — A short trip with a window on the sea",
    overview: [
      "The Seascope is a three-hour trip built for watching the underwater world through the boat's window. It is a short boat trip rather than a full day at sea.",
      "There is also a snorkeling stop, with equipment included, so you can choose to get in the water as well. Soft drinks are included.",
      "It is a good option when you want to see what is beneath the surface with less time on a boat than a full-day trip."
    ],
    highlights: [
      "Hotel transfer (to and from)",
      "Short boat trip with window viewing",
      "One snorkeling stop, equipment included",
      "Soft drinks included",
      "Two start options: 10:00 am or 2:00 pm"
    ],
    itinerary: [
      "Hotel pickup (time confirmed at booking).",
      "Short boat trip.",
      "Watch the underwater world through the window.",
      "Snorkeling stop.",
      "Return to your hotel."
    ],
    pickup: "Hotel transfer included. Trips are listed at 10:00 am or 2:00 pm.",
    bring: "Swimwear, a towel and sunscreen if you plan to snorkel.",
    faq: [
      { q: "How long is the trip?", a: "3 hours." },
      { q: "Can I see marine life?", a: "You can look through the boat's window; what appears cannot be guaranteed." },
      { q: "Is lunch included?", a: "Not stated; soft drinks are." }
    ],
    bookingNote: "Message Express Safari on WhatsApp to choose your Seascope time."
  },
  {
    slug: "dolphin-house",
    name: "Dolphin House",
    category: "sea",
    price: "28€",
    timing: "Daily, 8:30 am — 5:00 pm · Hotel transfer included",
    summary: "A day at sea built around the dolphins, with two snorkeling stops and the chance to swim with dolphins in their natural habitat.",
    heroText: "A day at sea built around the dolphins.",
    image: "assets/sea&islands/img_3.jpg",
    detailSubtitle: "Dolphin House — Swim with dolphins in their natural habitat",
    overview: [
      "Dolphin House is a full day on our boat centred on dolphins. The program includes swimming with dolphins in their natural habitat, plus two snorkeling stops with equipment provided.",
      "This is open-water wildlife, so dolphin encounters depend on the day and cannot be guaranteed. What is certain is the rest of the package: lunch, soft drinks, snorkeling equipment and hotel transfer.",
      "It is the trip to choose if dolphins are the main reason you are booking."
    ],
    highlights: [
      "Hotel transfer (to and from)",
      "Day on the boat (8:30 am — 5:00 pm)",
      "Swimming with dolphins in their natural habitat (not guaranteed)",
      "Two snorkeling stops with equipment",
      "Lunch and soft drinks included"
    ],
    itinerary: [
      "Hotel pickup (time confirmed at booking).",
      "Transfer to the boat and departure.",
      "Dolphin swimming in their natural habitat.",
      "First Snorkeling Stop — explore the underwater scenery.",
      "Second Snorkeling Stop — another stop in the water.",
      "Lunch and soft drinks on the boat.",
      "Return to your hotel."
    ],
    pickup: "Hotel transfer included; program hours 8:30 am — 5:00 pm.",
    bring: "Swimwear, towel, sunscreen, hat. A waterproof camera can be useful.",
    faq: [
      { q: "Is equipment included?", a: "Snorkeling equipment is included." }
    ],
    bookingNote: "Message Express Safari on WhatsApp to reserve your Dolphin House day."
  },
  {
    slug: "mahmya-island",
    name: "Mahmya Island",
    category: "sea",
    price: "95€",
    timing: "Daily · 8:30am - 4:30pm · Giftun National Park",
    summary: "Spend a dream day at Mahmya beach on Giftun Island National Park with protected coral gardens, soft sand, and an open-air beachfront lunch.",
    heroText: "Spend a dream day at Mahmya beach on Giftun Island National Park. Known for its protected coral gardens, soft sand, and stylish open-air restaurant serving freshly cooked meals directly on the island. A serene, eco-friendly luxury beach escape.",
    image: "assets/sea&islands/4bebf8c7f6d3ec9cf7f67342941a6fce.jpg",
    overview: [
      "Spend a dream day at Mahmya beach on Giftun Island National Park. Known for its protected coral gardens, soft sand, and stylish open-air restaurant serving freshly cooked meals directly on the island. A serene, eco-friendly luxury beach escape."
    ],
    highlights: [
      "Scenic boat transfer to Mahmya / Giftun Island",
      "Exclusive access to beach loungers and shaded pergolas",
      "Gourmet lunch served at the island's beachfront restaurant",
      "Guided snorkeling boat trip to offshore reef gardens",
      "Snorkeling equipment provided",
      "Round-trip hotel transfers included"
    ],
    pickup: "Daily from 8:30 AM to approx. 4:30 PM. Pick-up from and return to your hotel included.",
    bring: "A high-end island experience ideal for special occasions, relaxation, and crystal-clear swimming.",
    bookingNote: "All programs include transfer from and to hotel! Private trips available on request."
  },
  {
    slug: "parasailing-15m",
    name: "Parasailing \"15m\"",
    category: "sea",
    price: "38€",
    timing: "Daily · 9:00am - 4:00pm · 15 min flight",
    summary: "Soar high above the sparkling Red Sea on a 10—15 minute parasailing flight behind a speed boat, single or tandem.",
    heroText: "Soar high above the sparkling Red Sea on an exhilarating parasailing flight! Towed behind a specially designed speed boat, rise up to 100 meters in the air and take in breathtaking panoramic views of Hurghada's coastline, desert mountains, and coral reefs.",
    image: "assets/sea&islands/Parasail.png",
    overview: [
      "Soar high above the sparkling Red Sea on an exhilarating parasailing flight! Towed behind a specially designed speed boat, rise up to 100 meters in the air and take in breathtaking panoramic views of Hurghada's coastline, desert mountains, and coral reefs. Available as single or double tandem flight."
    ],
    highlights: [
      "10—15 minutes of exhilarating parasailing flight time",
      "Option for single flyer or double/tandem flight with a partner",
      "Full safety briefing and professional flight crew",
      "USCG approved life jackets and safety harness",
      "Speedboat transfer to and from parasail launch station",
      "Round-trip hotel transfers included"
    ],
    pickup: "Available daily with flexible departure hours throughout the day from 9:00 AM to 4:00 PM.",
    bring: "No prior experience needed. Wear swimwear or light clothes. Waterproof cameras are welcome.",
    bookingNote: "All programs include transfer from and to hotel! Private trips available on request."
  },
  {
    slug: "scuba-diving",
    name: "Scuba Diving",
    detailTitle: "Diving",
    category: "sea",
    price: "38€",
    timing: "Daily, 8:30 am — 4:00 pm · Transfer included",
    summary: "A boat day with an instructor, full equipment and two different diving places, with lunch on board.",
    heroText: "Two dive sites, one instructor beside you.",
    image: "assets/sea&islands/d.jpg",
    detailSubtitle: "Diving — Two places to dive, with an instructor",
    overview: [
      "The boat takes you to two different places for diving, so you experience more than one site in a day. A diving instructor is with you, and diving equipment is provided.",
      "Lunch is served on board, soft drinks are included, and transfers are covered.",
      "Express Safari also offers a diving course with license, the PADI course, over three days, for guests who want to learn."
    ],
    highlights: [
      "Transfer included",
      "Boat trip to two diving places",
      "Diving instructor with you",
      "Diving equipment included",
      "Lunch on board",
      "Soft drinks included",
      "PADI course (3 days, with license) also available"
    ],
    itinerary: [
      "Hotel pickup (time confirmed at booking).",
      "Transfer to the boat.",
      "First diving place.",
      "Lunch on board.",
      "Second diving place.",
      "Return to your hotel (program runs until about 4:00 pm)."
    ],
    pickup: "Transfer included; program hours 8:30 am — 4:00 pm.",
    bring: "Swimwear, towel, sunscreen.",
    faq: [
      { q: "Is equipment included?", a: "Yes." }
    ],
    bookingNote: "Message Express Safari on WhatsApp to book a dive day or ask about the PADI course."
  },
  {
    slug: "scuba-diving-and-island",
    name: "Scuba Diving & Island",
    category: "sea",
    price: "48€",
    timing: "Daily · 8:30am — 4:00pm",
    summary: "Combine an introductory reef dive accompanied by a certified instructor with a relaxing island beach visit of your choice.",
    heroText: "Combine an introductory reef dive accompanied by a certified instructor with a relaxing island beach visit.",
    image: "assets/sea&islands/img_5.jpg",
    overview: [
      "Get the best of both worlds: explore the underwater realm on an introductory scuba dive alongside a professional instructor, and spend relaxing time sunbathing and swimming on an island beach of your choice. Full diving equipment, freshly prepared buffet lunch, and cold soft drinks on board are included."
    ],
    highlights: [
      "Scuba dive spot with certified instructor",
      "All diving gear and equipment included",
      "Island beach stay of your choice",
      "Lunch and soft drinks on board included",
      "Hotel transfer from and to your hotel"
    ],
    pickup: "Daily operation from 8:30 AM to 4:00 PM. Round-trip hotel pickup and drop-off are included.",
    bring: "Bring your swimwear, beach towels, sunscreen, and sunglasses. No prior diving experience is required. Do not fly within 18—24 hours after diving.",
    bookingNote: "All programs include transfer from and to hotel! Can be arranged as a private boat trip."
  },
  {
    slug: "sharm-el-naga",
    name: "Sharm El Naga",
    category: "sea",
    price: "55€",
    timing: "Daily · 8:00 am pickup, back at 8:00 pm",
    summary: "Spend the day on the beach and snorkel over the coral reefs, with lunch, soft drinks and entry included.",
    heroText: "A beach day with the reef right in front of you.",
    image: "assets/sea&islands/images (6).jpg",
    detailImage: "assets/sea&islands/images (6).jpg",
    detailSubtitle: "Sharm el Naga — A relaxed beach-and-snorkeling day",
    overview: [
      "Sharm el Naga is built around a day spent on the beach and snorkeling over the coral reefs. The sheet lists it as a daily trip with entry, snorkeling equipment, lunch and soft drinks all included.",
      "Unlike the boat-based island trips, the source describes this one as a beach day, with no boat ride listed. Pickup is at 8:00 am and you are back at your hotel around 8:00 pm.",
      "It suits guests who want to unwind by the sea with snorkeling as the main activity."
    ],
    highlights: [
      "Hotel transfer (to and from)",
      "Full day at the beach",
      "Snorkeling over coral reefs",
      "Snorkeling equipment included",
      "Entry included",
      "Lunch and soft drinks included",
      "Daily departures"
    ],
    itinerary: [
      "Hotel pickup at 8:00 am.",
      "Transfer to Sharm el Naga.",
      "Beach time and snorkeling at the coral reefs.",
      "Lunch and soft drinks.",
      "Return to your hotel around 8:00 pm."
    ],
    pickup: "Pickup 8:00 am, return about 8:00 pm.",
    bring: "Swimwear, towel, sunscreen, hat and sandals.",
    faq: [
      { q: "Is equipment included?", a: "Yes, snorkeling equipment." },
      { q: "Is entry included?", a: "Yes." },
      { q: "What time do we return?", a: "About 8:00 pm." }
    ],
    bookingNote: "Message Express Safari on WhatsApp to reserve your Sharm el Naga beach day."
  },
  {
    slug: "abu-dabbab-turtles-beach",
    name: "Abu Dabbab (Turtles Beach)",
    detailTitle: "Abu Dabbab — Turtles Beach",
    category: "sea",
    price: "85€",
    timing: "Daily · 5:00 am pickup, back at 8:00 pm",
    summary: "Head out at dawn for a boat trip and snorkeling at Abu Dabbab, with lunch and soft drinks included.",
    heroText: "An early start for a long day at Turtles Beach.",
    image: "assets/sea&islands/img_4.jpg",
    detailSubtitle: "Abu Dabbab — Turtles Beach — A dawn departure for a full day on the water",
    overview: [
      "This is a long, full day trip with a 5:00 am hotel pickup and a return around 8:00 pm. It combines a boat trip with snorkeling at Abu Dabbab, known on our program as Turtles Beach.",
      "Snorkeling equipment, lunch and soft drinks are included, and the trip runs daily. Because of the early start and late return, it works best for guests who want to make the most of a whole day out.",
      "Sea life cannot be guaranteed, so treat the beach name as the destination rather than a promise of sightings."
    ],
    highlights: [
      "Daily departure with a 5:00 am pickup",
      "Hotel transfer (to and from)",
      "Boat trip and snorkeling at Abu Dabbab — Turtles Beach",
      "Snorkeling equipment included",
      "Lunch and soft drinks included",
      "Back at your hotel around 8:00 pm"
    ],
    itinerary: [
      "Hotel pickup at 5:00 am.",
      "Transfer to the departure point.",
      "Boat trip.",
      "Snorkeling at Abu Dabbab — Turtles Beach.",
      "Lunch and soft drinks.",
      "Return to your hotel at about 8:00 pm."
    ],
    pickup: "Pickup is listed at 5:00 am, returning around 8:00 pm.",
    bring: "Swimwear, towel, sunscreen, hat, and something warm for the early morning.",
    faq: [
      { q: "What time is pickup?", a: "5:00 am from your hotel." },
      { q: "Will we see turtles?", a: "The beach is called Turtles Beach, but wildlife sightings cannot be guaranteed." },
      { q: "Is equipment included?", a: "Yes, snorkeling equipment." },
      { q: "How long is the day?", a: "From the 5:00 am pickup to about 8:00 pm." }
    ],
    bookingNote: "Message Express Safari on WhatsApp to book your Abu Dabbab day."
  },
  {
    slug: "bianca-island",
    name: "Bianca Island",
    detailTitle: "Utopia Island (also called Bianca Island)",
    category: "sea",
    price: "75€",
    timing: "Daily, 8:00 am — 5:00 pm · Hotel transfer included",
    summary: "A Safaga island day with a Caribbean feel, mixing two snorkeling stops, fishing, a glass boat and dolphin watching.",
    heroText: "Snorkel, fish, spot dolphins and step onto the island, all in one day.",
    image: "assets/sea&islands/ae.jpg",
    detailSubtitle: "Utopia Island — A day with something for everyone",
    overview: [
      "Utopia Island, also known as Bianca Island, is a Safaga day trip with a Caribbean feel, and it packs a lot into one day: two snorkeling stops, fishing, a glass boat and dolphin watching, plus time on the island itself.",
      "It suits groups who want variety rather than a single activity. Snorkeling equipment, lunch and soft drinks are included, along with your hotel transfer.",
      "You can also ask for it as a private trip."
    ],
    highlights: [
      "Caribbean-style island setting in Safaga",
      "Hotel transfer (to and from)",
      "Two snorkeling stops, equipment included",
      "Fishing and glass boat on the same trip",
      "Dolphin watching (wildlife sightings cannot be guaranteed)",
      "Island visit with lunch and soft drinks included"
    ],
    itinerary: [
      "Hotel pickup (time confirmed at booking).",
      "Transfer and departure by boat.",
      "First Snorkeling Stop — explore the underwater scenery.",
      "Second Snorkeling Stop — another stop in the water.",
      "Fishing and glass boat time.",
      "Dolphin watching.",
      "Visit the island, with lunch and soft drinks.",
      "Return to your hotel (program runs until about 5:00 pm)."
    ],
    pickup: "Hotel transfer included; program hours 8:00 am — 5:00 pm.",
    bring: "Swimwear, towel, sunscreen, hat, and a light layer for the boat.",
    faq: [
      { q: "Will we see dolphins?", a: "Dolphin watching is part of the program, but wildlife sightings cannot be guaranteed." },
      { q: "Is snorkeling equipment included?", a: "Yes." }
    ],
    bookingNote: "Want snorkeling, fishing and the island in a single day? Message Express Safari on WhatsApp to reserve Bianca Island."
  },
  {
    slug: "eden-island",
    name: "Eden Island",
    category: "sea",
    price: "85€",
    timing: "Daily · 8:30am - 4:30pm · Full day",
    summary: "Indulge in a premium island getaway on Eden Island (Giftun Island) with wooden pergolas, tranquil swimming shallows, two snorkeling stops and buffet lunch.",
    heroText: "Indulge in a premium island getaway on Eden Island (Giftun Island). Enjoy chic wooden pergolas, tranquil crystal-clear swimming shallows, and relaxing beach lounges.",
    image: "assets/sea&islands/eden.png",
    overview: [
      "Indulge in a premium island getaway on Eden Island (Giftun Island). Enjoy chic wooden pergolas, tranquil crystal-clear swimming shallows, and relaxing beach lounges. Includes a scenic boat cruise, two prime reef snorkeling stops with gear, and a delicious lunch buffet."
    ],
    highlights: [
      "Comfortable boat cruise to Eden Island",
      "Dedicated time on Eden Island beach with sunshade access",
      "Two guided snorkeling stops at pristine coral reefs",
      "Snorkeling equipment (masks, snorkels, fins) included",
      "Open buffet lunch & soft drinks included",
      "Hotel pickup and drop-off in Hurghada"
    ],
    pickup: "Daily from 8:30 AM to approx. 4:30 PM. Round-trip hotel transfers included.",
    bring: "Bring beach attire, sunscreen, sunglasses, and beach towel. Perfect for couples and groups seeking a relaxed beach club vibe.",
    bookingNote: "All programs include transfer from and to hotel! Private trips available on request."
  },
  {
    slug: "ozirea-island",
    name: "Ozirea Island",
    category: "sea",
    price: "75€",
    timing: "Daily · 8:30am - 4:30pm · Full day",
    summary: "Experience the peaceful shores of Ozirea Island with two coral reef snorkeling sessions, lunch and soft drinks on board.",
    heroText: "Experience the peaceful shores of Ozirea Island. Sail out onto the Red Sea, stop at two stunning coral gardens teeming with tropical fish, and enjoy leisurely hours on the island's idyllic sandbars.",
    image: "assets/sea&islands/ozirea.png",
    overview: [
      "Experience the peaceful shores of Ozirea Island. Sail out onto the Red Sea, stop at two stunning coral gardens teeming with tropical fish, and enjoy leisurely hours on the island's idyllic sandbars."
    ],
    highlights: [
      "Full-day boat cruise to Ozirea Island",
      "Two snorkeling sessions at offshore reefs",
      "Complete snorkeling gear included",
      "Lunch and soft drinks served on board",
      "Island visit & swimming time",
      "Round-trip hotel transfers included"
    ],
    pickup: "Operates daily from 8:30 AM to 4:30 PM with hotel transfers included.",
    bring: "Perfect for beach lovers looking to relax on soft sands and swim in calm, crystal-clear shallows.",
    bookingNote: "All programs include transfer from and to hotel! Private trips available on request."
  },

  // ---------- ADVENTURE & SAFARI ----------
  {
    slug: "quad-safari-3h",
    name: "Quad Safari \"3h\"",
    detailTitle: "Quad Safari — 3 Hours",
    category: "safari",
    price: "23€",
    timing: "3 hours, daily · 8:30 am or 1:30 pm · Hotel transfer included",
    summary: "A short quad adventure, 25 km through the desert to a Bedouin village and 25 km back, on a quad of your own.",
    heroText: "Your own quad, the open desert, and a Bedouin village at the end of the track.",
    image: "assets/safari/img_14.jpg",
    detailSubtitle: "Quad Safari — 3 Hours — Desert, Bedouin village, back by quad",
    overview: [
      "This is the shorter quad program: a 25 km ride through the desert to a Bedouin village, then 25 km back the same way by quad. Everybody gets their own quad, so you ride rather than sit behind someone.",
      "At the village, a camel ride, shisha and tea are available. There is no sunset, dinner or show in this version; those belong to the 5-hour program.",
      "Choose it when you want the quad ride and the village without committing an evening."
    ],
    highlights: [
      "Hotel transfer (to and from)",
      "Own quad for every guest",
      "25 km through the desert to a Bedouin village and 25 km back",
      "Bedouin village visit",
      "Camel ride, shisha and tea available",
      "Morning or afternoon start"
    ],
    itinerary: [
      "Hotel pickup (time confirmed at booking).",
      "Transfer to the quad station.",
      "Quad safari, 25 km through the desert to the Bedouin village.",
      "Time at the village: camel ride, shisha and tea available.",
      "Quad back, 25 km through the desert.",
      "Return to your hotel."
    ],
    notIncluded: [
      "Camel ride, shisha and tea are listed as \"available\"."
    ],
    pickup: "Pickup for the 8:30 am or 1:30 pm program.",
    bring: "Sunglasses, a scarf or buff for dust, closed shoes and sunscreen.",
    faq: [
      { q: "Does everyone get a quad?", a: "Yes, each person has their own." },
      { q: "How far is the ride?", a: "25 km each way." },
      { q: "Is dinner included?", a: "No, that is part of the 5-hour program." }
    ],
    bookingNote: "Message Express Safari on WhatsApp to book your quad ride."
  },
  {
    slug: "quad-safari-5h",
    name: "Quad Safari (5 Hours)",
    detailTitle: "Quad Safari — 5 Hours",
    category: "safari",
    price: "28€",
    timing: "1:30 pm — 8:00 pm, daily · Dinner and soft drinks included",
    summary: "Your own quad across 25 km of desert to a Bedouin village, then sunset, dinner, a dancing show and stargazing.",
    heroText: "Ride out by quad, watch the sunset, stay for the stars.",
    image: "assets/safari/safari5h.jpeg",
    detailSubtitle: "Quad Safari — 5 Hours — The full quad evening",
    overview: [
      "This is the quad safari with the evening built in. You ride your own quad 25 km through the desert to a Bedouin village, with a camel ride, shisha and tea available there.",
      "Then the day turns: sunset, dinner with a dancing show, and stargazing through a telescope. You ride the 25 km back across the desert by quad.",
      "Compared with the 3-hour version, this one adds the sunset, dinner, show and stars."
    ],
    highlights: [
      "Hotel transfer (to and from)",
      "Own quad for every guest (25 km each way)",
      "Bedouin village visit",
      "Sunset watching",
      "Dinner, soft drinks and dancing show",
      "Stars through a telescope",
      "Camel ride, shisha and tea available"
    ],
    itinerary: [
      "Hotel pickup (time confirmed at booking).",
      "Transfer to the quad station.",
      "Quad safari, 25 km through the desert to the Bedouin village.",
      "Camel ride, shisha and tea available at the village.",
      "Sunset.",
      "Dinner and dancing show.",
      "Watch the stars through a telescope.",
      "Quad back, 25 km through the desert.",
      "Return to your hotel (around 8:00 pm)."
    ],
    notIncluded: [
      "Camel ride, shisha and tea are listed as \"available\"."
    ],
    pickup: "Program 1:30 — 8:00 pm.",
    bring: "A scarf or buff, sunglasses, closed shoes and a warm layer for the evening.",
    faq: [
      { q: "What do I get beyond the 3-hour tour?", a: "Sunset, dinner, dancing show and stargazing." },
      { q: "Is dinner included?", a: "Yes, with soft drinks." }
    ],
    bookingNote: "Message Express Safari on WhatsApp to book the quad evening."
  },
  {
    slug: "family-safari-3h",
    name: "Family Safari \"3h\"",
    category: "safari",
    price: "23€",
    timing: "Daily · 8:30am or 1:30pm · 3 hours",
    summary: "Family-friendly desert quad adventure to a Bedouin village, with camel riding, Bedouin tea, and return ride.",
    heroText: "Family-friendly desert quad adventure to a Bedouin village, with camel riding, Bedouin tea, and return ride.",
    image: "assets/safari/super safari.png",
    overview: [
      "Designed especially for families and small groups seeking a comfortable daytime desert adventure. Drive through scenic Red Sea desert trails to an authentic Bedouin village. Discover Bedouin lifestyle and traditions, enjoy camel riding, taste freshly brewed Bedouin tea, and relax before driving back through the desert."
    ],
    highlights: [
      "Individual vehicle / quad bike for each participant",
      "25 km desert safari trail to Bedouin village",
      "Camel ride, Shisha, and traditional tea available",
      "25 km desert return journey",
      "Hotel transfer from and to your hotel"
    ],
    pickup: "Runs daily at 8:30 AM or 1:30 PM (approx. 3 hours total program). Round-trip hotel transfers included.",
    bring: "Suitable for families. Bring sunglasses, dust scarf, and comfortable outdoor footwear. All safety gear and instructions provided.",
    bookingNote: "Private family departures are available on request!"
  },
  {
    slug: "family-safari-5h",
    name: "Family Safari (5 Hours)",
    category: "safari",
    price: "28€",
    timing: "Daily · 1:30pm - 8:00pm · 5 hours",
    summary: "A complete 5-hour afternoon desert excursion with quad bikes, Bedouin village visit, camel ride, dinner show, and stargazing.",
    heroText: "A complete 5-hour afternoon desert excursion with quad bikes, Bedouin village visit, camel ride, dinner show, and stargazing.",
    image: "assets/safari/party.png",
    overview: [
      "Designed for families and groups, this 5-hour desert safari combines quad riding through stunning mountain valleys with Bedouin hospitality. Ride 25 km to the Bedouin settlement, meet the locals, try a camel ride, watch the sun set over the desert hills, enjoy dinner and an oriental folklore show, and gaze through an astronomical telescope at night."
    ],
    highlights: [
      "Individual quad bike for each participant",
      "25 km quad safari to Bedouin village & 25 km return",
      "Camel ride, Shisha, and traditional tea",
      "Sunset viewing over desert dunes",
      "Dinner and oriental dancing show",
      "Telescope night stargazing",
      "Dinner and soft drinks included",
      "Round-trip hotel pickup and drop-off"
    ],
    pickup: "Daily from 1:30 PM to 8:00 PM (approx. 5 hours active program). Round-trip hotel transfers are included.",
    bring: "Wear comfortable shoes and bring sunglasses and a scarf for the quad ride. All safety gear and instructions are provided by our experienced guides.",
    bookingNote: "All programs include transfer from and to hotel! We can make all trips private for your family."
  },
  {
    slug: "sahara-park",
    aliases: ["super-safari", "jeep-safari"],
    name: "Jeep Safari",
    detailTitle: "Sahara Park / Super Safari",
    category: "safari",
    price: "38€",
    timing: "6.5 hours, 1:30 pm — 8:00 pm · Dinner and soft drinks included",
    summary: "Drive a quad, then a buggy, then take a jeep to the Bedouin village for sunset, dinner, a show and stargazing.",
    heroText: "Quad, buggy and jeep in a single desert evening.",
    image: "assets/safari/img_15.jpg",
    detailSubtitle: "Sahara Park / Super Safari — Three vehicles, one evening",
    overview: [
      "The Super Safari is the longest desert program, and the only one that mixes vehicles: your own quad for 45 minutes of driving, a spider car (buggy) for 25 minutes, and a jeep to the Bedouin village.",
      "After the ride come the evening features: sunset, dinner with a dancing show, and stargazing through a telescope. You go back by jeep.",
      "It suits guests who want variety and a full evening rather than one type of ride."
    ],
    highlights: [
      "Hotel transfer (to and from)",
      "Own quad (45 minutes of driving)",
      "Spider car (buggy) drive (25 minutes)",
      "Jeep to the Bedouin village and back",
      "Sunset",
      "Dinner and soft drinks",
      "Dancing show",
      "Stargazing through a telescope"
    ],
    itinerary: [
      "Hotel pickup (time confirmed at booking).",
      "Transfer to Sahara Park.",
      "Quad, 45 minutes of driving.",
      "Spider car (buggy), 25 minutes.",
      "Jeep to the Bedouin village.",
      "Sunset.",
      "Dinner and dancing show.",
      "Stargazing through a telescope.",
      "Return by jeep.",
      "Return to your hotel (around 8:00 pm)."
    ],
    pickup: "Program 1:30 — 8:00 pm (6.5 hours).",
    bring: "Scarf or buff, sunglasses, closed shoes and a warm layer.",
    faq: [
      { q: "How is it different from the Quad Safari?", a: "It adds a buggy drive and uses a jeep to reach the village and return." },
      { q: "How long do I drive the quad?", a: "45 minutes." },
      { q: "Is dinner included?", a: "Yes, with soft drinks." }
    ],
    bookingNote: "Message Express Safari on WhatsApp to book the Super Safari."
  },
  {
    slug: "horse-or-camel-riding",
    aliases: ["horse-camel-riding"],
    name: "Horse Riding",
    category: "safari",
    price: "from 28€",
    timing: "Open daily 9:00 am — 5:00 pm · Hotel transfer included",
    summary: "Choose a one- or two-hour horse ride through the desert or through the desert and along the beach.",
    heroText: "Ride through the desert, or take it to the beach.",
    image: "assets/safari/horse.jpg",
    detailSubtitle: "Horse Riding — One hour or two, desert or beach",
    overview: [
      "Enjoy a horse ride through the desert, or through the desert and at the beach. You choose a one-hour or two-hour ride.",
      "Rides run daily within opening hours of 9:00 am to 5:00 pm.",
      "It is a calm, flexible activity that fits between other plans."
    ],
    highlights: [
      "Hotel transfer (to and from)",
      "1-hour or 2-hour options",
      "Ride through the desert",
      "Ride through the desert and at the beach",
      "Daily, 9:00 am — 5:00 pm"
    ],
    itinerary: [
      "Hotel pickup (time confirmed at booking).",
      "Transfer to the stables.",
      "Horse ride, one or two hours, through the desert or the desert and beach.",
      "Return to your hotel."
    ],
    pickup: "Opening hours 9:00 am — 5:00 pm.",
    bring: "Long trousers, closed shoes, sunscreen and a hat.",
    faq: [
      { q: "How long are the rides?", a: "One or two hours." },
      { q: "Where do we ride?", a: "Through the desert, or the desert and the beach." }
    ],
    bookingNote: "Message Express Safari on WhatsApp to book your ride."
  },

  // ---------- SIGHTSEEING ----------
  {
    slug: "cairo-big-bus",
    aliases: ["cairo-mini-van"],
    name: "Cairo Day Trip",
    category: "sightseeing",
    price: "from 65€",
    timing: "Selected days · 1:30am - 11:00pm · Full day",
    summary: "Visit the Giza Pyramids, Great Sphinx and Egyptian Museum with a licensed Egyptologist guide and lunch. Big Bus 65€ · Mini Van 78€.",
    heroText: "Travel from Hurghada to Cairo to visit the Giza Pyramids, Great Sphinx and Egyptian Museum in Tahrir Square. Choose Big Bus (65 €) or Mini Van (78 €).",
    image: "assets/cairo&luxor/img_22.jpg",
    overview: [
      "Visit the Giza Pyramids and Great Sphinx and explore the Egyptian Museum in Tahrir Square on a full-day trip from Hurghada.",
      "Choose an air-conditioned Big Bus (65 €) or a smaller Mini Van (78 €). A licensed Egyptologist guide, lunch and hotel transfer are included."
    ],
    highlights: [
      "Visit the Giza Pyramids and Great Sphinx",
      "Explore the Egyptian Museum in Tahrir Square",
      "Licensed Egyptologist guide and lunch",
      "Choose transport: Big Bus (65 €) or Mini Van (78 €)",
      "Hotel transfer included"
    ],
    pickup: "Selected days · 1:30 am — 11:00 pm (Full day). Hotel transfer included.",
    bring: "Comfortable shoes, sun protection, a light layer for the bus, and water.",
    faq: [
      { q: "What transport options are available?", a: "Big Bus (65 €) or Mini Van (78 €)." },
      { q: "Can it be private?", a: "Express Safari says trips can be arranged privately. Ask whether a private Cairo option is available." }
    ],
    bookingNote: "Message Express Safari on WhatsApp to choose Big Bus or Mini Van and book your Cairo trip."
  },
  {
    slug: "cairo-new-museum",
    name: "Cairo Museum Upgrade",
    category: "sightseeing",
    price: "+25€",
    timing: "Museum add-on · +25 € · Cairo day trip",
    summary: "Add a museum visit to your Cairo day trip: choose the Grand Egyptian Museum (GEM) or the National Museum of Egyptian Civilization (NMEC).",
    heroText: "Add a museum visit to your Cairo day trip. Choose the Grand Egyptian Museum (GEM) or the National Museum of Egyptian Civilization (NMEC).",
    image: "assets/cairo&luxor/new mus (7).jpg",
    detailImage: "assets/cairo&luxor/new mus (1).jpg",
    detailSubtitle: "Choose your Cairo museum upgrade",
    overview: [
      "Make more room for Egypt's history during your Cairo day trip with a visit to one of two museums. Choose the Grand Egyptian Museum (GEM) for its monumental Grand Hall and galleries, or the National Museum of Egyptian Civilization (NMEC), home to the Royal Mummies display. The museum visit is an add-on to the Cairo trip; ask us which option is available for your travel date."
    ],
    highlights: [
      "Choose either the Grand Egyptian Museum or NMEC",
      "Museum entry supplement (+25 €) and guided visit",
      "GEM option includes its Grand Hall and galleries",
      "NMEC option includes the Royal Mummies display",
      "Added to your Cairo day-trip itinerary"
    ],
    pickup: "This is an add-on for the Cairo Big Bus or Mini Van day trip, not a separate transfer. Confirm your preferred museum and its availability when booking.",
    bring: "Choose one museum for your Cairo itinerary: GEM or NMEC. Ask us to confirm the available option for your date.",
    bookingNote: "All programs include transfer from and to hotel! Private trips available on request."
  },
  {
    slug: "luxor-queen-big-bus",
    aliases: ["luxor-queen"],
    name: "Luxor Day Trip Queens",
    category: "sightseeing",
    price: "from 65€",
    timing: "Sun, Tue, Thu · 4:30 am — 11:30 pm · By bus",
    summary: "Visit Karnak, the Colossi of Memnon, Hatshepsut's temple and the Valley of the Queens, with a guide and lunch. Big Bus 65€ · Mini Van 78€.",
    heroText: "Step into the story of ancient Thebes in a single long day.",
    image: "assets/cairo&luxor/luxor.jpeg",
    detailImage: "assets/cairo&luxor/luxor.jpeg",
    detailSubtitle: "Luxor 1 Day by Bus — Queens, with a guide in your language",
    overview: [
      "This is a long one-day trip to Luxor from Hurghada by bus, running on Sundays, Tuesdays and Thursdays. The day leaves at 4:30 am and returns at 11:30 pm, so it is a full day with a very early start and late finish.",
      "Visit Karnak Temple, the Colossi of Memnon, Hatshepsut's temple and the Valley of the Queens. Entry fees, a guide in your language and lunch are included."
    ],
    highlights: [
      "Karnak Temple",
      "Colossi of Memnon",
      "Temple of Hatshepsut",
      "Valley of the Queens",
      "Big Bus — 65 € | Mini Van — 78 €",
      "Entries, guide in your language and lunch included"
    ],
    itinerary: [
      "Early pickup (4:30 am program start; time confirmed at booking).",
      "Bus transfer to Luxor.",
      "Karnak Temple.",
      "Colossi of Memnon.",
      "Temple of Hatshepsut.",
      "Valley of the Queens.",
      "Lunch.",
      "Bus return to Hurghada (program ends around 11:30 pm)."
    ],
    pickup: "Program 4:30 am — 11:30 pm on Sundays, Tuesdays and Thursdays.",
    bring: "Comfortable walking shoes, a hat, sunscreen, water, and a light layer for the early morning.",
    faq: [
      { q: "Which days does it run?", a: "Sunday, Tuesday and Thursday." },
      { q: "Which transport options are available?", a: "Big Bus (65 €) or Mini Van (78 €)." },
      { q: "How long is the day?", a: "From 4:30 am to 11:30 pm." }
    ],
    bookingNote: "Message Express Safari on WhatsApp to choose Big Bus or Mini Van and book your day."
  },
  {
    slug: "luxor-king-valley",
    name: "Luxor King Valley",
    category: "sightseeing",
    price: "from 70€",
    timing: "Sun, Tue, Thu · 4:30 am — 10:30 pm · By bus",
    summary: "Visit Karnak, the Colossi of Memnon, Hatshepsut's temple and the Valley of the Kings, with a guide and lunch. Big Bus 70€ · Mini Van 83€.",
    heroText: "Step into the story of ancient Thebes in a single long day — featuring the Valley of the Kings.",
    image: "assets/cairo&luxor/king.webp",
    detailSubtitle: "Luxor 1 Day — Valley of the Kings (+5 € over Queens)",
    overview: [
      "This is a long one-day trip to Luxor from Hurghada running on Sundays, Tuesdays and Thursdays. Visit Karnak Temple, the Colossi of Memnon, Hatshepsut's temple and the Valley of the Kings.",
      "Entry fees, a guide in your language and lunch are included. Choose Big Bus (70 €) or Mini Van (83 €)."
    ],
    highlights: [
      "Karnak Temple",
      "Colossi of Memnon",
      "Temple of Hatshepsut",
      "Valley of the Kings (+5 € supplement over Queens)",
      "Big Bus — 70 € | Mini Van — 83 €",
      "Entries, guide in your language and lunch included"
    ],
    itinerary: [
      "Early pickup (4:30 am program start; time confirmed at booking).",
      "Bus transfer to Luxor.",
      "Karnak Temple.",
      "Colossi of Memnon.",
      "Temple of Hatshepsut.",
      "Valley of the Kings.",
      "Lunch.",
      "Bus return to Hurghada (program ends around 10:30—11:30 pm)."
    ],
    pickup: "Program 4:30 am — 10:30 pm on Sundays, Tuesdays and Thursdays.",
    bring: "Comfortable walking shoes, a hat, sunscreen, water, and a light layer for the early morning.",
    faq: [
      { q: "Which days does it run?", a: "Sunday, Tuesday and Thursday." },
      { q: "Which valley do I visit?", a: "The Valley of the Kings." },
      { q: "Which transport options are available?", a: "Big Bus (70 €) or Mini Van (83 €)." }
    ],
    bookingNote: "Message Express Safari on WhatsApp to choose Big Bus or Mini Van and book your Valley of the Kings trip."
  },
  {
    slug: "nile-cruise",
    name: "Nile Cruise",
    detailTitle: "Nile Cruise from Luxor (4 or 5 days)",
    category: "sightseeing",
    price: "580€",
    timing: "4 or 5 days · 5:00 am pickup on day 1 · Hotel transfer included",
    summary: "Sail from Luxor to Aswan with temple visits, meals and cabin on board, then return to Hurghada by train and bus.",
    heroText: "Four days, one floating hotel, and Egypt's temples along the river.",
    image: "assets/cairo&luxor/img_24.jpg",
    detailSubtitle: "Nile Cruise from Luxor — Four days of temples, with an optional Abu Simbel day",
    overview: [
      "This is a four-day Nile cruise that starts in Luxor and passes the temples at Esna, Edfu and Kom Ombo on the way to Aswan. Food and a single or double room on board are included, and every entry fee is covered except Abu Simbel.",
      "Day one is a full Luxor sightseeing day, from Karnak Temple to the Valley of the Kings, before you check in to the ship. The final day finishes with a museum visit and Elephant Island in Aswan.",
      "You can end the program on day four or stay one more night on the boat for a fifth day at Abu Simbel. Express Safari states it can arrange all trips privately."
    ],
    highlights: [
      "Karnak Temple, Hatshepsut Temple, Valley of the Kings and the Colossi of Memnon on day one",
      "Lunch with a view over the Nile, Luxor Temple and Karnak Temple",
      "Esna Temple, Edfu Temple and Kom Ombo",
      "Museum and Elephant Island in Aswan",
      "Food and single or double room on board",
      "All entries included except Abu Simbel (optional 5th day)"
    ],
    itinerary: [
      "Day 1 — Luxor: 5:00 am pickup and transfer to Luxor. Visit Karnak Temple, cross the Nile to the west bank, lunch with a view over the Nile, Luxor Temple, Hatshepsut Temple, the Valley of the Kings and Colossi of Memnon, then check in to the Nile cruise.",
      "Day 2 — Esna: Sail from Luxor to Esna. Visit Esna Temple. Lunch on the boat. Afternoon city tour in Esna.",
      "Day 3 — Edfu: Visit Edfu Temple. Lunch on the ship. City tour in Edfu.",
      "Day 4 — Kom Ombo & Aswan: City tour. Lunch on the ship, then continue to Aswan. Visit the museum and Elephant Island. Return to Hurghada by train to Luxor, then by bus to Hurghada.",
      "Optional Day 5 — Abu Simbel: Stay one more night on the boat. Day 5: see Abu Simbel (entry not included), then return to Hurghada by train to Luxor and bus to Hurghada."
    ],
    notIncluded: [
      "Entry to Abu Simbel (5th-day option)",
      "Drinks"
    ],
    pickup: "Day 1 pickup is at 5:00 am from your hotel in Hurghada, with transfer to Luxor. The return is by train to Luxor and bus to Hurghada.",
    bring: "Comfortable walking shoes, sun protection, a light layer, and money for drinks, which are not included.",
    faq: [
      { q: "How long is it?", a: "4 days, or 5 with the Abu Simbel option." },
      { q: "Is food included?", a: "Yes, food on board and lunches as listed." },
      { q: "Are drinks included?", a: "No." },
      { q: "Is Abu Simbel included?", a: "No, entry is not included and it is only on the 5-day option." },
      { q: "Can it be private?", a: "Express Safari states all trips can be private." }
    ],
    bookingNote: "Message Express Safari on WhatsApp to plan your Nile cruise, with or without Abu Simbel."
  },

  // ---------- OTHER ENTERTAINMENT ----------
  {
    slug: "aquarium",
    name: "Aquarium",
    category: "entertainment",
    price: "41€",
    timing: "Daily · Flexible departures · Approx. 3 hours",
    summary: "Step into the underwater world at Hurghada Grand Aquarium with underwater glass tunnels, mini zoo, rainforest and fossil exhibit.",
    heroText: "Step into the underwater world at Hurghada Grand Aquarium, often called the 'Red Sea in Glass'. Walk through stunning underwater glass tunnels surrounded by sharks, stingrays, and giant sea turtles.",
    image: "assets/others/aquariom (1).png",
    overview: [
      "Step into the underwater world at Hurghada Grand Aquarium, often called the 'Red Sea in Glass'. Walk through stunning underwater glass tunnels surrounded by sharks, stingrays, and giant sea turtles. Also features a mini zoo, rainforest zone, and fossil museum showing prehistoric whale skeletons."
    ],
    highlights: [
      "Entrance ticket to Hurghada Grand Aquarium",
      "Access to underwater viewing tunnel and mega tanks",
      "Access to mini-zoo, rainforest park & fossil exhibit",
      "Round-trip transfer from and to your hotel"
    ],
    pickup: "Open daily with flexible morning or afternoon departure times. Approx. 2.5 to 3 hours total experience.",
    bring: "Great for families with children, photography lovers, and visitors who want to see Red Sea marine life up close without getting wet.",
    bookingNote: "All programs include transfer from and to hotel! Private trips available on request."
  },
  {
    slug: "aquapark",
    name: "Aqua Park (50 Waterslides)",
    detailTitle: "Aqua Park",
    category: "entertainment",
    price: "75€",
    timing: "Daily, 9:00 am — 6:30 pm · Hotel transfer included",
    summary: "A day at the Aqua Park with 50 different waterslides, plus lunch and soft drinks with the meal.",
    heroText: "Fifty waterslides and a whole day to use them.",
    image: "assets/others/img_25.jpg",
    detailSubtitle: "Aqua Park — 50 waterslides in one day",
    overview: [
      "This is a full day at an Aqua Park with 50 different waterslides. The transfer takes about 30 minutes, and the program runs daily from 9:00 am to 6:30 pm.",
      "Lunch is included, with soft drinks served during lunch.",
      "It suits families and groups looking for a land-based day out with plenty to do."
    ],
    highlights: [
      "50 different waterslides",
      "A full day, 9:00 am — 6:30 pm",
      "30-minute hotel transfer",
      "Lunch included",
      "Soft drinks during lunch"
    ],
    itinerary: [
      "Hotel pickup (time confirmed at booking).",
      "Transfer to the Aqua Park, about 30 minutes.",
      "A day of waterslides.",
      "Lunch with soft drinks.",
      "Return to your hotel."
    ],
    pickup: "Program 9:00 am — 6:30 pm with a 30-minute transfer.",
    bring: "Swimwear, towel, sunscreen and sandals.",
    faq: [
      { q: "How many slides?", a: "50 different waterslides." },
      { q: "Is lunch included?", a: "Yes, with soft drinks during lunch." }
    ],
    bookingNote: "Message Express Safari on WhatsApp to book your Aqua Park day."
  },
  {
    slug: "mini-egypt",
    name: "Mini Egypt",
    category: "entertainment",
    price: "28€",
    timing: "Daily · Morning or afternoon · Approx. 3 hours",
    summary: "Tour Egypt's greatest historical and modern monuments in 1:25 scale at Mini Egypt Park in Makadi Bay, with round-trip hotel transfers.",
    heroText: "Tour all of Egypt's greatest historical and modern monuments in a single afternoon at Mini Egypt Park in Makadi Bay.",
    image: "assets/others/mini.jpg",
    overview: [
      "Tour all of Egypt's greatest historical and modern monuments in a single afternoon at Mini Egypt Park in Makadi Bay. Stroll among meticulously crafted miniature replicas (1:25 scale) of the Giza Pyramids, Luxor and Karnak Temples, Abu Simbel, Alexandria Lighthouse, Suez Canal, and Cairo Tower."
    ],
    highlights: [
      "Entry ticket to Mini Egypt Park in Makadi Bay",
      "Walk among 1:25 scale replicas of Egypt's wonders",
      "Pyramids, Luxor, Abu Simbel & Alexandria monuments",
      "Informative historical plaques and photo points",
      "Round-trip hotel transfers included"
    ],
    pickup: "Daily departures available in the morning or late afternoon when temperatures are milder.",
    bring: "Fun educational visit for families and kids, and great photography opportunities with scale models.",
    bookingNote: "All programs include transfer from and to hotel! Private trips available on request."
  },
  {
    slug: "dolphin-show",
    name: "Dolphin Show",
    category: "entertainment",
    price: "17€",
    timing: "1 hour · 9:00 am or 1:30 pm pickup · Hotel transfer included",
    summary: "Enjoy a one-hour show with dolphins and walrus, with optional dolphin swimming and photos available.",
    heroText: "An hour with dolphins and walrus, in the front row.",
    image: "assets/others/images (3).jpg",
    detailImage: "assets/others/images (3).jpg",
    detailSubtitle: "Dolphin Show — One hour, dolphins and walrus",
    overview: [
      "This is a one-hour show featuring dolphins and walrus. It is a short, easy outing with a morning or afternoon pickup.",
      "If you want more, extras are available: swimming in the pool with the dolphins and pictures with the dolphins.",
      "It works well as a short activity on a day when a long boat trip is not what you want."
    ],
    highlights: [
      "Hotel transfer (to and from)",
      "One-hour show with dolphins and walrus",
      "Morning (9:00 am) or afternoon (1:30 pm) pickup",
      "Optional extra: swimming in the pool with dolphins",
      "Optional extra: pictures with dolphins"
    ],
    itinerary: [
      "Hotel pickup at 9:00 am or 1:30 pm.",
      "Transfer to the show.",
      "Enjoy the one-hour dolphin and walrus show.",
      "Return to your hotel."
    ],
    notIncluded: [
      "Swimming in the pool with dolphins (optional extra)",
      "Pictures with dolphins (optional extra)"
    ],
    pickup: "Pickup at 9:00 am or 1:30 pm.",
    bring: "Swimwear and a towel if you plan to book the pool swim.",
    faq: [
      { q: "How long is the show?", a: "One hour." },
      { q: "Can I take pictures with them?", a: "Pictures with the dolphins are listed as an extra." }
    ],
    bookingNote: "Message Express Safari on WhatsApp to book the Dolphin Show and add your extras."
  },

  // ---------- PRIVATE TRIPS ----------
  {
    slug: "secret-village-mountain-spring-safari",
    aliases: ["secret-village"],
    name: "Secret Village Safari",
    detailTitle: "Secret Village Mountain Spring Safari",
    category: "private",
    price: "Price on request",
    timing: "Daily on request · Approx. 5 hours · Private",
    summary: "Private 4x4 Jeep mountain safari into hidden Red Sea canyons to discover a secluded mountain village and natural water spring.",
    heroText: "Venture off the beaten track deep into the Red Sea mountain ranges to discover a secluded mountain village and a rare natural freshwater spring emerging from ancient rock formations.",
    image: "assets/Secret Villiage/WhatsApp Image 2026-07-13 at 7.09.36 PM (1).jpeg",
    detailImage: "assets/Secret Villiage/WhatsApp Image 2026-07-13 at 7.09.36 PM (1).jpeg",
    overview: [
      "Venture off the beaten track deep into the Red Sea mountain ranges to discover a secluded mountain village and a rare natural freshwater spring emerging from ancient rock formations. Experience authentic untouched Bedouin traditions far from tourist crowds."
    ],
    highlights: [
      "4x4 Jeep transport into secluded desert canyon routes",
      "Visit to the hidden mountain village and natural water spring",
      "Authentic Bedouin tea and cultural introduction",
      "Scenic mountain viewpoints and photo stops",
      "Round-trip hotel transfers included"
    ],
    pickup: "Available on private request daily with morning or afternoon departures.",
    bring: "Wear sturdy walking or sports shoes, comfortable outdoor clothing, and bring a camera for stunning untouched desert landscape shots.",
    bookingNote: "All programs include transfer from and to hotel! Private trips available on request."
  },
  {
    slug: "luxor-hot-balloon",
    name: "Luxor Hot Balloon",
    category: "private",
    price: "Price on request",
    timing: "1 or 2 days · 1 day is private only",
    summary: "Add a hot-air balloon flight to a Luxor trip, as a private one-day outing or a two-day program with an overnight stay.",
    heroText: "See Luxor from above at sunrise.",
    image: "assets/cairo&luxor/Dawn Balloons Over Desert Valley.png",
    detailSubtitle: "Luxor Hot Balloon — A sunrise flight, in one or two days",
    overview: [
      "This program adds a hot-air balloon ride to a trip to Luxor, in two formats. The one-day version is private only. The two-day version starts with the usual one-day Luxor tour, then an overnight stay before the balloon.",
      "The balloon ride comes early on the final morning, with arrival back in Hurghada around noon.",
      "The two-day version gives you a full Luxor sightseeing day plus a relaxed evening and a rested start to the balloon."
    ],
    highlights: [
      "Hot-air balloon ride over Luxor",
      "1-day option, private only",
      "2-day option with the usual 1-day Luxor tour and overnight hotel stay",
      "Dinner at the hotel, or BBQ if you choose (2-day)",
      "Return to Hurghada around noon"
    ],
    itinerary: [
      "1-Day (private only): Hotel pickup, drive to Luxor, hot-air balloon at 5:00 am, return to Hurghada around noon.",
      "2-Day — Day 1: The usual one-day Luxor tour, dinner at the hotel or BBQ, overnight stay at the hotel.",
      "2-Day — Day 2: Starts at 4:00 am, hot-air balloon, return to Hurghada around noon."
    ],
    pickup: "1-day: pickup time to be confirmed (midnight is likely). 2-day: day 1 as per the usual Luxor tour; day 2 starts at 4:00 am. Return to Hurghada around noon.",
    bring: "Warm clothes for the early morning, comfortable shoes, a camera.",
    faq: [
      { q: "Can I book the 1-day option without a private trip?", a: "The sheet says only private is available." },
      { q: "What time is the balloon?", a: "5:00 am on the 1-day program; the 2-day program starts at 4:00 am on day 2." },
      { q: "When do we get back?", a: "Around noon." }
    ],
    bookingNote: "Message Express Safari on WhatsApp to arrange your balloon morning."
  },
  {
    slug: "abu-simbel",
    name: "Abu Simbel",
    category: "private",
    price: "Price on request",
    timing: "Private arrangement · Early morning flight/drive",
    summary: "Stand in awe before the colossal rock-cut temples of King Ramses II and Queen Nefertari at Abu Simbel on Lake Nasser, arranged privately.",
    heroText: "Stand in awe before one of humanity's greatest architectural wonders: the colossal rock-cut temples of King Ramses II and Queen Nefertari at Abu Simbel on Lake Nasser.",
    image: "assets/cairo&luxor/Abu Simbel Colossi Under Blue Skies.png",
    overview: [
      "Stand in awe before one of humanity's greatest architectural wonders: the colossal rock-cut temples of King Ramses II and Queen Nefertari at Abu Simbel on Lake Nasser. Saved from the rising waters of the Nile in a miraculous UNESCO rescue operation, these colossal 20-meter statues carved into mountain cliffs are an essential wonder of Egypt."
    ],
    highlights: [
      "Private round-trip air-conditioned transport",
      "Entry tickets to Great Temple of Ramses II and Temple of Hathor/Nefertari",
      "Professional Egyptologist guide explaining the history and UNESCO relocation",
      "Free time for photography and personal exploration",
      "Hotel / boat transfer included"
    ],
    pickup: "Arranged privately or as an extension to Nile Cruise and Aswan visits. Early morning departure to catch optimal lighting.",
    bring: "Bring your camera, sun protection, and passport. All trips can be booked as private luxury transfers.",
    bookingNote: "All programs include transfer from and to hotel! Private trips available on request."
  },
  {
    slug: "speedboat",
    name: "Speedboat",
    category: "private",
    price: "Price on request",
    timing: "Daily on request · 1 to 4 hours customizable",
    summary: "Rent a private modern speedboat with a dedicated captain exclusively for your group to visit dolphin lagoons, sandbanks or secluded reefs.",
    heroText: "Take control of your own day on the Red Sea! Rent a private, modern speedboat with a dedicated captain exclusively for you and your group.",
    image: "assets/sea&islands/20260218_101240(2).jpg",
    overview: [
      "Take control of your own day on the Red Sea! Rent a private, modern speedboat with a dedicated captain exclusively for you and your group. Zoom to secret dolphin spots, uninhabited sandbars, or secluded reef gardens at your own pace."
    ],
    highlights: [
      "Private speedboat exclusively for your party",
      "Professional licensed captain and fuel included",
      "Customizable itinerary: dolphin search, sandbanks, or reefs",
      "Snorkeling gear provided on board",
      "Complimentary soft drinks and mineral water",
      "Round-trip hotel transfers included"
    ],
    pickup: "Available daily with flexible departure times from morning until sunset. Choose your duration (1 to 4 hours).",
    bring: "Fast, private, and luxurious. Ideal for dolphin encounters, romantic sunset cruises, or family adventures.",
    bookingNote: "All programs include transfer from and to hotel! Private trips available on request."
  },
  {
    slug: "fishing",
    name: "Fishing Trip",
    detailTitle: "Fishing",
    category: "private",
    price: "Price on request",
    timing: "Daily, 8:30 am — 4:30 pm · Hotel transfer included",
    summary: "Spend the day on our boat fishing at two different places, with equipment, lunch and soft drinks included.",
    heroText: "A day on the water with a rod in your hands.",
    image: "assets/sea&islands/images (5).jpg",
    detailSubtitle: "Fishing — A full day on the boat, two fishing spots",
    overview: [
      "This is a fishing day on our boat, with two different places to fish. Fishing equipment is provided, so there is nothing to bring or hire.",
      "Lunch and soft drinks are included, and your hotel transfer is covered. It runs daily from 8:30 am to 4:30 pm.",
      "Catches cannot be guaranteed, so the pitch is the day itself: time on the water, two spots, and no equipment worries."
    ],
    highlights: [
      "Hotel transfer (to and from)",
      "Day on our boat",
      "Fishing at two different places",
      "Fishing equipment provided",
      "Lunch and soft drinks included"
    ],
    itinerary: [
      "Hotel pickup (time confirmed at booking).",
      "Transfer to the boat and departure.",
      "First fishing place.",
      "Lunch on the boat.",
      "Second fishing place.",
      "Return to your hotel (program runs until about 4:30 pm)."
    ],
    pickup: "Hotel transfer included; program hours 8:30 am — 4:30 pm.",
    bring: "Sun hat, sunscreen and sunglasses.",
    faq: [
      { q: "Is equipment provided?", a: "Yes." }
    ],
    bookingNote: "Message Express Safari on WhatsApp to book your fishing day."
  }
];

const categoryInfo = {
  sea: {
    title: "Sea, Sun & Islands",
    subtitle: "Red Sea boat trips, island days, parasailing and snorkeling stops around Hurghada, with hotel pick up and drop off included."
  },
  safari: {
    title: "Adventure & Safari",
    subtitle: "Quad and family safaris in the Eastern Desert, camel and horse riding, diving and the aquapark."
  },
  sightseeing: {
    title: "Sightseeing",
    subtitle: "Day trips from Hurghada to Cairo, Luxor, El Gouna and Alexandria, plus the Nile Cruise."
  },
  entertainment: {
    title: "Other Entertainment",
    subtitle: "Aquarium, Mini Egypt and dolphin show in Hurghada."
  },
  private: {
    title: "Private Trips",
    subtitle: "All trips and more are also available privately. Tell us what you would like to do and we will plan it with you."
  }
};

const whatsappLink = (name) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
  name === "a private trip"
    ? "Hello Express Safari, I would like to ask about a private trip."
    : name
      ? `Hello Express Safari, I would like to book ${name}. My preferred date is [date], for [number] participants. Could you please confirm availability and the total price?`
      : "Hello Express Safari, I would like to ask about your tours."
)}`;
