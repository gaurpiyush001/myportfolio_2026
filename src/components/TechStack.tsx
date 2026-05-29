import { developerProfile } from '../data/portfolioData';

export default function TechStack() {
  return (
    <section id="skills" className="space-y-8">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold tracking-tight text-white">Core Capabilities</h2>
        <div className="h-1 w-12 bg-cyan-500 rounded"></div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {Object.entries(developerProfile.skills).map(([category, items]) => {
          const labels: Record<string, string> = {
            aiTools: 'AI Productivity Tools'
          };

          return (
            <div key={category} className="p-5 bg-slate-900/60 border border-slate-800/80 rounded-lg backdrop-blur-sm">
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 block capitalize">
                {labels[category] ?? category.replace(/([A-Z])/g, ' $1').trim().replace(/\bAi\b/g, 'AI')}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span key={skill} className="px-2 py-1 text-xs bg-slate-800 text-slate-300 rounded font-mono">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}