/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, 
  Phone, 
  Clock, 
  Menu, 
  X, 
  Scissors, 
  Sparkles, 
  Flower2, 
  Droplets,
  HeartHandshake,
  Star,
  Quote,
  Instagram,
  Facebook,
  Twitter,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Custom Icons ---
const WhatsAppIcon = ({ size = 24, className = "currentColor" }: { size?: number, className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
  </svg>
);

// --- Constants & Data ---

const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Reviews', href: '#reviews' },
  { name: 'Contact', href: '#contact' },
];

const SERVICES = [
  {
    title: 'Hair Cutting & Styling',
    description: 'Precision cuts and modern styling tailored to your unique face shape and lifestyle.',
    icon: Scissors,
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=1469&auto=format&fit=crop',
  },
  {
    title: 'Facial & Skin Care',
    description: 'Rejuvenating facials and skincare routines to give you a glowing, youthful complexion.',
    icon: Sparkles,
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1470&auto=format&fit=crop',
  },
  {
    title: 'Bridal Makeup',
    description: 'Flawless, long-lasting bridal makeup to make your special day truly unforgettable.',
    icon: HeartHandshake,
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=1471&auto=format&fit=crop',
  },
  {
    title: 'Hair Coloring',
    description: 'Expert color blending, highlights, balayage, and full dye treatments.',
    icon: Droplets,
    image: 'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?q=80&w=1436&auto=format&fit=crop',
  },
];

const GALLERY_IMAGES = [
  { url: 'https://storage.googleapis.com/aistudio-build-prod-artifacts/images/3f19177a-edb4-4fac-9df7-edfa4eade7f8.jpeg', category: 'Interior' },
  { url: 'https://storage.googleapis.com/aistudio-build-prod-artifacts/images/c2f7b822-1b15-46f9-aa2b-badef0bf603e.jpeg', category: 'Interior' },
  { url: 'https://images.unsplash.com/photo-1595476108010-b4d1f10d5e43?q=80&w=1287&auto=format&fit=crop', category: 'Hair' },
  { url: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=1374&auto=format&fit=crop', category: 'Makeup' },
  { url: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=1469&auto=format&fit=crop', category: 'Styling' },
  { url: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1470&auto=format&fit=crop', category: 'Skin Care' },
];

const GALLERY_CATEGORIES = ['All', 'Hair', 'Makeup', 'Skin Care', 'Styling', 'Interior'];

const REVIEWS = [
  {
    name: 'Anjali Sharma',
    text: 'Absolutely loved the bridal makeup! They made my special day even more gorgeous. The staff is extremely polite and professional.',
    rating: 5,
  },
  {
    name: 'Priya Singh',
    text: 'Best salon in Jamui. The interior is beautiful and very welcoming. My haircut and styling was exactly what I wanted. Highly recommended.',
    rating: 5,
  },
  {
    name: 'Neha Verma',
    text: 'Got a facial treatment and it was so refreshing. The environment is so peaceful and clean. Will definitely be visiting again.',
    rating: 5,
  },
];

// --- Components ---

function Button({ children, className, variant = 'primary', ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'outline' }) {
  return (
    <button 
      className={cn(
        "px-6 py-3 rounded-none font-medium tracking-wide transition-all duration-300 flex items-center justify-center gap-2 relative overflow-hidden group",
        variant === 'primary' 
          ? "bg-gold-500 text-zinc-950 hover:bg-gold-400 shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_30px_rgba(245,158,11,0.6)]" 
          : "border-2 border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-zinc-950",
        className
      )}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  );
}

function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="text-center mb-16">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-3xl md:text-5xl font-serif font-bold text-white mb-4"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.div 
          initial={{ opacity: 0, w: 0 }}
          whileInView={{ opacity: 1, w: "100%" }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center items-center gap-4"
        >
          <div className="h-[1px] w-12 bg-gold-500/50"></div>
          <p className="text-gold-500 uppercase tracking-widest text-sm font-semibold">{subtitle}</p>
          <div className="h-[1px] w-12 bg-gold-500/50"></div>
        </motion.div>
      )}
    </div>
  );
}

