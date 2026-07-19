import { motion, AnimatePresence } from 'motion/react';
import { 
  Target, 
  Layers, 
  BarChart3, 
  BrainCircuit, 
  ShieldCheck, 
  Zap, 
  GitBranch, 
  Activity,
  ChevronLeft
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { UI_TEXT, CONTENT } from '../data';

const navItems = [
  { id: 'vision', label: UI_TEXT.sidebar.items.vision, icon: Target },
  { id: 'priorities', label: UI_TEXT.sidebar.items.priorities, icon: ShieldCheck },
  { id: 'now', label: UI_TEXT.sidebar.items.now, icon: Zap },
  { id: 'next', label: UI_TEXT.sidebar.items.next, icon: Layers },
  { id: 'later', label: UI_TEXT.sidebar.items.later, icon: Activity },
  { id: 'dependencies', label: UI_TEXT.sidebar.items.dependencies, icon: GitBranch },
  { id: 'valueflow', label: UI_TEXT.sidebar.items.valueflow, icon: BrainCircuit },
  { id: 'outcomes', label: UI_TEXT.sidebar.items.outcomes, icon: BarChart3 },
];

export function Sidebar({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [activeSection, setActiveSection] = useState('vision');

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
      if (window.innerWidth < 1024) onClose();
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-primary-01/40 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      <aside className={`fixed top-0 bottom-0 right-0 z-50 w-72 bg-white border-l border-secondary-04 transition-transform duration-300 lg:translate-x-0 ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      } lg:top-20 lg:bottom-auto lg:h-[calc(100vh-5rem)] lg:bg-transparent lg:border-none`}>
        <div className="p-6 lg:p-0">
          <div className="flex items-center justify-between mb-8 lg:hidden">
            <h2 className="font-bold text-lg">{UI_TEXT.sidebar.toc}</h2>
            <button onClick={onClose} className="p-2 hover:bg-secondary-05 rounded-lg transition-colors">
              <X size={20} />
            </button>
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all group ${
                  activeSection === item.id 
                    ? 'bg-bankino-orange/10 text-bankino-orange' 
                    : 'text-secondary-01 hover:bg-secondary-05'
                }`}
              >
                <item.icon size={18} className={activeSection === item.id ? 'text-bankino-orange' : 'text-secondary-02 group-hover:text-secondary-01'} />
                <span>{item.label}</span>
                {activeSection === item.id && (
                  <motion.div layoutId="active-indicator" className="mr-auto">
                    <ChevronLeft size={14} />
                  </motion.div>
                )}
              </button>
            ))}
          </nav>

          <div className="mt-10 pt-10 border-t border-secondary-04 lg:hidden">
            <div className="px-4">
              <h3 className="text-xs font-semibold text-secondary-02 uppercase tracking-wider mb-4">{UI_TEXT.sidebar.periodTitle}</h3>
              <p className="text-sm font-medium">{CONTENT.roadmap.period}</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

function X({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
    </svg>
  );
}
