export type ProjectCategory = 'All' | 'Apartments' | 'Villas' | 'Commercial';

export interface InteriorProject {
  id: string;
  title: string;
  location: string;
  category: Exclude<ProjectCategory, 'All'>;
  areaSqFt: number;
  durationWeeks: number;
  budgetRange: string;
  year: string;
  coverImage: string;
  gallery: string[];
  summary: string;
  highlights: string[];
  materials: string[];
}

export const PROJECTS: InteriorProject[] = [
  {
    id: 'indiranagar-3bhk',
    title: 'The Canopy Residence',
    location: 'Indiranagar, Bangalore',
    category: 'Apartments',
    areaSqFt: 2150,
    durationWeeks: 14,
    budgetRange: '₹22L – ₹26L',
    year: '2026',
    coverImage:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80',
    ],
    summary:
      'A sunlit 3BHK apartment overlooking rain-tree canopies in Indiranagar. Designed for a tech couple who wanted breathable tropical minimalism with concealed storage.',
    highlights: [
      'Custom teak & woven cane wardrobe shutters for cross-ventilation',
      'Open island kitchen with matte quartz and fluted glass crockery unit',
      'Acoustic home office nook tailored for hybrid remote work',
    ],
    materials: ['Burma Teak Veneer', 'Natural Rattan Cane', 'Honed Kota Stone', 'Brushed Brass'],
  },
  {
    id: 'whitefield-villa',
    title: 'Courtyard Villa 42',
    location: 'Whitefield, Bangalore',
    category: 'Villas',
    areaSqFt: 3800,
    durationWeeks: 22,
    budgetRange: '₹42L – ₹48L',
    year: '2026',
    coverImage:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
    ],
    summary:
      'A double-height villa in East Bangalore centered around an indoor-outdoor skylight courtyard, blending warm lime-washed walls with contemporary Indian craft.',
    highlights: [
      'Double-height living room with custom 14-foot linen drapery',
      'Indoor courtyard dining with moisture-resistant terracotta tiles',
      'Master suite with walk-in cedar closet and skylight vanity',
    ],
    materials: ['Lime Plaster', 'Solid White Oak', 'Handmade Terracotta', 'Linen Upholstery'],
  },
  {
    id: 'koramangala-studio',
    title: 'Roast & Clay Roastery',
    location: 'Koramangala 4th Block, Bangalore',
    category: 'Commercial',
    areaSqFt: 1450,
    durationWeeks: 10,
    budgetRange: '₹16L – ₹19L',
    year: '2025',
    coverImage:
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=1200&q=80',
    ],
    summary:
      'A specialty coffee bar and co-working lounge in Koramangala built on a tight timeline using durable, locally sourced Karnataka granite and micro-cement.',
    highlights: [
      'Monolithic Sadarahalli granite espresso counter',
      'Integrated power & acoustic baffling for laptop-friendly seating',
      'Warm indirect cove lighting transitioning from day to evening',
    ],
    materials: ['Sadarahalli Granite', 'Micro-cement', 'Ash Wood', 'Blackened Steel'],
  },
  {
    id: 'sadashivanagar-penthouse',
    title: 'Sankey Terraces Penthouse',
    location: 'Sadashivanagar, Bangalore',
    category: 'Apartments',
    areaSqFt: 3100,
    durationWeeks: 18,
    budgetRange: '₹34L – ₹39L',
    year: '2025',
    coverImage:
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    ],
    summary:
      'A serene multi-generational residence near Sankey Tank, designed with barrier-free circulation, warm walnut joinery, and a lush wrap-around terrace.',
    highlights: [
      'Anti-skid Italian porcelain & warm walnut wall panelling',
      'Modular puja alcove with backlit jaali screen',
      'Weatherproof teak pergola & outdoor seating on the terrace deck',
    ],
    materials: ['American Walnut', 'Italian Porcelain', 'CNC Brass Jaali', 'Outdoor Teak'],
  },
  {
    id: 'jayanagar-heritage',
    title: '4th Block Heritage Remodel',
    location: 'Jayanagar, Bangalore',
    category: 'Villas',
    areaSqFt: 2600,
    durationWeeks: 16,
    budgetRange: '₹26L – ₹31L',
    year: '2025',
    coverImage:
      'https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1616137466211-f939a420be84?auto=format&fit=crop&w=1200&q=80',
    ],
    summary:
      'Restoring a 1990s Jayanagar independent house while preserving its original Athangudi-inspired mosaic spirit and upgrading kitchen, lighting, and storage.',
    highlights: [
      'Restored red-oxide & Athangudi tile accents in the foyer',
      'Full electrical, plumbing, and modular kitchen modernization',
      'Custom teakwood swing (jhoola) overlooking the front garden',
    ],
    materials: ['Athangudi Tiles', 'Reclaimed Teak', 'Matte Laminate', 'Wrought Iron'],
  },
  {
    id: 'hebbal-office',
    title: 'Northside Design & Tech Hub',
    location: 'Hebbal, Bangalore',
    category: 'Commercial',
    areaSqFt: 2900,
    durationWeeks: 12,
    budgetRange: '₹24L – ₹28L',
    year: '2026',
    coverImage:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80',
    ],
    summary:
      'A 35-seat boutique product studio near Manyata Tech Park featuring biophilic planters, acoustic phone booths, and warm collaborative lounges.',
    highlights: [
      'Acoustic PET felt ceiling baffles in warm terracotta & charcoal',
      'Modular birch-ply workstations with concealed cable management',
      'Glass-partitioned boardroom with writable matte wall',
    ],
    materials: ['Birch Plywood', 'Acoustic PET Felt', 'Powder-coated Steel', 'Indoor Planters'],
  },
];

export interface ServiceItem {
  title: string;
  description: string;
  timeline: string;
}

export const SERVICES: ServiceItem[] = [
  {
    title: 'Turnkey Home Interiors',
    description:
      'End-to-end design, 3D visualization, civil work, modular kitchens, wardrobes, and final styling for 2BHK, 3BHK, and villas across Bangalore.',
    timeline: '10 – 18 Weeks',
  },
  {
    title: 'Design-Only & 3D Consultation',
    description:
      'Complete architectural layouts, material boards, electrical/plumbing drawings, and contractor-ready BOQs if you prefer managing execution yourself.',
    timeline: '3 – 5 Weeks',
  },
  {
    title: 'Boutique Commercial & Cafes',
    description:
      'Thoughtful, durable interiors for cafes, studios, clinics, and boutique offices across Indiranagar, Koramangala, and Whitefield.',
    timeline: '8 – 14 Weeks',
  },
];
