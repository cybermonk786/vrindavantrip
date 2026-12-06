export interface FAQItem {
  question: string;
  answer: string;
}

export interface TourPackage {
  id: string;
  slug: string;
  title: string;
  seoTitle: string;
  shortTitle: string;
  duration: string;
  vehicle: string;
  price: string;
  numericPrice: number;
  image: string;
  imageAlt: string;
  category: string;
  description: string;
  seoDescription: string;
  highlights: string[];
  inclusions: string[];
  itinerary: string[];
  faqs: FAQItem[];
}

export interface Destination {
  id: string;
  slug: string;
  name: string;
  location: string;
  image: string;
  imageAlt: string;
  description: string;
  longDescription: string;
  seoDescription: string;
  timings: string;
  bestTimeToVisit: string;
  highlights: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  publishedAt: string;
  publishedLabel: string;
  readTime: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  seoDescription: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const packagesData: TourPackage[] = [
  {
    id: "pkg-1",
    slug: "same-day-gokul-mathura-vrindavan",
    title: "Same Day Gokul, Mathura & Vrindavan Tour Package",
    seoTitle: "Same Day Gokul Mathura Vrindavan Tour",
    shortTitle: "Same Day Gokul & Mathura Tour",
    duration: "1 Day / 1 Night",
    vehicle: "Private AC Vehicle",
    price: "₹1,499",
    numericPrice: 1499,
    image:
      "https://images.unsplash.com/photo-1739329258654-98bc2b550432?auto=format&fit=crop&q=80&w=800",
    imageAlt:
      "Same Day Gokul, Mathura and Vrindavan pilgrimage tour package with private AC cab",
    category: "1 Day Packages",
    description:
      "Experience the divine essence of Lord Krishna's childhood abodes with our same-day private tour covering Gokul, Mathura birthplace temples, and sacred Vrindavan shrines.",
    seoDescription:
      "Book our Same Day Gokul, Mathura & Vrindavan tour package from ₹1,499. Includes private AC cab, Banke Bihari, Krishna Janmabhoomi & Prem Mandir.",
    highlights: [
      "Banke Bihari Temple",
      "Krishna Janmabhoomi",
      "Gokul Brahamand Ghat",
      "Prem Mandir Light Show",
    ],
    inclusions: [
      "Private AC Car (Sedan/SUV)",
      "Experienced Spiritual Driver",
      "All Tolls & Parking",
      "Sightseeing & Darshan Timing Guidance",
    ],
    itinerary: [
      "Morning pickup from Mathura Junction or hotel and visit Shri Krishna Janmabhoomi & Dwarkadhish Temple.",
      "Drive to Gokul to explore Raman Reti, Chaurasi Khamba, and Brahmand Ghat.",
      "Afternoon arrival in Vrindavan for Banke Bihari Temple and ISKCON Sri Krishna-Balaram Mandir.",
      "Evening visit to Prem Mandir for the illuminated fountain and temple darshan before drop-off.",
    ],
    faqs: [
      {
        question: "Can we cover Gokul, Mathura, and Vrindavan comfortably in one day?",
        answer:
          "Yes, with a dedicated private AC vehicle and an early morning start, our itinerary covers major temples across Gokul, Mathura, and Vrindavan in sync with afternoon temple closure timings.",
      },
      {
        question: "Are tolls and parking included in the Same Day package?",
        answer:
          "Yes, all state tolls, standard parking charges, and driver allowance are included in the starting package fare.",
      },
    ],
  },
  {
    id: "pkg-2",
    slug: "mathura-vrindavan-tour",
    title: "Mathura Vrindavan Tour Package",
    seoTitle: "Mathura Vrindavan 2-Day Tour Package",
    shortTitle: "Mathura Vrindavan 2-Day Tour",
    duration: "1 Night / 2 Days",
    vehicle: "Private AC Vehicle",
    price: "₹2,999",
    numericPrice: 2999,
    image:
      "https://images.unsplash.com/photo-1662376107358-21296a9234f1?auto=format&fit=crop&q=80&w=800",
    imageAlt:
      "Mathura and Vrindavan 2-day pilgrimage tour covering Vishram Ghat Yamuna Aarti and ISKCON",
    category: "1 Night / 2 Days",
    description:
      "Discover the sacred temples, Yamuna Aarti, rich Braj heritage, and serene devotional atmosphere of Mathura and Vrindavan at an unhurried pace.",
    seoDescription:
      "Book a 2-day Mathura Vrindavan pilgrimage tour package from ₹2,999 with private AC vehicle, Yamuna Aarti at Vishram Ghat, ISKCON & Dwarkadhish.",
    highlights: [
      "Yamuna Aarti at Vishram Ghat",
      "ISKCON Vrindavan",
      "Govardhan Parikrama Overview",
      "Dwarkadhish Temple",
    ],
    inclusions: [
      "Private AC Car (Sedan/SUV)",
      "Experienced Braj Local Driver",
      "All Tolls & Parking",
      "Flexible Temple Darshan Schedule",
    ],
    itinerary: [
      "Day 1: Mathura darshan at Shri Krishna Janmabhoomi, Dwarkadhish Temple, and evening Yamuna Aarti at Vishram Ghat.",
      "Day 2: Early morning Banke Bihari Temple, Radha Vallabh, Nidhivan, ISKCON Vrindavan, and Prem Mandir evening lighting.",
      "Optional afternoon excursion toward Govardhan Giriraj Daan Ghati before evening departure.",
    ],
    faqs: [
      {
        question: "Does this 2-day tour include evening Yamuna Aarti at Vishram Ghat?",
        answer:
          "Yes, Day 1 is planned so you reach Vishram Ghat ahead of sunset to witness the traditional Yamuna Aarti comfortably.",
      },
      {
        question: "Can pickup and drop be arranged from Delhi or Agra instead of Mathura?",
        answer:
          "Yes, we offer customizable pickups from Mathura Junction, Agra, and Delhi NCR upon booking confirmation.",
      },
    ],
  },
  {
    id: "pkg-3",
    slug: "gokul-mathura-vrindavan-agra",
    title: "Gokul Mathura Vrindavan with Agra Tour Package",
    seoTitle: "Gokul Mathura Vrindavan & Agra Tour",
    shortTitle: "Gokul Mathura & Agra Tour",
    duration: "2 Days / 1 Night",
    vehicle: "Private AC Vehicle",
    price: "₹4,999",
    numericPrice: 4999,
    image:
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&q=80&w=800",
    imageAlt:
      "Gokul Mathura Vrindavan with Agra Taj Mahal 2-day tour package with hotel and AC cab",
    category: "2 Days / 1 Night",
    description:
      "Combine the spiritual warmth of Gokul, Mathura, and Vrindavan with the iconic Taj Mahal sunrise and Agra Fort on one seamless 2-day private getaway.",
    seoDescription:
      "Explore Gokul, Mathura, Vrindavan & Agra in 2 days from ₹4,999. Includes Taj Mahal sunrise, Agra Fort, private AC car, hotel stay & temple visits.",
    highlights: [
      "Taj Mahal Sunrise",
      "Agra Fort",
      "Mathura & Vrindavan Temples",
      "Comfortable Hotel Stay",
    ],
    inclusions: [
      "Private AC Car (Sedan/SUV)",
      "Comfortable Hotel Stay",
      "All Tolls, Parking & Driver Allowance",
      "Dedicated Mathura-Vrindavan & Agra Sightseeing",
    ],
    itinerary: [
      "Day 1: Explore Gokul (Raman Reti, Brahmand Ghat), Mathura Janmabhoomi, Banke Bihari Temple, and Prem Mandir in Vrindavan.",
      "Day 2: Early drive to Agra for Taj Mahal sunrise view, followed by Agra Fort and local handicraft market before return.",
    ],
    faqs: [
      {
        question: "Is the Taj Mahal closed on any day of the week?",
        answer:
          "Yes, the Taj Mahal remains closed every Friday. Our team helps schedule your Agra leg on Saturday through Thursday.",
      },
      {
        question: "Are monument entry tickets included in the base cab package?",
        answer:
          "Base pricing covers private AC transport, tolls, parking, and driver charges. Hotel category and monument tickets can be customized during confirmation.",
      },
    ],
  },
  {
    id: "pkg-4",
    slug: "govardhan-nandgaon-barsana",
    title: "Govardhan, Nandgaon, Barsana Tour Package",
    seoTitle: "Govardhan Nandgaon Barsana Tour Package",
    shortTitle: "Govardhan, Nandgaon & Barsana Tour",
    duration: "1 Day",
    vehicle: "Private AC Vehicle",
    price: "₹2,499",
    numericPrice: 2499,
    image:
      "https://images.unsplash.com/photo-1616404992875-a412e2cd8bd0?auto=format&fit=crop&q=80&w=800",
    imageAlt:
      "Govardhan Parvat, Nandgaon Nand Bhavan and Barsana Radha Rani Temple Braj tour",
    category: "Special Packages",
    description:
      "Immerse yourself in authentic Braj Mandal devotion across Radha Rani's Barsana hilltop shrine, Nand Bhavan in Nandgaon, and sacred Govardhan Parvat.",
    seoDescription:
      "Book a 1-day Govardhan, Nandgaon & Barsana Braj tour package from ₹2,499 with private AC cab covering Radha Rani Temple, Nand Bhavan & Giriraj.",
    highlights: [
      "Radha Rani Temple Barsana",
      "Nand Bhavan Nandgaon",
      "Govardhan Giriraj Shila Pujan",
      "Daan Ghati Temple",
    ],
    inclusions: [
      "Private AC Car (Sedan/SUV)",
      "Braj Mandal Route Specialist Driver",
      "All Tolls & Parking",
      "Temple Opening Window Coordination",
    ],
    itinerary: [
      "Morning drive to Barsana for Shriji (Radha Rani) Temple darshan and Prem Sarovar.",
      "Continue to Nandgaon to visit Nand Bhavan atop Nandishwar Hill and Pan Sarovar.",
      "Afternoon arrival in Govardhan for Daan Ghati Temple, Kusum Sarovar, Mansi Ganga, and Giriraj Shila Pujan.",
    ],
    faqs: [
      {
        question: "How far are Barsana and Nandgaon from Vrindavan?",
        answer:
          "Barsana is roughly 45 km and Nandgaon is around 52 km from Vrindavan, forming an easy full-day Braj heritage circuit by private AC car.",
      },
      {
        question: "Does this tour include the full 21 km walking Govardhan Parikrama?",
        answer:
          "This 1-day vehicle tour covers key Govardhan temples, Kusum Sarovar, and Giriraj Pujan points. Full walking or e-rickshaw parikrama time can be added on request.",
      },
    ],
  },
];

export const destinationsData: Destination[] = [
  {
    id: "dest-1",
    slug: "prem-mandir",
    name: "Prem Mandir",
    location: "Chhatikara Road, Vrindavan, Uttar Pradesh",
    image:
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&q=80&w=800",
    imageAlt:
      "Prem Mandir white marble temple in Vrindavan illuminated during evening light show",
    description:
      "A magnificent temple built in white Italian marble dedicated to divine love.",
    longDescription:
      "Prem Mandir is one of Vrindavan's most iconic spiritual landmarks, crafted entirely from pure white Italian marble with intricate carvings depicting Radha Krishna and Sita Ram pastimes. Visitors especially cherish the evening musical fountain and colorful LED illumination.",
    seoDescription:
      "Plan your Prem Mandir Vrindavan visit with temple darshan timings, evening light show details, travel tips and private AC cab packages from Mathura.",
    timings: "5:30 AM – 12:00 PM & 4:30 PM – 8:30 PM",
    bestTimeToVisit: "Evening 6:30 PM – 8:00 PM for the illuminated light show",
    highlights: [
      "Intricate white marble carvings of Krishna Leela",
      "Daily musical fountain & color-changing light show",
      "Spacious landscaped gardens and peaceful parikrama path",
      "Free entry with organized shoe & bag counters",
    ],
  },
  {
    id: "dest-2",
    slug: "banke-bihari-temple",
    name: "Banke Bihari Temple",
    location: "Bihari Pura, Vrindavan, Uttar Pradesh",
    image:
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&q=80&w=600",
    imageAlt:
      "Sacred Banke Bihari Temple pilgrimage shrine in the heart of old Vrindavan",
    description:
      "One of the holiest and most vibrant shrines of Lord Krishna in Vrindavan.",
    longDescription:
      "Established by Swami Haridas in the 19th century, Shri Banke Bihari Mandir is the spiritual heart of Vrindavan. Devotees gather from across the world for the unique jhanki darshan where curtains open and close intermittently so devotees can behold Thakurji's lotus eyes.",
    seoDescription:
      "Visit Banke Bihari Temple in Vrindavan with updated darshan and aarti timings, entry tips and comfortable local tour packages from Vrindavan Trip.",
    timings: "7:45 AM – 12:00 PM & 5:30 PM – 9:30 PM (seasonal variations)",
    bestTimeToVisit: "Early morning at opening or weekday evenings",
    highlights: [
      "Famous Jhanki Darshan tradition of Shri Banke Bihari Ji",
      "Mangala Aarti held exclusively once a year on Janmashtami",
      "Vibrant Phool Bangla & Jhulan celebrations in summer and monsoon",
      "Close proximity to Nidhivan and Radha Vallabh Temple",
    ],
  },
  {
    id: "dest-3",
    slug: "yamuna-ghat",
    name: "Yamuna Ghat",
    location: "Vishram Ghat (Mathura) & Keshi Ghat (Vrindavan)",
    image:
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&q=80&w=600",
    imageAlt:
      "Serene Yamuna Ghat riverbanks at Vishram Ghat and Keshi Ghat during evening aarti",
    description:
      "Serene riverbanks offering peaceful boat rides and sacred evening Yamuna aarti.",
    longDescription:
      "The sacred Yamuna River flows gracefully past Mathura's historic Vishram Ghat and Vrindavan's Keshi Ghat. Pilgrims take tranquil sunrise or sunset boat rides, offer deepdaan lamps on the water, and attend the soul-stirring evening Yamuna Aarti.",
    seoDescription:
      "Experience serene evening Yamuna Aarti and boat rides at Mathura Vishram Ghat and Keshi Ghat Vrindavan with our private AC Braj pilgrimage tours.",
    timings: "Open 24 Hours (Evening Aarti around 6:30 PM – 7:15 PM)",
    bestTimeToVisit: "Sunrise for quiet boat rides or sunset for Yamuna Aarti",
    highlights: [
      "Traditional oil-lamp Yamuna Aarti at Vishram Ghat & Keshi Ghat",
      "Peaceful wooden boat rides along heritage sandstone ghats",
      "Historic shrines lining the Mathura riverbank",
      "Ideal stop between morning and evening temple darshans",
    ],
  },
  {
    id: "dest-4",
    slug: "govardhan-parvat",
    name: "Govardhan Parvat",
    location: "Govardhan, Mathura District, Uttar Pradesh",
    image:
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&q=80&w=600",
    imageAlt:
      "Sacred Govardhan Parvat hill and Kusum Sarovar pilgrimage landmarks in Braj",
    description:
      "Sacred hill lifted by Lord Krishna, central to Braj pilgrimage and parikrama.",
    longDescription:
      "Revered as Giriraj Maharaj, Govardhan Hill is one of the most sacred pilgrimage sites in Braj Bhoomi where Lord Krishna sheltered villagers from torrential rains. Devotees perform the 21 km parikrama, offer milk abhishek at Daan Ghati Temple, and visit Kusum Sarovar.",
    seoDescription:
      "Plan your Govardhan Parvat parikrama with Giriraj Shila Pujan, Daan Ghati Temple guide and private AC cabs across sacred Braj pilgrimage routes.",
    timings: "Open 24 Hours for Parikrama (Temples 5:00 AM – 9:30 PM)",
    bestTimeToVisit: "October to March or early morning year-round",
    highlights: [
      "Sacred 21 km Govardhan Parikrama trail",
      "Daan Ghati Temple & Mukharvind Giriraj Shila Pujan",
      "Historic Kusum Sarovar sandstone monument",
      "Radha Kund, Shyam Kund & Mansi Ganga holy tanks",
    ],
  },
  {
    id: "dest-5",
    slug: "barsana",
    name: "Barsana",
    location: "Barsana, Mathura District, Uttar Pradesh",
    image:
      "https://images.unsplash.com/photo-1742021495975-0f570401e6ba?auto=format&fit=crop&q=80&w=600",
    imageAlt:
      "Shriji Radha Rani Temple perched atop Bhanugarh Hill in Barsana, Braj",
    description:
      "The legendary birthplace of Radha Rani featuring stunning hilltop architecture.",
    longDescription:
      "Nestled on the scenic Bhanugarh hills, Barsana is celebrated worldwide as the maternal home of Shri Radha Rani. The grand red-and-white sandstone Shriji Temple overlooks the town and comes alive during Radhashtami and the famous Lathmar Holi festival.",
    seoDescription:
      "Visit Barsana, the sacred birthplace of Radha Rani, featuring Shriji Temple darshan timings, Lathmar Holi guide and private Braj day tour cabs.",
    timings: "5:00 AM – 2:00 PM & 5:00 PM – 9:00 PM",
    bestTimeToVisit: "October to March, Radhashtami, and Holi week",
    highlights: [
      "Shriji Temple (Ladliji Maharaj) atop Bhanugarh Hill",
      "Scenic ropeway and heritage stone staircase climb",
      "Kirti Mandir & Rangili Mahal spiritual complexes",
      "Prem Sarovar & Sankari Khor nearby pilgrimage spots",
    ],
  },
  {
    id: "dest-6",
    slug: "nandgaon",
    name: "Nandgaon",
    location: "Nandgaon, Mathura District, Uttar Pradesh",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80&w=600",
    imageAlt:
      "Nand Bhavan Temple on Nandishwar Hill in Nandgaon, childhood home of Lord Krishna",
    description:
      "Childhood home of Lord Krishna surrounded by tranquil Braj hills.",
    longDescription:
      "Just a short drive from Barsana lies Nandgaon, where Lord Krishna spent his childhood under the care of Nand Baba and Mother Yashoda. Situated atop Nandishwar Hill, the serene Nand Bhavan Temple offers panoramic views of Braj and nearby Pan Sarovar.",
    seoDescription:
      "Explore Nandgaon and Nand Bhavan, childhood home of Lord Krishna, with peaceful hilltop temple darshan and private AC cab tours from Vrindavan.",
    timings: "5:30 AM – 1:30 PM & 4:30 PM – 8:30 PM",
    bestTimeToVisit: "October to March and early mornings",
    highlights: [
      "Historic Nand Bhavan Temple on Nandishwar Hill",
      "Sacred Pan Sarovar pond and Charan Pahadi",
      "Peaceful rural Braj atmosphere away from city crowds",
      "Easily combined with Barsana and Govardhan in a 1-day cab tour",
    ],
  },
];

export const blogPostsData: BlogPost[] = [
  {
    id: "blog-1",
    slug: "top-5-temples-in-vrindavan",
    title: "Top 5 Temples You Must Visit in Vrindavan During Your First Trip",
    shortTitle: "Top 5 Vrindavan Temples Guide",
    category: "Temple Guide",
    publishedAt: "2026-10-12",
    publishedLabel: "October 2026",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&q=80&w=1200",
    imageAlt:
      "Prem Mandir and major temples in Vrindavan illuminated at dusk for pilgrims",
    excerpt:
      "Plan your darshan efficiently with our practical guide covering Banke Bihari Temple, Prem Mandir, ISKCON Vrindavan, Nidhivan, and Radha Vallabh.",
    seoDescription:
      "Explore the top 5 temples in Vrindavan including Banke Bihari, Prem Mandir and ISKCON with darshan timings, dress etiquette and route planning.",
    sections: [
      {
        heading: "1. Shri Banke Bihari Temple",
        paragraphs: [
          "The most visited shrine in Vrindavan, Banke Bihari Mandir is renowned for its unique Jhanki Darshan tradition where the curtain opens and closes every few moments. Reaching early morning right after opening hours helps families avoid peak afternoon crowds.",
          "Narrow lanes surround the temple, so booking a local cab driver who drops you at the nearest permitted point saves significant walking time.",
        ],
      },
      {
        heading: "2. Prem Mandir",
        paragraphs: [
          "Constructed from pure white Italian marble, Prem Mandir showcases intricate scenes from Krishna Leela. Visit around 6:00 PM to witness both daylight marble artistry and the synchronized evening light and fountain display.",
        ],
      },
      {
        heading: "3. ISKCON Vrindavan (Krishna-Balaram Mandir)",
        paragraphs: [
          "Known for uplifting continuous kirtan and spotless marble courtyards, ISKCON Vrindavan sits conveniently along Bhaktivedanta Swami Marg near Raman Reti, making it an easy pairing with Prem Mandir.",
        ],
      },
      {
        heading: "4. Nidhivan & 5. Radha Raman / Radha Vallabh Temple",
        paragraphs: [
          "Nidhivan closes promptly after evening Sandhya Aarti, so plan your visit during morning or early afternoon hours before sunset. Combine it with nearby heritage temples such as Radha Vallabh and Radha Raman for an authentic old-Vrindavan walk.",
        ],
      },
    ],
  },
  {
    id: "blog-2",
    slug: "best-time-to-visit-mathura-vrindavan",
    title: "Best Time to Visit Mathura & Vrindavan for Holi, Janmashtami & Comfortable Darshan",
    shortTitle: "Best Time to Visit Mathura & Vrindavan",
    category: "Travel Tips",
    publishedAt: "2026-09-20",
    publishedLabel: "September 2026",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1616404992875-a412e2cd8bd0?auto=format&fit=crop&q=80&w=1200",
    imageAlt:
      "Colorful Braj pilgrimage celebration and temple heritage across Mathura and Vrindavan",
    excerpt:
      "Discover weather patterns, peak festival seasons like Braj Holi and Shri Krishna Janmashtami, and tips for booking comfortable AC cabs in advance.",
    seoDescription:
      "Discover the best time to visit Mathura & Vrindavan for Holi, Janmashtami and winter darshans with weather advice and private cab booking tips.",
    sections: [
      {
        heading: "October to March: Ideal Weather for Family Yatras",
        paragraphs: [
          "Winter and early spring (October through March) bring pleasant daytime temperatures between 15°C and 26°C, making walking between old Vrindavan temples, Govardhan Parikrama, and Barsana hills deeply comfortable for senior citizens and families.",
        ],
      },
      {
        heading: "February–March: Braj Holi & Lathmar Holi Festivities",
        paragraphs: [
          "Mathura, Vrindavan, Barsana, and Nandgaon celebrate Holi over more than a week, including Phoolon Wali Holi at Banke Bihari and Lathmar Holi in Barsana. Book private AC transport and hotels at least 3–4 weeks early during festival dates.",
        ],
      },
      {
        heading: "August–September: Shri Krishna Janmashtami & Radhashtami",
        paragraphs: [
          "Monsoon transforms Braj into lush greenery alongside midnight Janmashtami celebrations at Shri Krishna Janmabhoomi and Radhashtami in Barsana. Expect festive crowds and plan darshan slots with an experienced local driver.",
        ],
      },
    ],
  },
];

export const homeFaqsData: FAQItem[] = [
  {
    question: "How many days are enough for a Mathura and Vrindavan pilgrimage tour?",
    answer:
      "A Same Day tour covers major highlights like Gokul, Mathura Janmabhoomi, Banke Bihari, and Prem Mandir, while a 2-day (1 Night / 2 Days) package lets you include Vishram Ghat Yamuna Aarti, ISKCON, Nidhivan, and Govardhan without rushing.",
  },
  {
    question: "What vehicles are included in Vrindavan Trip tour packages?",
    answer:
      "All our packages include clean, air-conditioned private vehicles—ranging from comfortable sedans and SUVs for families to spacious tempo travellers for larger pilgrimage groups—driven by courteous local Braj drivers.",
  },
  {
    question: "Can I customize my Mathura, Vrindavan, Barsana, or Agra itinerary?",
    answer:
      "Yes, every itinerary can be tailored around your pickup location (Mathura Junction, Agra, or Delhi NCR), temple darshan preferences, senior-citizen pace, and hotel requirements.",
  },
  {
    question: "What are the usual temple darshan timings in Vrindavan and Mathura?",
    answer:
      "Most major temples open around 5:30 AM to 7:45 AM, close for afternoon rest between 12:00 PM and 4:30 PM, and reopen until 8:30 PM or 9:30 PM depending on summer or winter schedules.",
  },
];

export const benefitsData = [
  {
    title: "Safe & Comfortable Travel",
    subtitle: "Private AC Vehicles with Experienced Drivers",
    iconName: "Shield",
  },
  {
    title: "Well-Planned Itineraries",
    subtitle: "Customized spiritual & sightseeing schedules",
    iconName: "Map",
  },
  {
    title: "24/7 Customer Support",
    subtitle: "Dedicated travel assistance round the clock",
    iconName: "Headphones",
  },
  {
    title: "Trusted & Safe Travel",
    subtitle: "Verified hotels and transparent pricing",
    iconName: "CheckCircle",
  },
];

export const whyChooseUsData = [
  {
    title: "Trusted & Safe Travel",
    description: "Complete peace of mind on every pilgrimage journey.",
    icon: "ShieldCheck",
  },
  {
    title: "Well Maintained Vehicles",
    description: "Clean, sanitized AC sedans, SUVs, and tempo travellers.",
    icon: "Car",
  },
  {
    title: "Experienced Drivers",
    description: "Courteous local drivers well-versed with Braj history and routes.",
    icon: "UserCheck",
  },
  {
    title: "Customizable Packages",
    description: "Tailor-made itineraries to fit your family and schedule needs.",
    icon: "Sliders",
  },
];

export function getPackageBySlug(slug: string): TourPackage | undefined {
  return packagesData.find((pkg) => pkg.slug === slug);
}

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinationsData.find((dest) => dest.slug === slug);
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPostsData.find((post) => post.slug === slug);
}
