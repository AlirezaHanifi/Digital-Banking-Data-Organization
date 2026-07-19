/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Hero } from './components/Hero';
import { RoadmapVisualizer } from './components/RoadmapVisualizer';
import { AdditionalSections } from './components/AdditionalSections';
import { motion } from 'motion/react';
import { ChevronUp, ExternalLink } from 'lucide-react';
import { ORGANIZATION, UI_TEXT } from './data';

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen font-sans selection:bg-bankino-orange/20 selection:text-primary-01">
      <Header onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)} isMenuOpen={isSidebarOpen} />
      
      <div className="container mx-auto px-6 flex gap-12">
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
        
        <main className="flex-1 lg:pr-80 pb-20">
          <Hero />
          
          <div className="space-y-12">
            <RoadmapVisualizer />
            <AdditionalSections />
          </div>

          <footer className="mt-40 pt-16 pb-12 border-t border-secondary-04 no-print">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
              <div className="flex flex-col items-center md:items-start gap-4">
                <img src={ORGANIZATION.logo} alt={ORGANIZATION.name} className="h-10 w-auto" />
                <p className="text-secondary-01 text-sm text-center md:text-right">
                  {UI_TEXT.footer.officialDoc} {ORGANIZATION.name}<br />
                  {UI_TEXT.footer.period}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <a 
                  href={ORGANIZATION.website} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 rounded-xl bg-secondary-05 text-secondary-01 hover:text-bankino-orange transition-colors text-sm font-bold"
                >
                  {UI_TEXT.footer.websiteBtn} {ORGANIZATION.name}
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>
            
            <div className="text-center pt-8 border-t border-secondary-05">
               <p className="text-secondary-02 text-xs">
                © {UI_TEXT.footer.copyright.replace('{name}', ORGANIZATION.name)}
              </p>
            </div>
          </footer>
        </main>
      </div>

      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 left-8 p-3 rounded-full bg-white border border-secondary-04 shadow-xl text-secondary-01 hover:scale-110 active:scale-95 transition-all no-print"
      >
        <ChevronUp size={24} />
      </button>

      {/* Print Helper */}
      <div className="hidden print-only p-12 text-center border-b mb-12">
        <h1 className="text-3xl font-bold">نقشه راه سازمان داده‌ی {ORGANIZATION.name}</h1>
        <p>بازه زمانی: مرداد تا اسفند ۱۴۰۵</p>
      </div>
    </div>
  );
}

