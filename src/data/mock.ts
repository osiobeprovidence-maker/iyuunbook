export type Review = {
  id: string;
  authorName: string;
  rating: number;
  text: string;
  date: string;
  avatarUrl?: string;
};

export type Provider = {
  id: string;
  name: string;
  category: string;
  location: string;
  coordinates: { lat: number; lng: number };
  price: number;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  isVerified: boolean;
  bio: string;
  services: Service[];
  skills: string[];
  reviewsList: Review[];
};

export type Service = {
  id: string;
  name: string;
  duration: number; // in minutes
  price: number;
  description: string;
};

export type Work = {
  id: string;
  providerId: string;
  serviceId: string;
  imageUrl: string;
  title: string;
  type: 'image' | 'video';
};

export const MOCK_WORKS: Work[] = [
  { id: "w1", providerId: "p1", serviceId: "s1", imageUrl: "https://picsum.photos/seed/w1/400/600", title: "Golden Hour Portrait", type: "image" },
  { id: "w2", providerId: "p5", serviceId: "s9", imageUrl: "https://picsum.photos/seed/w2/400/500", title: "Sun-kissed Balayage", type: "image" },
  { id: "w3", providerId: "p3", serviceId: "s6", imageUrl: "https://picsum.photos/seed/w3/400/700", title: "Minimalist Pantry Makeover", type: "image" },
  { id: "w4", providerId: "p2", serviceId: "s3", imageUrl: "https://picsum.photos/seed/w4/400/400", title: "Kettlebell Form Correction", type: "image" },
  { id: "w5", providerId: "p4", serviceId: "s7", imageUrl: "https://picsum.photos/seed/w5/400/550", title: "Deep Tissue Back Therapy", type: "image" },
  { id: "w6", providerId: "p1", serviceId: "s2", imageUrl: "https://picsum.photos/seed/w6/400/800", title: "Intimate Wedding Moments", type: "image" },
  { id: "w7", providerId: "p5", serviceId: "s10", imageUrl: "https://picsum.photos/seed/w7/400/450", title: "Textured Bob Cut", type: "image" },
  { id: "w8", providerId: "p3", serviceId: "s5", imageUrl: "https://picsum.photos/seed/w8/400/600", title: "Color-coordinated Closet", type: "image" },
  { id: "w9", providerId: "p1", serviceId: "s1", imageUrl: "https://picsum.photos/seed/w9/400/500", title: "Studio Headshots", type: "image" },
  { id: "w10", providerId: "p2", serviceId: "s3", imageUrl: "https://picsum.photos/seed/w10/400/700", title: "Core Strength Routine", type: "image" },
  { id: "w11", providerId: "p5", serviceId: "s9", imageUrl: "https://picsum.photos/seed/w11/400/650", title: "Brunette to Blonde Transition", type: "image" },
  { id: "w12", providerId: "p4", serviceId: "s8", imageUrl: "https://picsum.photos/seed/w12/400/400", title: "Post-Marathon Recovery", type: "image" },
  { id: "w13", providerId: "p5", serviceId: "s9", imageUrl: "https://picsum.photos/seed/w13/400/750", title: "Caramel Highlights", type: "image" },
  { id: "w14", providerId: "p1", serviceId: "s2", imageUrl: "https://picsum.photos/seed/w14/400/450", title: "Candid Event Photography", type: "image" },
  { id: "w15", providerId: "p3", serviceId: "s6", imageUrl: "https://picsum.photos/seed/w15/400/550", title: "Spice Drawer Organization", type: "image" },
];
export const MOCK_PROVIDERS: Provider[] = [
  {
    id: "p1",
    name: "Elena Rodriguez",
    category: "Photography",
    location: "New York, NY",
    coordinates: { lat: 40.7128, lng: -74.0060 },
    price: 150,
    rating: 4.9,
    reviewCount: 124,
    imageUrl: "https://picsum.photos/seed/elena/400/400",
    isVerified: true,
    bio: "Specializing in natural light portraits and intimate events. I capture moments that feel authentic and timeless.",
    skills: ["Portrait", "Event", "Natural Light", "Wedding", "Editorial"],
    services: [
      { id: "s1", name: "Portrait Session", duration: 60, price: 150, description: "1-hour outdoor session, 20 edited photos." },
      { id: "s2", name: "Event Coverage", duration: 120, price: 300, description: "2-hour event coverage, 50+ edited photos." },
    ],
    reviewsList: [
      { id: "r1", authorName: "Jessica T.", rating: 5, text: "Elena was amazing! She made me feel so comfortable and the photos turned out beautifully.", date: "Oct 12, 2026", avatarUrl: "https://picsum.photos/seed/jessica/100/100" },
      { id: "r2", authorName: "Mark S.", rating: 5, text: "Hired her for our engagement shoot. Highly recommend her natural light style.", date: "Sep 28, 2026", avatarUrl: "https://picsum.photos/seed/mark/100/100" }
    ]
  },
  {
    id: "p2",
    name: "Marcus Chen",
    category: "Personal Training",
    location: "Los Angeles, CA",
    coordinates: { lat: 34.0522, lng: -118.2437 },
    price: 85,
    rating: 4.8,
    reviewCount: 89,
    imageUrl: "https://picsum.photos/seed/marcus/400/400",
    isVerified: true,
    bio: "Certified strength coach helping busy professionals build sustainable fitness habits.",
    skills: ["Strength Training", "Weight Loss", "Mobility", "Nutrition", "HIIT"],
    services: [
      { id: "s3", name: "1-on-1 Training", duration: 60, price: 85, description: "Personalized workout session." },
      { id: "s4", name: "Fitness Consultation", duration: 30, price: 45, description: "Goal setting and assessment." },
    ],
    reviewsList: [
      { id: "r3", authorName: "David L.", rating: 5, text: "Marcus completely changed my approach to fitness. I'm stronger than ever.", date: "Oct 05, 2026", avatarUrl: "https://picsum.photos/seed/davidl/100/100" }
    ]
  },
  {
    id: "p3",
    name: "Sarah Jenkins",
    category: "Home Organization",
    location: "Austin, TX",
    coordinates: { lat: 30.2672, lng: -97.7431 },
    price: 60,
    rating: 5.0,
    reviewCount: 42,
    imageUrl: "https://picsum.photos/seed/sarah/400/400",
    isVerified: false,
    bio: "I help you declutter your space and create systems that actually work for your lifestyle.",
    skills: ["Decluttering", "Closet Design", "Kitchen Organization", "Moving Prep"],
    services: [
      { id: "s5", name: "Closet Edit", duration: 180, price: 180, description: "Complete closet overhaul and organization." },
      { id: "s6", name: "Kitchen Organization", duration: 240, price: 240, description: "Pantry and cabinet optimization." },
    ],
    reviewsList: [
      { id: "r4", authorName: "Emily R.", rating: 5, text: "My kitchen has never looked this good. Sarah is a miracle worker!", date: "Oct 18, 2026", avatarUrl: "https://picsum.photos/seed/emily/100/100" }
    ]
  },
  {
    id: "p4",
    name: "David Kim",
    category: "Massage Therapy",
    location: "Online",
    coordinates: { lat: 40.7128, lng: -74.0060 }, // Defaulting to NY for online/mock
    price: 90,
    rating: 4.7,
    reviewCount: 210,
    imageUrl: "https://picsum.photos/seed/david/400/400",
    isVerified: true,
    bio: "Licensed massage therapist specializing in deep tissue and sports massage.",
    skills: ["Deep Tissue Massage", "Sports Massage", "Swedish Massage", "Trigger Point"],
    services: [
      { id: "s7", name: "Deep Tissue Massage", duration: 60, price: 90, description: "Targeted deep tissue work to relieve chronic tension." },
      { id: "s8", name: "Sports Recovery", duration: 90, price: 130, description: "Combination of massage and stretching for athletes." },
    ],
    reviewsList: [
      { id: "r5", authorName: "Chris P.", rating: 4, text: "Great deep tissue massage, really helped my back pain.", date: "Oct 20, 2026", avatarUrl: "https://picsum.photos/seed/chris/100/100" }
    ]
  },
  {
    id: "p5",
    name: "Aisha Patel",
    category: "Hair Styling",
    location: "New York, NY",
    coordinates: { lat: 40.7306, lng: -73.9866 }, // Slightly different NY coord
    price: 120,
    rating: 4.9,
    reviewCount: 315,
    imageUrl: "https://picsum.photos/seed/aisha/400/400",
    isVerified: true,
    bio: "Master colorist and stylist. I specialize in balayage and lived-in color.",
    skills: ["Balayage", "Color Correction", "Haircuts", "Styling", "Extensions"],
    services: [
      { id: "s9", name: "Balayage & Tone", duration: 180, price: 250, description: "Custom hand-painted highlights and gloss." },
      { id: "s10", name: "Women's Haircut", duration: 60, price: 120, description: "Wash, cut, and signature blowout." },
    ],
    reviewsList: [
      { id: "r6", authorName: "Amanda B.", rating: 5, text: "Aisha is the queen of balayage! My hair looks incredible.", date: "Oct 22, 2026", avatarUrl: "https://picsum.photos/seed/amanda/100/100" }
    ]
  }
];
