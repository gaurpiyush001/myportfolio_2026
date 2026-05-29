import { developerProfile } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="space-y-10">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold tracking-tight text-white">Production Experience</h2>
        <div className="h-1 w-12 bg-cyan-500 rounded"></div>
      </div>
      <div className="relative border-l border-slate-800 pl-6 md:pl-8 space-y-12">
        {developerProfile.experience.map((exp, idx) => (
          <div key={idx} className="relative group">
            {/* Timeline indicator node */}
            <div className="absolute -left-[31px] md:-left-[39px] mt-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-cyan-500 group-hover:bg-cyan-400 transition-colors" />
            
            <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-1 mb-4">
              <div>
                <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                  {exp.role} <span className="text-slate-500 font-normal">@</span> <span className="text-emerald-400">{exp.company}</span>
                </h3>
                <p className="text-xs font-mono text-slate-400">{exp.location}</p>
              </div>
              <span className="text-xs font-mono text-cyan-500 md:text-right bg-slate-900 px-2.5 py-1 rounded border border-slate-800">
                {exp.duration}
              </span>
            </div>
            <ul className="space-y-2 text-sm text-slate-400 list-disc list-outside pl-4 leading-relaxed">
              {exp.highlights.map((highlight, hIdx) => (
                <li key={hIdx} className="hover:text-slate-300 transition-colors">
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}