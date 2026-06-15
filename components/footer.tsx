import { GlobeIcon, InstagramIcon, FacebookIcon, TelegramIcon } from './ui/icons';

export default function Footer() {
  return (
    <footer className="relative w-full bg-mist-black text-kimono-white px-8 py-12 z-20">
      <div className="max-w-7xl mx-auto">
        <div className="h-[1px] w-full bg-white/10 mb-12" />
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          
          <div className="flex items-center gap-2">
            <GlobeIcon className="w-5 h-5 text-kimono-white/80" />
            <span className="font-sans text-xs tracking-[0.2em] uppercase text-kimono-white/80 font-medium">
              Japan Tours
            </span>
          </div>

          <nav className="flex flex-wrap justify-center gap-8">
            {['Home', 'About', 'Included', 'Contacts'].map((item) => (
              <a 
                key={item} 
                href={item === 'Home' ? '#' : `#${item.toLowerCase()}`}
                className="group relative font-sans text-xs tracking-[0.2em] uppercase text-kimono-white/60 hover:text-kimono-white transition-colors duration-300"
              >
                {item}
                <span className="absolute -bottom-2 left-0 w-full h-[1px] bg-kimono-white scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-6">
            {[InstagramIcon, FacebookIcon, TelegramIcon].map((Icon, idx) => (
              <a key={idx} href="#" className="text-kimono-white/40 hover:text-kimono-white transition-colors duration-300">
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>

        </div>
      </div>
    </footer>
  );
}
