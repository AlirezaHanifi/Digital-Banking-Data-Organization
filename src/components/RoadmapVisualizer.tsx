import { motion } from 'motion/react';
import { ROADMAP_DATA, UI_TEXT } from '../data';
import { Calendar, CheckCircle2, Layout, BarChart, BrainCircuit } from 'lucide-react';
import { THEME_CONFIG } from '../theme.config';

export function RoadmapVisualizer() {
  return (
    <div className="space-y-32 py-20">
      {ROADMAP_DATA.map((phase) => (
        <section key={phase.id} id={phase.id} className="relative scroll-mt-32">
          {/* Phase Header */}
          <div className="mb-12">
            <div className="flex items-center gap-6 mb-4">
              <span className={`text-6xl md:text-8xl font-black opacity-[0.08] select-none ${THEME_CONFIG.phases[phase.id as keyof typeof THEME_CONFIG.phases].text}`}>
                {phase.title}
              </span>
              <div className="h-px flex-1 bg-secondary-04/60" />
            </div>
            
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 -mt-8 md:-mt-12 relative z-10">
              <div>
                <h2 className="text-4xl font-black mb-3 text-primary-01 tracking-tight">{phase.subtitle}</h2>
                <div className="flex items-center gap-3 text-secondary-02 font-black text-sm bg-secondary-05 w-fit px-4 py-2 rounded-xl border border-secondary-04/50">
                  <Calendar size={18} className={THEME_CONFIG.phases[phase.id as keyof typeof THEME_CONFIG.phases].text} />
                  <span>{phase.period}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Teams Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <TeamCard 
              team={phase.teams.platform} 
              icon={Layout} 
              color={THEME_CONFIG.teams.platform}
              phaseId={phase.id}
            />
            <TeamCard 
              team={phase.teams.analytics} 
              icon={BarChart} 
              color={THEME_CONFIG.teams.analytics}
              phaseId={phase.id}
            />
            <TeamCard 
              team={phase.teams.ml} 
              icon={BrainCircuit} 
              color={THEME_CONFIG.teams.ml}
              phaseId={phase.id}
            />
          </div>
        </section>
      ))}
    </div>
  );
}

function TeamCard({ team, icon: Icon, color, phaseId }: { 
  team: any, 
  icon: any, 
  color: string,
  phaseId: string 
}) {
  const phaseTheme = THEME_CONFIG.phases[phaseId as keyof typeof THEME_CONFIG.phases];

  const colors: Record<string, { bg: string, softBg: string }> = {
    orange: { bg: 'bg-bankino-orange', softBg: 'bg-bankino-orange/10' },
    dark: { bg: 'bg-primary-01', softBg: 'bg-primary-01/10' },
    gray: { bg: 'bg-secondary-02', softBg: 'bg-secondary-02/10' },
  };

  const themeColor = colors[color] || colors.orange;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className={`p-8 rounded-[2rem] bg-white border ${phaseTheme.border} ${phaseTheme.shadow} transition-all duration-300 relative overflow-hidden h-full flex flex-col`}
    >
      <div className={`absolute top-0 right-0 w-32 h-32 ${themeColor.bg} opacity-[0.03] rounded-full -translate-y-16 translate-x-16`} />
      
      <div className="flex items-center gap-4 mb-8">
        <div className={`w-14 h-14 rounded-2xl ${themeColor.softBg} flex items-center justify-center ${phaseTheme.text} border border-current/10 shadow-inner`}>
          <Icon size={28} strokeWidth={2.5} />
        </div>
        <div>
          <h3 className="font-black text-xl text-primary-01 mb-0.5">{team.title}</h3>
          <span className="text-xs font-black text-secondary-02 uppercase tracking-widest">{team.theme}</span>
        </div>
      </div>

      <div className="space-y-8 flex-1">
        <div>
          <h4 className="text-[10px] font-black text-secondary-03 uppercase mb-5 tracking-[0.2em] flex items-center gap-3">
            {UI_TEXT.sections.capabilities}
            <div className="h-px flex-1 bg-secondary-04/50" />
          </h4>
          <ul className="space-y-4">
            {team.capabilities.map((cap: string, i: number) => (
              <li key={i} className="flex items-start gap-4 group">
                <CheckCircle2 size={18} className={`mt-0.5 shrink-0 ${phaseTheme.text} opacity-80`} />
                <span className="text-sm text-secondary-01 group-hover:text-primary-01 transition-colors leading-relaxed font-bold">
                  {cap}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-8 border-t border-secondary-04/30 mt-auto">
          <h4 className="text-[10px] font-black text-secondary-03 uppercase mb-4 tracking-[0.2em]">{UI_TEXT.sections.outcome}</h4>
          <div className="text-sm font-bold leading-relaxed italic text-primary-01/90 bg-secondary-05/80 p-5 rounded-2xl border border-secondary-04/50 shadow-sm">
            «{team.outcome}»
          </div>
        </div>
      </div>
    </motion.div>
  );
}
