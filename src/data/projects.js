import { images } from './images'

// Sample project data. Replace names, locations and photos with real work.
export const projects = [
  {
    id: 'modern-independent-house',
    name: 'Modern Independent House',
    location: 'Coimbatore, Tamil Nadu',
    category: 'Residential',
    image: images.projects.independent,
    short: 'A bright 3 BHK home with clean lines, deep balconies and a courtyard garden.',
    details:
      'Designed for a young family on a 30x50 plot, this home brings natural light into every room through large windows and a double-height living area. Deep balconies keep interiors cool, while a small courtyard garden gives the family a calm green corner.',
    facts: { Area: '2,400 sq ft', Duration: '10 months', Type: 'Independent House' },
  },
  {
    id: 'luxury-villa',
    name: 'Luxury Villa',
    location: 'Bengaluru, Karnataka',
    category: 'Villa',
    image: images.projects.villa,
    short: 'A spacious 4 BHK villa with a private pool, landscaped lawn and home theatre.',
    details:
      'A premium villa planned around entertaining and privacy. Stone cladding, warm timber details and a private pool deck define the exterior, while the interiors focus on spacious, light-filled living and dining areas.',
    facts: { Area: '5,200 sq ft', Duration: '16 months', Type: 'Luxury Villa' },
  },
  {
    id: 'contemporary-duplex-house',
    name: 'Contemporary Duplex House',
    location: 'Chennai, Tamil Nadu',
    category: 'Duplex',
    image: images.projects.duplex,
    position: 'center 62%',
    short: 'A two-floor family home with glass balconies, warm timber accents and a covered car porch.',
    details:
      'Built on a compact urban plot, this duplex uses vertical space smartly. Large glass openings and a cantilevered balcony bring in light, timber cladding adds warmth to the white facade, and a covered porch with a landscaped entry makes a welcoming arrival.',
    facts: { Area: '3,100 sq ft', Duration: '12 months', Type: 'Duplex' },
  },
  {
    id: 'traditional-indian-home',
    name: 'Traditional Indian Home',
    location: 'Kochi, Kerala',
    category: 'Traditional',
    image: images.projects.traditional,
    position: 'center 45%',
    short: 'A Kerala-style home with clay-tile roofs, a timber verandah and a green terrace.',
    details:
      'Inspired by classic South Indian homes, this project features sloped clay-tile roofing, warm timber panelling and louvred windows, a pillared verandah and a landscaped terrace, combined with modern plumbing, wiring and safety standards.',
    facts: { Area: '3,600 sq ft', Duration: '14 months', Type: 'Traditional Home' },
  },
  {
    id: 'modern-apartment',
    name: 'Modern Apartment',
    location: 'Hyderabad, Telangana',
    category: 'Apartment',
    image: images.projects.apartment,
    short: 'A smart 2 BHK apartment interior with built-in storage and soft lighting.',
    details:
      'A complete apartment makeover focused on storage, light and flow. Custom wardrobes, a compact modular kitchen and layered lighting make a modest floor plan feel open and organised.',
    facts: { Area: '1,250 sq ft', Duration: '4 months', Type: 'Apartment Interior' },
  },
  {
    id: 'home-renovation',
    name: 'Home Renovation',
    location: 'Salem, Tamil Nadu',
    category: 'Renovation',
    image: images.projects.renovation,
    short: 'A worn-out old house transformed with timber cladding, a glass balcony and a landscaped entry.',
    details:
      'A neglected old house was renewed with a fresh facade, warm timber cladding, a glass-fronted balcony, upgraded electrical and plumbing, and a landscaped entry with lit steps, giving the family a modern home without rebuilding.',
    facts: { Area: '1,800 sq ft', Duration: '5 months', Type: 'Renovation' },
  },
]
