// Central place for site-wide constants so every component stays in sync.
export const SITE = {
  name: 'Bloom Unisex Parlour',
  shortName: 'Bloom',
  phone: '+91 98765 43210',
  phoneHref: 'tel:+919876543210',
  whatsapp: 'https://wa.me/919876543210',
  email: 'hello@bloomunisexparlour.com',
  address: '14, Lotus Avenue Road, Banjara Hills, Hyderabad, Telangana 500034',
  mapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.5!2d78.4483!3d17.4126!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDI0JzQ1LjQiTiA3OMKwMjYnNTQuMCJF!5e0!3m2!1sen!2sin!4v1700000000000',
  mapsLink: 'https://maps.google.com/?q=Banjara+Hills+Hyderabad',
  hours: [
    { day: 'Monday – Friday', time: '10:00 AM – 8:30 PM' },
    { day: 'Saturday – Sunday', time: '9:00 AM – 9:30 PM' },
  ],
  social: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    whatsapp: 'https://wa.me/919876543210',
    maps: 'https://maps.google.com/?q=Banjara+Hills+Hyderabad',
  },
}

export const NAV_LINKS = [
  { name: 'Home', to: 'home' },
  { name: 'About', to: 'about' },
  { name: 'Services', to: 'services' },
  { name: 'Gallery', to: 'gallery' },
  { name: 'Reviews', to: 'reviews' },
  { name: 'Contact', to: 'contact' },
]

export const SERVICE_CATEGORIES = [
  {
    id: 'hair',
    title: 'Hair',
    icon: 'Scissors',
    description: 'Precision cuts, vibrant color and deep repair rituals for hair that moves beautifully.',
    items: ['Haircut & Styling', 'Hair Spa', 'Hair Coloring', 'Keratin Treatment', 'Smoothening'],
  },
  {
    id: 'skin',
    title: 'Skin',
    icon: 'Sparkles',
    description: 'Clinical-grade facials and resurfacing treatments tailored to your skin\'s story.',
    items: ['Classic Facial', 'Cleanup', 'Hydra Facial', 'De-Tan Treatment'],
  },
  {
    id: 'nails',
    title: 'Nails',
    icon: 'Hand',
    description: 'Hand-finished manicures and nail artistry, precise down to the smallest detail.',
    items: ['Manicure', 'Pedicure', 'Nail Art', 'Nail Extensions'],
  },
  {
    id: 'makeup',
    title: 'Makeup',
    icon: 'Wand2',
    description: 'From soft daytime glam to full bridal transformation, crafted to last all day.',
    items: ['Bridal Makeup', 'Party Makeup', 'HD Makeup', 'Airbrush Makeup'],
  },
  {
    id: 'brows-lashes',
    title: 'Brows & Lashes',
    icon: 'Eye',
    description: 'Frame your features with expertly shaped brows and lifted, defined lashes.',
    items: ['Eyebrow Shaping', 'Threading', 'Brow Tint', 'Lash Lift'],
  },
  {
    id: 'body-care',
    title: 'Body Care',
    icon: 'Flower2',
    description: 'Slow down with rituals designed for total relaxation and renewed, glowing skin.',
    items: ['Waxing', 'Therapeutic Massage', 'Body Polishing', 'Signature Spa'],
  },
]

export const WHY_CHOOSE_US = [
  { icon: 'Award', title: 'Expert Stylists', description: 'A team trained at premier academies, refining their craft every season.' },
  { icon: 'ShieldCheck', title: 'Certified Staff', description: 'Every professional is certified and rigorously trained in the latest techniques.' },
  { icon: 'Gem', title: 'Luxury Products', description: 'We use only premium, salon-grade brands trusted across the industry.' },
  { icon: 'BadgeIndianRupee', title: 'Affordable Pricing', description: 'Luxury experiences priced fairly, with full transparency — no surprises.' },
  { icon: 'Cpu', title: 'Modern Equipment', description: 'Treatments powered by the latest tools and technology available.' },
  { icon: 'Droplets', title: '100% Hygiene', description: 'Hospital-grade sanitation protocols followed for every single client.' },
  { icon: 'Heart', title: 'Customer Satisfaction', description: 'Thousands of happy clients and a 4.7-star reputation built over a decade.' },
]

