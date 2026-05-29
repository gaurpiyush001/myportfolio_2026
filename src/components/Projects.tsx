import { developerProfile } from '../data/portfolioData';

export default function Projects() {
  return (
    <section id="projects" className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold tracking-tight text-white">System Implementations</h2>
        <div className="h-1 w-12 bg-cyan-500 rounded"></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {developerProfile.projects.map((project, idx) => (
          <div key={idx} className="flex flex-col justify-between p-6 bg-slate-900/40 border border-slate-800/80 rounded-xl hover:border-slate-700/80 transition-all hover:-translate-y-1">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white tracking-tight">{project.title}</h3>
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.48,0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.068.069-.068 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.479C19.138 20.164 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>
                </a>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">{project.description}</p>
              
              <div className="bg-slate-950/60 border border-slate-800 p-3.5 rounded-lg space-y-1">
                <span className="text-[10px] uppercase tracking-wider text-cyan-400 font-mono font-bold block">Engineered Implementation</span>
                <p className="text-xs text-slate-400 leading-normal font-sans">{project.architecture}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-4">
              {project.tags.map((tag) => (
                <span key={tag} className="px-2 py-0.5 text-[11px] bg-slate-800/80 text-slate-400 rounded font-mono">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}