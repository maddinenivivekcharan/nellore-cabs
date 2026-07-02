import {
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  Car,
  Clock3,
  Heart,
  MapPinned,
  Shield,
  ShieldCheck,
  Sparkles,
  Timer,
  UsersRound
} from 'lucide-react';

export const COMPANY_NAME = 'Nellore Cabs';
export const PHONE_DISPLAY = '8686093803';
export const PHONE_LINK = '+918686093803';
export const WHATSAPP_NUMBER = '918686093803';
export const EMAIL = 'sudheerkumar.n888@gmail.com';
export const LOCATION = 'Based in Nellore, serving local and outstation routes across India';
export const MAP_QUERY = 'Nellore Andhra Pradesh India';

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Packages', href: '#packages' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' }
];

export const heroSlides = [
  {
    title: 'Premium Sedan',
    quote: 'Comfort-first travel for families, guests, and long-distance journeys.',
    image: '/images/hero/mountain-suv.jpg'
  },
  {
    title: 'Airport Transfers',
    quote: 'Early flight or late arrival, your cab is planned before you step out.',
    image: '/images/hero/coastal-sedan.jpg'
  },
  {
    title: 'Family Trips',
    quote: 'Clean vehicles, polite drivers, and relaxed travel for every generation.',
    image: '/images/hero/valley-suv.jpg'
  },
  {
    title: 'Outstation Journeys',
    quote: 'From Nellore to any route across India, travel with confidence.',
    image: '/images/hero/highway-sedan.jpg'
  },
  {
    title: 'City Comfort',
    quote: 'Neat cabs for daily rides, guest pickups, and business movement.',
    image: '/images/hero/beach-sedan.jpg'
  }
];

export const services = [
  {
    title: 'Nellore City Taxi',
    description: 'Point-to-point city rides for shopping, appointments, family visits, and daily travel.',
    icon: Car,
    image: 'https://imgd.aeplcdn.com/642x336/ec/3a/E6/18035/img/m/Toyota-Etios-Right-Front-Three-Quarter-49067_ol.jpg?v=201711021421&q=80',
    imageMode: 'contain'
  },
  {
    title: 'Airport Cab Service',
    description: 'On-time airport pickup and drop service for major nearby airport routes.',
    icon: Car,
    image: 'https://imgd.aeplcdn.com/642x336/n/cw/ec/170173/dzire-exterior-right-front-three-quarter-27.png?isig=0&q=80',
    imageMode: 'contain'
  },
  {
    title: 'Intercity Travel',
    description: 'One-way and round-trip cab plans from Nellore to destinations across India.',
    icon: MapPinned,
    image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Business Mobility',
    description: 'Professional cab support for meetings, office guests, hotel pickups, and site visits.',
    icon: Building2,
    image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Toyota/Innova-Crysta/11703/1780562393141/front-left-side-47.jpg',
    imageMode: 'contain'
  },
  {
    title: 'Event Transport',
    description: 'Well-maintained vehicles for wedding families, guest movement, and special occasions.',
    icon: Heart,
    image: 'https://stimg.cardekho.com/images/carexteriorimages/630x420/Maruti/Ertiga-Tour/9617/1762858404297/front-left-side-47.jpg',
    imageMode: 'contain'
  },
  {
    title: 'Holiday Cab Plans',
    description: 'Temple, beach, hill station, and family tour packages with route planning.',
    icon: BriefcaseBusiness,
    image: 'https://imgd.aeplcdn.com/642x336/n/cw/ec/222736/innova-crysta-2026-exterior-right-front-three-quarter-8.jpeg?isig=0&q=80',
    imageMode: 'contain'
  }
];

export const whyChoose = [
  { title: 'Professional Drivers', text: 'Courteous, route-aware drivers for city and highway travel.', icon: UsersRound },
  { title: 'Well-Kept Cars', text: 'Clean, maintained vehicles prepared before every customer trip.', icon: Sparkles },
  { title: 'Clear Pricing', text: 'Straightforward fare communication before the ride starts.', icon: BadgeCheck },
  { title: 'Punctual Pickup', text: 'We plan timings carefully for airport, station, and family travel.', icon: Timer },
  { title: 'Anytime Support', text: 'Call or WhatsApp whenever you need immediate cab assistance.', icon: Clock3 },
  { title: 'Local Reliability', text: 'A Nellore-based team trusted for everyday and outstation rides.', icon: ShieldCheck }
];

export const hourlyPackages = [
  { duration: '1 Hour', distance: '15 KM', price: '\u20B9600/-', extra: '\u20B930 per extra KM' },
  { duration: '2 Hours', distance: '30 KM', price: '\u20B91200/-', extra: '\u20B930 per extra KM' },
  { duration: '3 Hours', distance: '50 KM', price: '\u20B91500/-', extra: '\u20B930 per extra KM' },
  { duration: '6 Hours', distance: '100 KM', price: '\u20B92500/-', extra: '\u20B920 per extra KM' },
  { duration: '8 Hours', distance: '120 KM', price: '\u20B93000/-', extra: '\u20B920 per extra KM' },
  { duration: '9 Hours', distance: '150 KM', price: '\u20B93300/-', extra: '\u20B920 per extra KM' },
  { duration: '12 Hours', distance: '200 KM', price: '\u20B94000/-', extra: '\u20B920 per extra KM' }
];

