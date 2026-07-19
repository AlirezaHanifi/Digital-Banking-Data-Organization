import { motion } from 'motion/react';
import { ArrowLeft, Target as TargetIcon, ShieldCheck } from 'lucide-react';
import { CONTENT, ORGANIZATION, UI_TEXT } from '../data';

export function Hero() {
  return (
    <section id="vision" className="relative pt-32 pb-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-bankino-orange/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-bankino-orange/5 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-3 px-3 py-1 rounded-full bg-bankino-orange/10 text-bankino-orange text-xs font-bold mb-6 border border-bankino-orange/20">
            <img src={ORGANIZATION.logo} alt="" className="h-4 w-auto brightness-0 opacity-60" />
            <div className="w-px h-3 bg-bankino-orange/20" />
            {UI_TEXT.hero.badge}
          </div>

          <h1 className="text-4xl md:text-6xl font-black text-primary-01 leading-[1.2] mb-8">
            <span className="text-bankino-orange">{ORGANIZATION.name}</span><br />
            {UI_TEXT.hero.title}
          </h1>

          <p className="text-lg md:text-xl text-secondary-01 leading-relaxed mb-10 max-w-3xl">
            {CONTENT.roadmap.vision}
          </p>

          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => document.getElementById('now')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-bankino-orange hover:bg-orange-600 text-white rounded-2xl font-bold flex items-center gap-2 transition-all shadow-xl shadow-bankino-orange/30 active:scale-95"
            >
              {UI_TEXT.hero.button}
              <ArrowLeft size={20} />
            </button>
            
            <div className="flex items-center gap-4 px-6 py-4 rounded-2xl bg-white border border-secondary-04 shadow-sm">
              <div className="flex -space-x-2 space-x-reverse">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full bg-secondary-05 border-2 border-white flex items-center justify-center text-[10px] font-bold text-secondary-02">
                    {['DP', 'AN', 'ML'][i-1]}
                  </div>
                ))}
              </div>
              <div className="h-4 w-px bg-secondary-04 mx-2" />
              <div className="text-sm">
                <span className="text-secondary-03">{UI_TEXT.hero.periodLabel}</span> <span className="font-bold">{CONTENT.roadmap.period}</span>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <div className="p-8 rounded-3xl bg-white border border-secondary-04 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <TargetIcon size={120} />
            </div>
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <div className="w-2 h-6 bg-bankino-orange rounded-full" />
              {UI_TEXT.hero.strategicVisionTitle}
            </h3>
            <p className="text-secondary-01 text-sm leading-relaxed">
              {CONTENT.roadmap.strategicVision}
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-secondary-04 relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <ShieldCheck size={120} />
            </div>
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <div className="w-2 h-6 bg-tertiary-01 rounded-full" />
              {UI_TEXT.hero.objectivesTitle}
            </h3>
            <p className="text-secondary-01 text-sm leading-relaxed">
              {UI_TEXT.hero.objectivesDesc}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
