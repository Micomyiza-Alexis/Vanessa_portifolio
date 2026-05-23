import { FaInstagram, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa';
import { FaBehance } from 'react-icons/fa6';
import {
  FaAward,
  FaBoxesPacking,
  FaBrush,
  FaChartLine,
  FaDesktop,
  FaImages,
  FaLayerGroup,
  FaPenNib,
  FaPhotoFilm,
  FaPlay,
  FaRegImages,
  FaRegObjectGroup,
  FaStar,
  FaUsers,
  FaVectorSquare,
} from 'react-icons/fa6';
import { HiOutlineMail } from 'react-icons/hi';

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Services', href: '#services' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export const heroHighlights = [
  'Brand identity systems',
  'Campaign visuals',
  'Editorial layouts',
  'UI polish and motion',
];

export const aboutBullets = [
  'Premium branding with a sharp visual point of view.',
  'Strong editorial sense, balancing typography and composition.',
  'Creative systems that feel luxurious and easy to scale.',
  'Collaboration that turns ideas into refined market-ready visuals.',
];

export const softwareSkills = [
  { name: 'Adobe Photoshop', level: 96, icon: FaPhotoFilm },
  { name: 'Adobe Illustrator', level: 94, icon: FaVectorSquare },
  { name: 'Figma', level: 91, icon: FaDesktop },
  { name: 'InDesign', level: 88, icon: FaLayerGroup },
  { name: 'Canva', level: 85, icon: FaBrush },
  { name: 'Lightroom', level: 82, icon: FaImages },
];

export const designSkills = [
  'Branding',
  'Social Media Design',
  'Logo Design',
  'UI/UX Design',
  'Photo Retouching',
  'Typography',
  'Print Design',
  'Visual Direction',
];

export const portfolioCategories = [
  'All',
  'Branding',
  'Social Media',
  'Posters',
  'Flyers',
  'Packaging',
  'UI/UX',
  'Photo Manipulation',
];

export const projects = [
  {
    id: 1,
    title: 'Nova Atelier Rebrand',
    category: 'Branding',
    description: 'A luxury identity system with a monochrome palette, premium typography, and refined print assets.',
    tools: ['Illustrator', 'InDesign', 'Photoshop'],
    image:
      'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 2,
    title: 'Pulse Social Launch Kit',
    category: 'Social Media',
    description: 'Scroll-stopping social templates designed for product launches and performance campaigns.',
    tools: ['Figma', 'Canva', 'Photoshop'],
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 3,
    title: 'Nocturne Exhibition Poster',
    category: 'Posters',
    description: 'A cinematic poster composition built with contrast, layered type, and atmospheric depth.',
    tools: ['Photoshop', 'Illustrator'],
    image:
      'https://images.unsplash.com/photo-1515041219749-89347f83291a?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 4,
    title: 'Maison Fold Packaging',
    category: 'Packaging',
    description: 'Elegant packaging concepts for a boutique beauty brand with tactile, high-end cues.',
    tools: ['Illustrator', 'Photoshop', 'InDesign'],
    image:
      'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 5,
    title: 'Gridline Landing Experience',
    category: 'UI/UX',
    description: 'A polished product landing page concept focused on hierarchy, conversion, and motion rhythm.',
    tools: ['Figma', 'Illustrator'],
    image:
      'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 6,
    title: 'Afterlight Campaign Flyer',
    category: 'Flyers',
    description: 'Event flyers with a fashion-editorial feel and bold composition for print and digital use.',
    tools: ['InDesign', 'Photoshop'],
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 7,
    title: 'Lumen Photo Manipulation',
    category: 'Photo Manipulation',
    description: 'A surreal visual narrative combining portrait retouching, light sculpting, and compositing.',
    tools: ['Photoshop', 'Lightroom'],
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 8,
    title: 'Studio Social Motion Set',
    category: 'Social Media',
    description: 'Animated post layouts designed to keep premium content fresh and attention-grabbing.',
    tools: ['Figma', 'After Effects'],
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
  },
];

export const testimonials = [
  {
    name: 'Ava Thompson',
    role: 'Creative Director, Solstice Studio',
    review:
      'Vanessa translated our rough concept into a striking identity with excellent typography, clear thinking, and premium detail.',
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Marcus Lee',
    role: 'Founder, Northwave Beauty',
    review:
      'The packaging and social rollout felt cohesive, luxurious, and unmistakably our brand. Exceptional execution throughout.',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Sofia Carter',
    role: 'Marketing Lead, Atelier & Co.',
    review:
      'Her design systems are elegant and highly usable. We shipped faster because the whole visual structure was already solved.',
    image:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=600&q=80',
  },
];

export const services = [
  {
    title: 'Logo Design',
    description: 'Distinctive marks built to feel memorable, scalable, and timeless.',
    icon: FaPenNib,
  },
  {
    title: 'Brand Identity',
    description: 'Complete visual systems with typography, color, and layout discipline.',
    icon: FaLayerGroup,
  },
  {
    title: 'Social Media Design',
    description: 'Campaign-ready content that looks premium across every platform.',
    icon: FaChartLine,
  },
  {
    title: 'Print Design',
    description: 'Editorial, posters, and promotional assets with polished production quality.',
    icon: FaRegImages,
  },
  {
    title: 'Packaging Design',
    description: 'Premium packaging that communicates quality before the product is opened.',
    icon: FaBoxesPacking,
  },
  {
    title: 'Photo Editing',
    description: 'Retouching and compositing tuned for clean, high-end visuals.',
    icon: FaPhotoFilm,
  },
  {
    title: 'Motion Graphics',
    description: 'Subtle motion systems that elevate launches, presentations, and social content.',
    icon: FaPlay,
  },
];

export const stats = [
  { label: 'Projects Completed', value: 120, icon: FaAward },
  { label: 'Happy Clients', value: 78, icon: FaUsers },
  { label: 'Years Experience', value: 7, icon: FaStar },
  { label: 'Designs Created', value: 640, icon: FaRegObjectGroup },
];

export const contactMethods = [
  {
    label: 'Email',
    value: 'vanessa@studioatlas.com',
    href: 'mailto:vanessa@studioatlas.com',
    icon: HiOutlineMail,
  },
  {
    label: 'WhatsApp',
    value: '+1 (555) 018-2147',
    href: 'https://wa.me/15550182147',
    icon: FaWhatsapp,
  },
  {
    label: 'Instagram',
    value: '@vanessastudio',
    href: 'https://instagram.com',
    icon: FaInstagram,
  },
  {
    label: 'Behance',
    value: 'Vanessa Portfolio',
    href: 'https://behance.net',
    icon: FaBehance,
  },
  {
    label: 'LinkedIn',
    value: 'Vanessa Designer',
    href: 'https://linkedin.com',
    icon: FaLinkedinIn,
  },
];

export const socialLinks = [
  { label: 'Instagram', href: 'https://instagram.com', icon: FaInstagram },
  { label: 'Behance', href: 'https://behance.net', icon: FaBehance },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: FaLinkedinIn },
  { label: 'WhatsApp', href: 'https://wa.me/15550182147', icon: FaWhatsapp },
];

export const footerLinks = [
  { label: 'About', href: '#about' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];
