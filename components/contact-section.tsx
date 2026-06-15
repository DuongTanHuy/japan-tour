'use client';

import { useState } from 'react';

export default function ContactSection() {
  const [focused, setFocused] = useState<string | null>(null);

  return (
    <section id="contacts" className="relative w-full h-[800px] min-h-screen py-32 flex items-center z-20">
      
      {/* Background Image: Postcard from heaven */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: 'url(https://picsum.photos/seed/fuji/2000/1200)' }}
      />
      {/* Pastel sunrise grading */}
      <div className="absolute inset-0 bg-gradient-to-tr from-sakura-pink/20 via-orange-300/10 to-blue-300/20 mix-blend-overlay z-0" />
      <div className="absolute inset-0 bg-mist-black/20 z-0" />

      <div className="max-w-7xl mx-auto w-full px-8 relative z-10">
        <div className="max-w-md w-full bg-[#141414]/50 backdrop-blur-xl border border-white/20 p-12 rounded-2xl shadow-2xl">
          
          <h2 className="font-serif text-3xl text-kimono-white mb-2 leading-snug">
            Want to join us, but still have questions?
          </h2>
          <p className="font-sans text-xs uppercase tracking-[0.2em] text-mouse-gray mb-10">
            Leave a request
          </p>

          <form className="flex flex-col gap-8" onSubmit={(e) => e.preventDefault()}>
            
            {(['name', 'phone', 'comment'] as const).map((field) => (
              <div key={field} className="relative">
                <input 
                  type={field === 'phone' ? 'tel' : 'text'}
                  placeholder={`Your ${field}`}
                  className="w-full bg-transparent border-none appearance-none outline-none font-sans text-sm text-kimono-white placeholder-mouse-gray/50 pb-2"
                  onFocus={() => setFocused(field)}
                  onBlur={() => setFocused(null)}
                />
                <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-white/20 transition-colors duration-300" />
                <div 
                  className="absolute bottom-0 left-0 right-0 h-[1px] bg-lime-accent origin-left transition-transform duration-300 ease-out"
                  style={{ transform: focused === field ? 'scaleX(1)' : 'scaleX(0)' }}
                />
              </div>
            ))}

            <button className="w-full mt-4 py-4 rounded-full bg-mountain-cream text-mist-black font-sans text-xs uppercase tracking-widest hover:bg-lime-accent hover:text-mist-black transition-colors duration-300">
              Send Request
            </button>

          </form>
        </div>
      </div>

    </section>
  );
}