export const extraKmCharges = [
  ['1 Hour Package', '\u20B930 per extra KM'],
  ['2 Hours Package', '\u20B930 per extra KM'],
  ['3 Hours Package', '\u20B930 per extra KM'],
  ['6 Hours Package', '\u20B920 per extra KM'],
  ['8 Hours Package', '\u20B920 per extra KM'],
  ['9 Hours Package', '\u20B920 per extra KM'],
  ['12 Hours Package', '\u20B920 per extra KM']
];

export const outstationOffers = [
  { route: 'Tirupati Airport Drop', oldPrice: '\u20B94500/-', newPrice: '\u20B94000/-' },
  { route: 'Chennai City & Airport Drop', oldPrice: '\u20B96000/-', newPrice: '\u20B95000/-' },
  { route: 'Tirumala 12 Hours Package', oldPrice: '\u20B97000/-', newPrice: '\u20B96000/-' },
  { route: 'Bangalore Drop - 400 KM', oldPrice: '\u20B915000/-', newPrice: '\u20B913000/-' },
  { route: 'Hyderabad Drop - 500 KM', oldPrice: '\u20B916000/-', newPrice: '\u20B914000/-' }
];

export const innovaPackages = [
  { duration: '6 Hours', distance: '100 KM', price: '\u20B94000/-', extra: '\u20B925 per extra KM' },
  { duration: '8 Hours', distance: '150 KM', price: '\u20B95000/-', extra: '\u20B925 per extra KM' },
  { duration: '12 Hours', distance: '200 KM', price: '\u20B96000/-', extra: '\u20B925 per extra KM' }
];

export const testimonials = [
  {
    name: 'Kiran Babu',
    review: 'Booked a sedan for a Chennai airport drop. The cab was clean, timing was perfect, and the driver handled the route very professionally.'
  },
  {
    name: 'Swathi Reddy',
    review: 'We used an Innova for a family function. The vehicle was neat, comfortable, and the coordination over WhatsApp was quick.'
  },
  {
    name: 'Mohammed Sameer',
    review: 'Good pricing and polite driver for our Nellore to Bengaluru trip. I liked that everything was clearly confirmed before pickup.'
  },
  {
    name: 'Divya Narayan',
    review: 'Airport pickup was smooth even though the flight landed late. The driver waited patiently and helped with luggage.'
  },
  {
    name: 'Pradeep Varma',
    review: 'We booked a cab for an office guest pickup. Clean vehicle, good driving, and no confusion on the schedule.'
  },
  {
    name: 'Harini Das',
    review: 'Reliable cab service for outstation travel. The team suggested the right vehicle and the trip felt safe throughout.'
  }
];

export const gallery = [
  'https://imgd.aeplcdn.com/642x336/ec/3a/E6/18035/img/m/Toyota-Etios-Right-Front-Three-Quarter-49067_ol.jpg?v=201711021421&q=80',
  'https://imgd.aeplcdn.com/370x208/cw/ec/24731/Toyota-Platinum-Etios-Right-Front-Three-Quarter-80057.jpg?v=201711021421&q=80',
  'https://imgd.aeplcdn.com/642x336/n/cw/ec/170173/dzire-exterior-right-front-three-quarter-27.png?isig=0&q=80',
  'https://stimg.cardekho.com/images/carexteriorimages/630x420/Toyota/Innova-Crysta/11703/1780562393141/front-left-side-47.jpg',
  'https://imgd.aeplcdn.com/642x336/n/cw/ec/115777/ertiga-exterior-right-front-three-quarter-10.png?isig=0&q=80',
  'https://imgd.aeplcdn.com/642x336/n/cw/ec/139133/aura-exterior-right-front-three-quarter-9.png?isig=0&q=80',
  'https://imgd.aeplcdn.com/642x336/n/cw/ec/222874/tigor-exterior-right-front-three-quarter.avif?isig=0&q=80',
  'https://imgd.aeplcdn.com/642x336/cw/ec/17402/Tata-Bolt-Right-Front-Three-Quarter-145389.jpg?wm=0&q=80'
];

export const stats = [
  ['10+', 'Years Experience'],
  ['500+', 'Happy Customers'],
  ['24/7', 'Available'],
  ['India', 'Service Routes']
];

export const heroBadges = [
  { icon: Clock3, text: '24/7 Available' },
  { icon: ShieldCheck, text: 'Safe Drivers' },
  { icon: Sparkles, text: 'Clean Vehicles' },
  { icon: Timer, text: 'On-Time Service' },
  { icon: Shield, text: 'Transparent Pricing' }
];

export const aboutImage = '/images/hero/mountain-suv.jpg';
