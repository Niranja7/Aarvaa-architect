import { PencilRuler, Building2, Sofa, Hammer, Box } from 'lucide-react'
import { images } from './images'

export const services = [
  {
    id: 'architectural-design',
    title: 'Architectural Design',
    icon: PencilRuler,
    image: images.services.architecture,
    text: 'Thoughtful, Vastu-aware designs that suit your plot, your family and your lifestyle.',
  },
  {
    id: 'residential-construction',
    title: 'Residential Construction',
    icon: Building2,
    image: images.services.construction,
    text: 'Complete house construction with quality materials, skilled crews and strict site supervision.',
  },
  {
    id: 'interior-design',
    title: 'Interior Design',
    icon: Sofa,
    image: images.services.interior,
    text: 'Warm, practical interiors with modular kitchens, wardrobes, lighting and furniture.',
  },
  {
    id: 'renovation-remodeling',
    title: 'Renovation & Remodeling',
    icon: Hammer,
    image: images.services.renovation,
    text: 'Give an older home a fresh look and better layout without starting from scratch.',
  },
  {
    id: '3d-elevation-planning',
    title: '3D Elevation & Planning',
    icon: Box,
    image: images.services.planning,
    text: 'See your home in realistic 3D before construction, with detailed floor plans.',
  },
]
