import { motion } from 'motion/react';
import { DEPENDENCIES, KEY_OUTCOMES, PRIORITIES, ORGANIZATION, STRATEGIC_OUTCOMES, UI_TEXT } from '../data';
import { CheckCircle, ExternalLink, ArrowDown } from 'lucide-react';
import { THEME_CONFIG } from '../theme.config';

export function AdditionalSections() {
  return (
    <div className="space-y-32 py-20">
      {/* Priorities Section */}
      <section id="priorities">
        <h2 className="text-3xl font-black mb-12 flex items-center gap-4">
          <span className="w-12 h-1 bg-bankino-orange rounded-full" />
          {UI_TEXT.sections.priorities}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {PRIORITIES.map((item: any, i: number) => (
            <div key={i} className="p-6 rounded-2xl bg-white border border-secondary-04 text-center shadow-sm hover:border-bankino-orange/30 transition-colors">
              <h3 className="font-black text-bankino-orange mb-2">{item.title}</h3>
              <p className="text-sm text-secondary-02 font-bold">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Strategic Outcomes (Success indicators) */}
      <section>
        <h2 className="text-3xl font-black mb-12 flex items-center gap-5">
          <span className="w-16 h-1.5 bg-bankino-orange rounded-full" />
          {UI_TEXT.sections.strategicOutcomes}
        </h2>
        <div className="p-12 rounded-[2.5rem] bg-secondary-05/50 border border-secondary-04 shadow-inner">
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {STRATEGIC_OUTCOMES.map((outcome: string, i: number) => (
              <li key={i} className="flex items-start gap-5 group">
                <div className="w-10 h-10 rounded-2xl bg-white border border-secondary-04/60 flex items-center justify-center shrink-0 mt-0.5 shadow-sm transition-all group-hover:scale-110 group-hover:border-bankino-orange/30">
                  <CheckCircle size={20} className="text-bankino-orange" />
                </div>
                <p className="text-primary-01 font-black leading-relaxed text-lg">{outcome}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Dependencies Section */}
      <section id="dependencies">
        <h2 className="text-3xl font-black mb-12 flex items-center gap-5">
          <span className="w-16 h-1.5 bg-primary-01 rounded-full" />
          {UI_TEXT.sections.dependencies}
        </h2>
        <div className="overflow-x-auto rounded-[2rem] border border-secondary-04 shadow-md bg-white">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-secondary-05/80 border-b-2 border-secondary-04">
                <th className="px-8 py-6 font-black text-xs uppercase tracking-widest text-secondary-02">{UI_TEXT.table.dependency}</th>
                <th className="px-8 py-6 font-black text-xs uppercase tracking-widest text-secondary-02">{UI_TEXT.table.provider}</th>
                <th className="px-8 py-6 font-black text-xs uppercase tracking-widest text-secondary-02">{UI_TEXT.table.consumer}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-secondary-04/50">
              {DEPENDENCIES.map((dep: any, i: number) => (
                <tr key={i} className="hover:bg-secondary-05/30 transition-colors">
                  <td className="px-8 py-6 text-base font-black text-primary-01">{dep.dependency}</td>
                  <td className="px-8 py-6">
                    <span className="px-4 py-1.5 rounded-xl bg-bankino-orange/10 text-bankino-orange text-xs font-black border border-bankino-orange/20">
                      {dep.owner}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-sm text-secondary-02 font-black">
                    {dep.consumer}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Value Flow Diagram */}
      <section id="valueflow" className="p-16 rounded-[3rem] bg-primary-01 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,140,34,0.1),transparent)] pointer-events-none" />
        
        <h2 className="text-3xl font-black mb-20 text-center">{UI_TEXT.sections.valueFlow}</h2>
        
        <div className="relative max-w-2xl mx-auto flex flex-col items-center gap-12">
          <div className="px-12 py-5 rounded-2xl bg-bankino-orange font-black shadow-xl shadow-bankino-orange/20 z-10 text-lg">
            Data Platform
          </div>

          <ArrowDownCustom />

          <div className="px-8 py-4 rounded-2xl border border-white/10 bg-white/5 font-bold text-secondary-03 text-sm">
            Trusted & Governed Data
          </div>

          <div className="w-full h-px bg-white/20 relative">
             <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white/20 border-4 border-primary-01" />
          </div>

          <div className="grid grid-cols-2 gap-12 w-full">
            <div className="flex flex-col items-center gap-8">
              <div className="px-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-bold text-center w-full">
                Analytics
              </div>
            </div>
            <div className="flex flex-col items-center gap-8">
              <div className="px-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-bold text-center w-full">
                Applied ML
              </div>
            </div>
          </div>

          <ArrowDownCustom />

          <div className="px-12 py-6 rounded-3xl bg-white text-primary-01 font-black text-xl shadow-2xl flex items-center gap-4 transform hover:scale-105 transition-transform">
             <img src={ORGANIZATION.logo} alt="" className="h-8 w-auto" />
             <div className="w-px h-8 bg-secondary-04" />
            Intelligent Products
          </div>
        </div>
      </section>

      {/* Outcomes Section */}
      <section id="outcomes">
        <h2 className="text-3xl font-black mb-12 flex items-center gap-4">
          <span className="w-12 h-1 bg-bankino-orange rounded-full" />
          {UI_TEXT.sections.keyOutcomes}
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <OutcomeCard title="Data Platform" items={KEY_OUTCOMES.platform} color="orange" />
          <OutcomeCard title="Analytics" items={KEY_OUTCOMES.analytics} color="dark" />
          <OutcomeCard title="Applied ML" items={KEY_OUTCOMES.ml} color="orange" />
        </div>
      </section>
    </div>
  );
}

function OutcomeCard({ title, items, color }: { title: string, items: string[], color: string }) {
  const colorMap: Record<string, string> = {
    orange: 'bg-bankino-orange',
    dark: 'bg-primary-01',
    gray: 'bg-secondary-02'
  };

  return (
    <div className="p-8 rounded-[2rem] bg-white border border-secondary-04 shadow-sm hover:shadow-md transition-shadow">
      <h3 className={`text-xl font-black mb-8 flex items-center gap-3 text-primary-01`}>
        <div className={`w-3 h-3 rounded-full ${colorMap[color] || 'bg-bankino-orange'}`} />
        {title}
      </h3>
      <ul className="space-y-4">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-3 text-sm text-secondary-01 group">
            <CheckCircle size={16} className="text-bankino-orange shrink-0 mt-0.5" />
            <span className="group-hover:text-primary-01 transition-colors leading-relaxed font-bold">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ArrowDownCustom() {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="w-0.5 h-10 bg-white/20" />
      <div className="w-2 h-2 rotate-45 border-b border-r border-white/40" />
    </div>
  );
}
