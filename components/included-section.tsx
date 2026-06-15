'use client';

import { motion } from 'motion/react';
import { CheckIcon, PlaneIcon, CarIcon, BedIcon } from './ui/icons';

const items = [
  {
    icon: <CheckIcon className="w-6 h-6" />,
    title: 'Guides',
    desc: '2 awesome guides who know everything about Japan!',
  },
  {
    icon: <PlaneIcon className="w-6 h-6" />,
    title: 'Flights',
    desc: 'Routes: Moscow — Osaka, Tokyo — Moscow',
  },
  {
    icon: <CarIcon className="w-6 h-6" />,
    title: 'Transfers',
    desc: 'From the airport to the hotels',
  },
  {
    icon: <BedIcon className="w-6 h-6" />,
    title: 'Hotels',
    desc: 'Comfortable accommodation, 2 people per room (breakfasts included)',
  },
];

export default function IncludedSection() {
  return (
    <section id="included" className="relative w-full bg-mist-black text-kimono-white py-32 px-8 overflow-hidden z-20">
      
      <div className="max-w-7xl mx-auto flex items-center mb-16">
        <h2 className="font-display text-5xl md:text-8xl tracking-tight pr-8 uppercase">
          WHAT&apos;S INCLUDED
        </h2>
        <div className="h-[1px] flex-1 bg-white/10" />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div 
              whileHover={{ y: -4, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } }}
              className="group relative h-full bg-white/[0.04] border border-white/10 rounded-2xl p-10 overflow-hidden"
            >
              <div className="absolute inset-0 bg-lime-accent/0 group-hover:bg-lime-accent/5 transition-colors duration-500 z-0" />
              <div className="absolute inset-0 border border-transparent group-hover:border-lime-accent/30 rounded-2xl transition-colors duration-500 z-0" />
              
              <div className="relative z-10 flex flex-col gap-6">
                <motion.div 
                  className="text-lime-accent"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  {item.icon}
                </motion.div>
                <div>
                  <h3 className="font-sans text-xs tracking-widest uppercase text-kimono-white/90 mb-3">{item.title}</h3>
                  <p className="font-sans text-base text-kimono-white/60 leading-relaxed max-w-sm">{item.desc}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
