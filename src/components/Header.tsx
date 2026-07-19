import { motion } from 'motion/react';
import { Search, Sun, Moon, Menu, X, Github, ExternalLink } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useTheme } from '../hooks/useTheme';
import { ORGANIZATION, UI_TEXT } from '../data';

export function Header({ onMenuToggle, isMenuOpen }: { onMenuToggle: () => void, isMenuOpen: boolean }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/90 backdrop-blur-md border-b border-secondary-04 py-3 shadow-sm' : 'bg-transparent py-5'
    }`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <button 
            onClick={onMenuToggle}
            className="lg:hidden p-2 text-primary-01 hover:bg-secondary-05 rounded-xl transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          
          <a href={ORGANIZATION.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
            <img src={ORGANIZATION.logo} alt={ORGANIZATION.name} className="h-10 w-auto" />
            <div className="h-8 w-px bg-secondary-04 mx-1 hidden sm:block" />
            <div className="hidden sm:block">
              <h1 className="text-lg font-black tracking-tight group-hover:text-bankino-orange transition-colors">
                {ORGANIZATION.unit}
              </h1>
            </div>
          </a>
        </div>

        <div className="flex items-center gap-4">
          <a 
            href={ORGANIZATION.website} 
            target="_blank" 
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-primary-01 text-white font-bold text-sm hover:bg-black transition-all shadow-lg shadow-primary-01/10"
          >
            {UI_TEXT.footer.websiteBtn} {ORGANIZATION.name}
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </header>
  );
}