// --- Main Pages Sections ---

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredGallery = GALLERY_IMAGES.filter(img => activeFilter === 'All' || img.category === activeFilter);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 selection:bg-gold-500/30">
      {/* --- Navigation --- */}
      <nav 
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b border-white/5",
          isScrolled ? "bg-zinc-950/90 backdrop-blur-md py-4 shadow-xl" : "bg-transparent py-6"
        )}
      >
        <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 group">
            <span className="text-2xl md:text-3xl font-serif font-bold tracking-wider text-white transition-colors duration-300 group-hover:text-gold-500">
              ZOOM
            </span>
            <span className="text-2xl md:text-3xl font-serif font-light tracking-widest text-gold-500">
              SALOON
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            <ul className="flex gap-8 text-sm font-medium uppercase tracking-widest text-zinc-300">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    className="hover:text-gold-500 transition-colors duration-300 focus:outline-none"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <Button className="py-2.5 px-6 text-sm">Book Now</Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-zinc-300 hover:text-gold-500 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-zinc-950 pt-24 px-6 md:hidden flex flex-col items-center gap-8"
          >
            <ul className="flex flex-col items-center gap-6 text-lg font-medium uppercase tracking-widest text-zinc-300">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    className="hover:text-gold-500 transition-colors duration-300 focus:outline-none block py-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <Button className="w-full max-w-xs" onClick={() => setIsMobileMenuOpen(false)}>Book Appointment</Button>
          </motion.div>
        )}
      </AnimatePresence>


      {/* --- Hero Section --- */}
      <section id="home" className="relative min-h-screen flex items-center pt-24 md:pt-0 overflow-hidden bg-zinc-950">
        {/* Background Logo */}
        <div className="absolute z-0 flex items-center justify-center inset-0 pointer-events-none opacity-[0.03] transform scale-110 -translate-y-10">
           <h1 className="text-[20vw] font-serif font-black text-white whitespace-nowrap leading-none tracking-tighter">
             ZOOM
           </h1>
        </div>

        <div className="container mx-auto px-6 max-w-7xl relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            
            {/* Text Content */}
            <div className="max-w-2xl pt-10 md:pt-0">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-[2px] w-12 bg-gold-500"></div>
                  <span className="text-gold-500 uppercase tracking-[0.2em] font-medium text-xs">Premium Beauty Parlour</span>
                </div>
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-white leading-[1.1] mb-6 shadow-black drop-shadow-lg">
                  Curate Your <br />
                  <span className="italic font-light text-zinc-300">Beauty</span> & <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 to-gold-600">Style.</span>
                </h1>
                <p className="text-base sm:text-lg text-zinc-400 mb-10 max-w-lg font-light leading-relaxed">
                  Step into ZOOM SALOON. Experience world-class styling, luxury treatments, and a relaxing ambiance designed exclusively for you.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-5">
                  <Button className="px-8 py-4 text-sm" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                    Book Appointment <ChevronRight size={18} />
                  </Button>
                  <div className="flex items-center gap-4 text-zinc-300 ml-0 sm:ml-4 mt-4 sm:mt-0">
                    <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center">
                      <Phone size={18} className="text-gold-500"/>
                    </div>
                    <div>
                       <p className="text-xs text-zinc-500 uppercase tracking-wider">Call for booking</p>
                       <p className="text-sm font-semibold text-white">+91 94730 45995</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Visual Content - Offset Images */}
            <div className="relative h-[60vh] lg:h-[80vh] w-full hidden md:block">
               <motion.div 
                 initial={{ opacity: 0, scale: 0.9, y: 20 }}
                 animate={{ opacity: 1, scale: 1, y: 0 }}
                 transition={{ duration: 1, delay: 0.2 }}
                 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-[70%] z-10"
               >
                  <img 
                    src="https://storage.googleapis.com/aistudio-build-prod-artifacts/images/3f19177a-edb4-4fac-9df7-edfa4eade7f8.jpeg" 
                    alt="ZOOM SALOON Interior" 
                    className="w-full h-full object-cover rounded-t-[100px] shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/5 grayscale-[0.2]"
                  />
               </motion.div>

               <motion.div 
                 initial={{ opacity: 0, x: -30 }}
                 animate={{ opacity: 1, x: 0 }}
                 transition={{ duration: 1, delay: 0.5 }}
                 className="absolute bottom-10 -left-10 w-56 aspect-square z-20"
               >
                 <img 
                   src="https://storage.googleapis.com/aistudio-build-prod-artifacts/images/c2f7b822-1b15-46f9-aa2b-badef0bf603e.jpeg"
                   alt="ZOOM SALOON Logo"
                   className="w-full h-full object-cover border-4 border-zinc-950 shadow-2xl"
                 />
               </motion.div>

               <motion.div 
                 initial={{ opacity: 0, x: 30 }}
                 animate={{ opacity: 1, x: 0 }}
                 transition={{ duration: 1, delay: 0.7 }}
                 className="absolute top-32 -right-4 bg-zinc-900/90 backdrop-blur-md border border-white/10 p-5 shadow-xl z-20 flex items-center gap-4 rounded-sm"
               >
                 <div className="bg-gold-500 rounded-full p-3 text-zinc-950">
                   <Star size={24} fill="currentColor" />
                 </div>
                 <div>
                    <p className="text-white font-serif font-bold text-lg">4.9/5</p>
                    <p className="text-zinc-400 text-[10px] uppercase tracking-widest font-semibold">Client Rating</p>
                 </div>
               </motion.div>
            </div>
            
          </div>
        </div>
        
        {/* Scroll indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-zinc-500 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-widest font-medium">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-currentColor to-transparent"></div>
        </motion.div>
      </section>


      {/* --- About Section --- */}
      <section id="about" className="py-24 md:py-32 bg-zinc-950">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              {/* Main Image */}
              <div className="relative z-10 pr-12 pb-12">
                <img 
                  src="https://storage.googleapis.com/aistudio-build-prod-artifacts/images/3f19177a-edb4-4fac-9df7-edfa4eade7f8.jpeg" 
                  alt="ZOOM SALOON Reception" 
                  className="w-full aspect-[4/5] object-cover shadow-2xl"
                />
                
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-3/4 h-3/4 border-2 border-gold-500 -z-10 translate-x-4 translate-y-4"></div>
                <div className="absolute bottom-0 right-0 bg-zinc-900 border border-white/10 p-6 md:p-8 shadow-2xl z-20 max-w-xs">
                  <div className="text-gold-500 mb-2">
                    <Star size={32} fill="currentColor" />
                  </div>
                  <h4 className="text-xl font-serif font-bold text-white mb-2">Top Rated</h4>
                  <p className="text-zinc-400 text-sm">Professional beauty services ensuring 100% customer satisfaction.</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="h-[2px] w-12 bg-gold-500"></div>
                <span className="text-gold-500 uppercase tracking-widest font-semibold text-sm">About Us</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-white leading-tight mb-8">
                Discover the ultimate Salon <span className="italic text-gold-500">experience</span>
              </h2>
              
              <div className="space-y-6 text-zinc-300 font-light leading-relaxed mb-10">
                <p>
                  Welcome to ZOOM SALOON, the premier beauty parlour situated in the heart of Jamui, Bihar. We are dedicated to providing you with a luxurious and welcoming environment where you can unwind and rejuvenate.
                </p>
                <p>
                  Our team of highly skilled and passionate professionals excel in delivering personalized beauty services. From contemporary haircuts and vibrant coloring to flawless bridal makeup and rejuvenating skin care, we ensure every detail is tailored to perfection.
                </p>
                <p className="font-medium text-white border-l-2 border-gold-500 pl-4 py-1">
                  "Our philosophy is simple: we believe that everyone deserves to feel beautiful, confident, and empowered."
                </p>
              </div>

              <div className="grid grid-cols-2 gap-8 mb-10">
                <div>
                  <h4 className="text-3xl font-serif font-bold text-white mb-1">5+</h4>
                  <p className="text-sm font-medium text-gold-500 uppercase tracking-wider">Years Experience</p>
                </div>
                <div>
                  <h4 className="text-3xl font-serif font-bold text-white mb-1">1k+</h4>
                  <p className="text-sm font-medium text-gold-500 uppercase tracking-wider">Happy Clients</p>
                </div>
              </div>

              <Button>Discover More</Button>
            </motion.div>

          </div>
        </div>
      </section>


      {/* --- Services Section --- */}
      <section id="services" className="py-24 md:py-32 bg-zinc-900 border-y border-white/5 relative overflow-hidden">
        {/* Background Decorative */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gold-500/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>

        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <SectionHeading title="Our Premium Services" subtitle="What We Offer" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div 
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group relative bg-zinc-950 border border-white/5 overflow-hidden transition-all duration-300 hover:border-gold-500/50 hover:shadow-2xl hover:shadow-gold-500/10"
                >
                  {/* Image Header */}
                  <div className="h-48 relative overflow-hidden">
                    <div className="absolute inset-0 bg-zinc-950/40 group-hover:bg-zinc-950/20 transition-all duration-500 z-10"></div>
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute -bottom-6 right-6 w-16 h-16 bg-zinc-950 flex items-center justify-center z-20 border-t border-l border-white/10 group-hover:bg-gold-500 transition-colors duration-300">
                      <Icon className="text-gold-500 group-hover:text-zinc-950 transition-colors duration-300" size={28} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8 pt-10">
                    <h3 className="text-xl font-serif font-bold text-white mb-3 group-hover:text-gold-500 transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-zinc-400 font-light text-sm leading-relaxed mb-6">
                      {service.description}
                    </p>
                    <a href="#contact" className="inline-flex items-center gap-2 text-sm font-semibold tracking-wider uppercase text-white hover:text-gold-500 transition-colors duration-300">
                      Book Now <ChevronRight size={16} />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* --- Promotional Banner --- */}
      <section className="relative py-20 bg-zinc-950">
        <div className="absolute inset-0">
          <img 
            src="https://storage.googleapis.com/aistudio-build-prod-artifacts/images/3f19177a-edb4-4fac-9df7-edfa4eade7f8.jpeg" 
            alt="Promotion" 
            className="w-full h-full object-cover opacity-20 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-900/80 to-zinc-950"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6">Ready to reinvent your look?</h2>
            <p className="text-zinc-300 max-w-xl mx-auto mb-10">Book an appointment today and let our expert stylists transform your appearance with our premium salon treatments.</p>
            <Button className="mx-auto text-lg px-8 py-4">Call +91 94730 45995 to Book</Button>
          </motion.div>
        </div>
      </section>


      {/* --- Gallery Section --- */}
      <section id="gallery" className="py-24 md:py-32 bg-zinc-950 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-7xl">
          <SectionHeading title="Style Gallery" subtitle="Our Work" />

          {/* Filter buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {GALLERY_CATEGORIES.map(category => (
              <button 
                key={category}
                onClick={() => setActiveFilter(category)}
                className={cn(
                  "px-6 py-2 text-sm font-medium tracking-wide transition-all duration-300 border",
                  activeFilter === category 
                    ? "bg-gold-500 text-zinc-950 border-gold-500" 
                    : "text-zinc-400 border-white/10 hover:border-gold-500/50 hover:text-white"
                )}
              >
                {category}
              </button>
            ))}
          </div>

          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredGallery.map((img) => {
                // Find original index for lightbox
                const originalIndex = GALLERY_IMAGES.findIndex(g => g.url === img.url);

                return (
                  <motion.div 
                    layout
                    key={img.url}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className="group relative aspect-[4/5] overflow-hidden bg-zinc-900 cursor-pointer"
                    onClick={() => setLightboxIndex(originalIndex)}
                  >
                    <img 
                      src={img.url} 
                      alt={`Gallery piece - ${img.category}`} 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-zinc-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-4">
                      <div className="w-12 h-12 rounded-full border border-gold-500 text-gold-500 flex items-center justify-center transform scale-50 group-hover:scale-100 transition-transform duration-500">
                        <Instagram size={20} />
                      </div>
                      <span className="text-white font-medium tracking-wider uppercase text-sm translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                        {img.category}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
          
          <div className="mt-12 text-center">
            <Button variant="outline" className="mx-auto">Follow our Instagram <Instagram size={18} className="ml-2" /></Button>
          </div>
        </div>
      </section>


      {/* --- Reviews Section --- */}
      <section id="reviews" className="py-24 md:py-32 bg-zinc-900 relative">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold-500/30 to-transparent"></div>
        
        <div className="container mx-auto px-6 max-w-7xl">
          <SectionHeading title="Client Testimonials" subtitle="Words of Love" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((review, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-zinc-950 p-8 md:p-10 border border-white/5 relative"
              >
                <div className="absolute top-6 right-8 text-gold-500/20">
                  <Quote size={64} className="rotate-180" />
                </div>
                
                <div className="flex gap-1 mb-6 relative z-10">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={18} className="text-gold-500 fill-gold-500" />
                  ))}
                </div>
                
                <p className="text-zinc-300 font-light italic leading-relaxed mb-8 relative z-10">
                  "{review.text}"
                </p>
                
                <div className="flex justify-between items-center relative z-10 border-t border-white/10 pt-6">
                  <h5 className="font-serif font-bold text-white">{review.name}</h5>
                  <span className="text-xs uppercase tracking-widest text-gold-500 font-medium">Verified</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Contact & Location Section --- */}
      <section id="contact" className="py-24 md:py-32 bg-zinc-950 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="h-[2px] w-12 bg-gold-500"></div>
                <span className="text-gold-500 uppercase tracking-widest font-semibold text-sm">Get in Touch</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-8">Book your Visit</h2>
              <p className="text-zinc-400 mb-10 font-light">Fill out the form below to request an appointment. We will contact you back to confirm your booking.</p>

              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-zinc-300">Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      className="w-full bg-zinc-900 border border-white/10 text-white px-4 py-3 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-medium text-zinc-300">Phone</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      className="w-full bg-zinc-900 border border-white/10 text-white px-4 py-3 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors"
                      placeholder="Your phone number"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="service" className="text-sm font-medium text-zinc-300">Service Required</label>
                  <select 
                    id="service" 
                    className="w-full bg-zinc-900 border border-white/10 text-white px-4 py-3 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors appearance-none"
                  >
                    <option value="">Select a service...</option>
                    <option value="hair">Hair Cutting & Styling</option>
                    <option value="facial">Facial & Skin Care</option>
                    <option value="bridal">Bridal Makeup</option>
                    <option value="coloring">Hair Coloring</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-zinc-300">Message (Optional)</label>
                  <textarea 
                    id="message" 
                    rows={4}
                    className="w-full bg-zinc-900 border border-white/10 text-white px-4 py-3 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors resize-none"
                    placeholder="Any specific requests?"
                  ></textarea>
                </div>

                <Button type="submit" className="w-full">
                  Submit Request
                </Button>
              </form>
            </motion.div>

            {/* Info & Map */}
            <motion.div
               initial={{ opacity: 0, x: 30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
               className="flex flex-col h-full"
            >
              <div className="bg-zinc-900 p-8 border border-white/5 mb-8">
                <h3 className="text-2xl font-serif font-bold text-white mb-6">Contact Information</h3>
                
                <div className="space-y-6">
                  <div className="flex gap-4 items-start">
                    <div className="bg-zinc-950 p-3 text-gold-500 shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="text-white font-medium mb-1">Our Location</h4>
                      <p className="text-zinc-400 font-light max-w-[250px]">
                        Fazal Complex, Court Road, Jamui, Bihar 811307, India
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4 items-start">
                    <div className="bg-zinc-950 p-3 text-gold-500 shrink-0">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h4 className="text-white font-medium mb-1">Call Us</h4>
                      <a href="tel:+919473045995" className="text-zinc-400 font-light hover:text-gold-500 transition-colors">
                        +91 94730 45995
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start">
                    <div className="bg-zinc-950 p-3 text-gold-500 shrink-0">
                      <Clock size={24} />
                    </div>
                    <div>
                      <h4 className="text-white font-medium mb-1">Opening Hours</h4>
                      <p className="text-zinc-400 font-light">
                        Mon - Sun: 10:00 AM - 8:00 PM <br/>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map embed */}
              <div className="bg-zinc-900 border border-white/5 flex-grow relative min-h-[300px]">
                 <iframe 
                    title="ZOOM SALOON location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115456.9037300481!2d86.13600649726562!3d24.919864200000005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f15fed71cc32b9%3A0xe5a1bdfd9afcace5!2sZoom%20Salon!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                    width="100%" 
                    height="100%" 
                    className="absolute inset-0 border-0 opacity-80 mix-blend-luminosity hover:mix-blend-normal hover:opacity-100 transition-all duration-500"
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="bg-black pt-16 pb-8 border-t border-white/10">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 relative">
            <div className="md:col-span-1">
              <a href="#" className="flex items-center gap-2 mb-6 group">
                <span className="text-2xl font-serif font-bold tracking-wider text-white transition-colors duration-300 group-hover:text-gold-500">
                  ZOOM
                </span>
                <span className="text-2xl font-serif font-light tracking-widest text-gold-500">
                  SALOON
                </span>
              </a>
              <p className="text-zinc-400 font-light text-sm mb-6 leading-relaxed">
                Your premier destination for luxury beauty treatments, styling, and absolute relaxation in Jamui.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:bg-gold-500 hover:text-black transition-all duration-300">
                  <Facebook size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:bg-gold-500 hover:text-black transition-all duration-300">
                  <Instagram size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:bg-gold-500 hover:text-black transition-all duration-300">
                  <Twitter size={18} />
                </a>
                <a href="https://wa.me/919473045995" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:bg-[#25D366] hover:text-white transition-all duration-300">
                  <WhatsAppIcon size={18} />
                </a>
              </div>
            </div>

            <div className="md:col-span-1">
              <h4 className="text-white font-serif font-bold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {NAV_LINKS.map(link => (
                  <li key={link.name}>
                    <a href={link.href} className="text-zinc-400 hover:text-gold-500 text-sm transition-colors block">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2 relative">
                <h4 className="text-white font-serif font-bold text-lg mb-6">Visit Us</h4>
                <div className="grid sm:grid-cols-2 gap-8">
                  <div>
                    <h5 className="text-white text-sm font-medium mb-3 uppercase tracking-wider">Address</h5>
                    <p className="text-zinc-400 text-sm font-light leading-relaxed">
                      Fazal Complex, Court Road,<br/>
                      Jamui, Bihar 811307,<br/> 
                      India
                    </p>
                  </div>
                  <div>
                    <h5 className="text-white text-sm font-medium mb-3 uppercase tracking-wider">Contact</h5>
                    <p className="text-zinc-400 text-sm font-light leading-relaxed mb-2">
                       +91 94730 45995
                    </p>
                    <a href="https://maps.app.goo.gl/pHxA5JnJHzANZEtWA" target="_blank" rel="noopener noreferrer" className="text-gold-500 hover:text-gold-400 text-sm font-medium transition-colors inline-block border-b border-gold-500/30 hover:border-gold-400">
                      View Google Business Profile
                    </a>
                  </div>
                </div>
            </div>
            
            {/* Massive background text */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-[0.02] text-[15vw] font-serif font-bold whitespace-nowrap overflow-hidden w-full text-center">
              ZOOM
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-zinc-500 text-sm font-light">
              &copy; 2026 ZOOM SALOON. All Rights Reserved.
            </p>
            <div className="flex gap-6 text-sm font-light text-zinc-500">
              <a href="#" className="hover:text-gold-500 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-gold-500 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* --- Lightbox Modal --- */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-zinc-950/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          >
            <button 
              className="absolute top-6 right-6 text-zinc-400 hover:text-white transition-colors z-[110]"
              onClick={() => setLightboxIndex(null)}
            >
              <X size={36} />
            </button>

            <button 
              className="absolute left-4 md:left-10 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white transition-colors disabled:opacity-30 p-2 z-[110]"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(prev => prev !== null && prev > 0 ? prev - 1 : GALLERY_IMAGES.length - 1);
              }}
            >
              <ChevronLeft size={48} />
            </button>

            <button 
              className="absolute right-4 md:right-10 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white transition-colors disabled:opacity-30 p-2 z-[110]"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(prev => prev !== null && prev < GALLERY_IMAGES.length - 1 ? prev + 1 : 0);
              }}
            >
              <ChevronRight size={48} />
            </button>

            <div 
              className="absolute inset-0 z-[100]" 
              onClick={() => setLightboxIndex(null)}
            ></div>

            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative z-[105] max-w-5xl w-full max-h-[85vh] flex flex-col items-center justify-center pointer-events-none"
            >
              <img 
                src={GALLERY_IMAGES[lightboxIndex].url}
                alt={`Gallery image ${lightboxIndex + 1}`}
                className="max-w-full max-h-[80vh] object-contain shadow-2xl pointer-events-auto"
              />
              <p className="text-gold-500 tracking-widest uppercase text-sm mt-6 font-medium bg-zinc-950/50 px-4 py-2 rounded pointer-events-auto">
                {GALLERY_IMAGES[lightboxIndex].category}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- Floating WhatsApp Button --- */}
      <a 
        href="https://wa.me/919473045995" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg hover:scale-110 hover:shadow-2xl hover:bg-[#22bf5b] transition-all duration-300"
        aria-label="Chat on WhatsApp"
      >
        <WhatsAppIcon size={32} />
      </a>
    </div>
  );
}