export const PRICING_PLANS = [
  {
    category: 'Hair',
    plans: [
      {
        name: 'Hair Essentials',
        price: '₹999',
        unit: '/session',
        features: ['Haircut & Styling', 'Hair Wash', 'Head Massage', 'Blow Dry'],
        popular: false,
      },
      {
        name: 'Hair Revival',
        price: '₹2,499',
        unit: '/session',
        features: ['Hair Spa Treatment', 'Deep Conditioning', 'Scalp Therapy', 'Style Finish', 'Keratin Add-on Available'],
        popular: true,
      },
      {
        name: 'Color & Glow',
        price: '₹3,999',
        unit: '/session',
        features: ['Global Hair Coloring', 'Ammonia-Free Formula', 'Gloss Finish', 'Post-Color Care Kit'],
        popular: false,
      },
    ],
  },
  {
    category: 'Skin',
    plans: [
      {
        name: 'Glow Essentials',
        price: '₹899',
        unit: '/session',
        features: ['Classic Facial', 'Cleanup', 'Steam Therapy', 'Face Massage'],
        popular: false,
      },
      {
        name: 'Hydra Radiance',
        price: '₹2,199',
        unit: '/session',
        features: ['Hydra Facial', 'Deep Hydration Boost', 'Detan Treatment', 'Sun Protection Finish'],
        popular: true,
      },
      {
        name: 'Skin Renewal',
        price: '₹3,499',
        unit: '/session',
        features: ['Advanced Resurfacing Facial', 'LED Light Therapy', 'Custom Mask', 'Take-Home Skincare Kit'],
        popular: false,
      },
    ],
  },
  {
    category: 'Bridal',
    plans: [
      {
        name: 'Bridal Glow',
        price: '₹14,999',
        unit: '/package',
        features: ['Pre-Bridal Skin Prep', 'Hair Spa', 'Manicure & Pedicure', 'Party Makeup Trial'],
        popular: false,
      },
      {
        name: 'Bridal Signature',
        price: '₹29,999',
        unit: '/package',
        features: ['HD Bridal Makeup', 'Hair Styling & Draping', 'Pre-Bridal Facial Series', 'Nail Art', 'On-Day Touch-Up Kit'],
        popular: true,
      },
      {
        name: 'Bridal Elite',
        price: '₹49,999',
        unit: '/package',
        features: ['Airbrush Bridal Makeup', 'Full Hair & Skin Prep Series', 'Draping & Styling', 'Dedicated Stylist On-Day', 'Family Makeup Add-ons'],
        popular: false,
      },
    ],
  },
]

export const REVIEWS = [
  {
    name: 'Ananya Rao',
    role: 'Regular Client',
    rating: 5,
    text: 'Bloom genuinely feels like a five-star spa. The hair spa treatment left my hair softer than it has been in years, and the staff remembered my preferences from last time.',
    image: 'https://i.pravatar.cc/100?img=47',
  },
  {
    name: 'Rohan Mehta',
    role: 'Hair Color Client',
    rating: 5,
    text: 'I was nervous about going unisex for the first time, but the stylists here are true professionals. My color came out exactly how I imagined it.',
    image: 'https://i.pravatar.cc/100?img=12',
  },
  {
    name: 'Priya Sharma',
    role: 'Bridal Client',
    rating: 5,
    text: 'My bridal makeup lasted the entire wedding day without a single touch-up. The team was patient, kind, and incredibly skilled under pressure.',
    image: 'https://i.pravatar.cc/100?img=32',
  },
  {
    name: 'Karthik Iyer',
    role: 'Grooming Client',
    rating: 5,
    text: 'The attention to hygiene is the first thing I noticed. Every tool was sanitized in front of me. The haircut itself was the best I have had in this city.',
    image: 'https://i.pravatar.cc/100?img=15',
  },
  {
    name: 'Sneha Reddy',
    role: 'Skin Care Client',
    rating: 5,
    text: 'The Hydra Facial here is worth every rupee. My skin felt plump and bright for weeks afterward. The ambience alone makes you feel pampered.',
    image: 'https://i.pravatar.cc/100?img=45',
  },
  {
    name: 'Aditya Verma',
    role: 'Spa Client',
    rating: 5,
    text: 'I came in stressed from work and left feeling like a completely different person. The massage therapist was excellent and the space is so calming.',
    image: 'https://i.pravatar.cc/100?img=8',
  },
]

export const GALLERY_IMAGES = [
  { src: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=800&auto=format&fit=crop', alt: 'Luxury salon interior with gold accents', tall: true },
  { src: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=800&auto=format&fit=crop', alt: 'Hair styling in progress' },
  { src: 'https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?q=80&w=800&auto=format&fit=crop', alt: 'Facial treatment session' },
  { src: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=800&auto=format&fit=crop', alt: 'Manicure and nail art', tall: true },
  { src: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=800&auto=format&fit=crop', alt: 'Bridal makeup application' },
  { src: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&auto=format&fit=crop', alt: 'Salon reception lounge' },
  { src: 'https://images.unsplash.com/photo-1470259078422-826894b933aa?q=80&w=800&auto=format&fit=crop', alt: 'Hair coloring process', tall: true },
  { src: 'https://images.unsplash.com/photo-1519415943484-9fa1873496d4?q=80&w=800&auto=format&fit=crop', alt: 'Relaxing spa treatment room' },
]

export const SERVICE_OPTIONS = [
  'Haircut & Styling',
  'Hair Spa',
  'Hair Coloring',
  'Keratin Treatment',
  'Facial / Hydra Facial',
  'Manicure & Pedicure',
  'Bridal Makeup',
  'Party Makeup',
  'Threading & Brows',
  'Waxing & Body Care',
]
