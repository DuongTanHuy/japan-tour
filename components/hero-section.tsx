'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import Image from 'next/image';
import { GlobeIcon, InstagramIcon, FacebookIcon, TelegramIcon } from './ui/icons';

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const mountainY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const stripX = useTransform(scrollYProgress, [0, 1], ['0%', '-40%']);

  const cards = [
    { title: '3 cities in Japan', desc: 'Osaka, Kyoto, Tokyo', img: 'https://picsum.photos/seed/kyoto/400/300' },
    { title: '10 days', desc: 'Curated itinerary', img: 'https://picsum.photos/seed/mist/400/300' },
    { title: 'gigabytes of photos', desc: 'Incredible spots', img: 'https://picsum.photos/seed/shrine/400/300' },
    { title: 'eat ramen', desc: 'Authentic tastes', img: 'https://picsum.photos/seed/ramen/400/300' },
    { title: 'enjoy the vibe', desc: 'Neon alleyways', img: 'https://picsum.photos/seed/neon/400/300' },
  ];

  return (
    <div ref={containerRef} className="relative h-screen min-h-[800px] w-full overflow-hidden bg-mist-black">
      {/* Background Plane: Mountains */}
      <motion.div 
        style={{ y: mountainY }}
        className="absolute inset-0 z-0 h-[120%] w-full"
      >
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-80"
          style={{ backgroundImage: 'url(https://picsum.photos/seed/mountain/2000/1200)' }}
        />
        {/* Color overlay to match prompt 'warm oat highlights, soft lavender shadows' */}
        <div className="absolute inset-0 mix-blend-overlay bg-gradient-to-t from-orange-900/40 via-purple-900/20 to-transparent" />
      </motion.div>

      {/* Mid-ground Plane: Typography */}
      <motion.div 
        style={{ y: textY }}
        className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none mix-blend-overlay"
      >
        <h1 className="font-display text-[25vw] leading-none tracking-tighter text-white opacity-80 select-none">
          JAPAN
        </h1>
      </motion.div>

      {/* Foreground mask to cover lower part of text, creating depth */}
      <div className="absolute bottom-0 left-0 right-0 h-1/2 z-15 bg-gradient-to-t from-mist-black to-transparent pointer-events-none" />

      {/* Foreground Plane: Kimono and UI */}
      <div className="absolute inset-0 z-20">
        
        {/* Navigation & Header */}
        <header className="absolute top-0 left-0 right-0 p-8 flex justify-between items-start z-30">
          <div className="flex items-center gap-2">
            <GlobeIcon className="w-5 h-5 text-kimono-white" />
            <span className="font-sans text-xs tracking-[0.2em] uppercase text-kimono-white font-medium">
              Japan Tours
            </span>
          </div>

          <nav className="hidden md:flex gap-8">
            {['About', 'Included', 'Contacts'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="group relative font-sans text-xs tracking-[0.2em] uppercase text-kimono-white"
              >
                {item}
                <span className="absolute -bottom-2 left-0 w-full h-[1px] bg-kimono-white scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
              </a>
            ))}
          </nav>

          <button className="px-6 py-2 border border-kimono-white/30 rounded-full font-sans text-xs tracking-[0.2em] uppercase text-kimono-white hover:bg-kimono-white hover:text-mist-black transition-colors duration-300">
            Book
          </button>
        </header>

        {/* Social Icons */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-6 z-30 hidden md:flex">
          {[InstagramIcon, FacebookIcon, TelegramIcon].map((Icon, idx) => (
            <a key={idx} href="#" className="text-kimono-white/50 hover:text-kimono-white transition-colors duration-300">
              <Icon className="w-5 h-5" />
            </a>
          ))}
        </div>

        {/* Kimono figure foreground right */}
        <div 
          className="absolute right-[5%] bottom-0 w-[400px] h-[600px] bg-contain bg-bottom bg-no-repeat pointer-events-none"
          style={{ backgroundImage: 'url(https://picsum.photos/seed/kimono/800/1200?grayscale)', opacity: 0.8 }}
        >
          {/* Note: since we can't reliably get a transparent PNG of a kimono from picsum, we'll emulate with a masked layer or just keep it as a stylized element */}
        </div>

        {/* Floating Book Button next to character */}
        <div className="absolute right-[25%] bottom-[30%] z-30">
          <button className="relative overflow-hidden px-8 py-4 bg-mountain-cream/20 backdrop-blur-md rounded-full font-serif text-lg text-kimono-white border border-kimono-white/10 group transition-all duration-500 hover:scale-105">
            <span className="relative z-10">Reserve a spot</span>
            <div className="absolute inset-0 bg-gradient-to-t from-lime-accent to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
          </button>
        </div>

        {/* Floating cards strip - Lower left */}
        <motion.div 
          style={{ x: stripX }}
          className="absolute bottom-16 left-8 flex gap-6 z-30 w-max"
        >
          {cards.map((card, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -6, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } }}
              className="group relative w-48 h-64 bg-mist-black/50 p-2 rounded-xl border border-kimono-white/10 backdrop-blur-sm cursor-pointer overflow-hidden shadow-2xl"
            >
              <div className="absolute inset-0 bg-lime-accent/0 group-hover:bg-lime-accent/10 transition-colors duration-500 z-0" />
              <div className="relative w-full h-40 rounded-lg overflow-hidden mb-3 z-10">
                <Image src={card.img} alt={card.title} fill className="object-cover scale-100 group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
              </div>
              <p className="font-sans text-[10px] uppercase tracking-wider text-mouse-gray px-1 z-10 relative">
                {card.title}
              </p>
              <p className="font-serif text-sm text-kimono-white px-1 mt-1 z-10 relative">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </div>
  );
}
