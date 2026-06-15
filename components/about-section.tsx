'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

const clusters = [
  {
    id: 'osaka',
    days: 'Days 1–3',
    city: 'Osaka',
    images: [
      'https://picsum.photos/seed/osaka1/300/400',
      'https://picsum.photos/seed/osaka2/400/300',
    ],
  },
  {
    id: 'kyoto',
    days: 'Days 4–6',
    city: 'Kyoto',
    images: [
      'https://picsum.photos/seed/kyoto1/300/400',
      'https://picsum.photos/seed/kyoto2/400/300',
    ],
  },
  {
    id: 'tokyo',
    days: 'Days 7–10',
    city: 'Tokyo',
    images: [
      'https://picsum.photos/seed/tokyo1/300/400',
      'https://picsum.photos/seed/tokyo2/400/300',
    ],
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative w-full bg-mist-black text-kimono-white py-32 px-8 overflow-hidden z-20">
      
      {/* Header */}
      <div className="max-w-7xl mx-auto flex items-center mb-24">
        <div className="h-[1px] flex-1 bg-white/10" />
        <h2 className="font-display text-5xl md:text-8xl tracking-tight px-8 uppercase">
          About the Tour
        </h2>
        <div className="h-[1px] flex-1 bg-white/10" />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 relative">
        
        {/* Left Column: Editorials */}
        <div className="flex flex-col gap-12 pt-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-serif text-2xl md:text-4xl leading-relaxed text-kimono-white/80">
              We&apos;ve planned a simple and convenient 10-day itinerary for your trip to Japan. You&apos;ll visit three cities:{' '}
              <motion.span 
                initial={{ color: 'rgba(250,250,250,0.8)' }}
                whileInView={{ color: '#D4F87A' }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="inline-block"
              >
                Osaka, Kyoto, and Tokyo.
              </motion.span>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-serif text-2xl md:text-4xl leading-relaxed text-kimono-white/80">
              No need to worry about routes, schedules, or finding places — everything is already organized. We&apos;ll show you where to go, what to see, and where to eat, so you can simply{' '}
              <motion.span 
                initial={{ color: 'rgba(250,250,250,0.8)' }}
                whileInView={{ color: '#D4F87A' }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="inline-block"
              >
                enjoy the journey.
              </motion.span>
            </p>
          </motion.div>
        </div>

        {/* Right Column: Timeline */}
        <div className="relative pl-8 md:pl-24">
          <div className="absolute top-0 bottom-0 left-[35px] md:left-[99px] w-[1px] bg-white/10" />

          <div className="flex flex-col gap-40">
            {clusters.map((cluster, idx) => (
              <motion.div 
                key={cluster.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20%" }}
                transition={{ duration: 0.8, delay: idx * 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                {/* Node */}
                <div className="absolute left-[-15px] top-6 w-2 h-2 rounded-full bg-lime-accent z-10" />
                
                {/* Label */}
                <div className="mb-8 pl-12">
                  <p className="font-sans text-xs uppercase tracking-widest text-mouse-gray mb-1">{cluster.days}</p>
                  <h3 className="font-display text-4xl">{cluster.city}</h3>
                </div>

                {/* Photo Cluster */}
                <motion.div 
                  className="relative h-[400px] w-full max-w-[400px] group cursor-pointer pl-8"
                  whileHover="hover"
                >
                  <motion.div
                    variants={{
                      hover: { rotate: -6, x: -20, y: 10 }
                    }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute top-0 left-8 z-10 w-48 h-64 border-4 border-white/5 bg-mist-black shadow-2xl rounded-sm overflow-hidden"
                    style={{ rotate: idx % 2 === 0 ? -2 : 3 }}
                  >
                    <Image fill src={cluster.images[0]} alt="" className="object-cover opacity-80 group-hover:opacity-100 transition-opacity" referrerPolicy="no-referrer" />
                  </motion.div>
                  
                  <motion.div
                    variants={{
                      hover: { rotate: 8, x: 20, y: -10 }
                    }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute top-24 left-32 z-20 w-56 h-40 border-4 border-white/5 bg-mist-black shadow-2xl rounded-sm overflow-hidden"
                    style={{ rotate: idx % 2 === 0 ? 4 : -2 }}
                  >
                    <Image fill src={cluster.images[1]} alt="" className="object-cover opacity-80 group-hover:opacity-100 transition-opacity" referrerPolicy="no-referrer" />
                  </motion.div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
