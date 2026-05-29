import { developerProfile } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="about" className="pt-12 md:pt-24 space-y-6">
      <div className="inline-block px-3 py-1 text-xs font-mono text-cyan-400 bg-cyan-950/50 border border-cyan-800/60 rounded-full">
        SDE2 · Business-Driven AI Engineer
      </div>
      <div className="grid gap-8 md:grid-cols-[1.6fr_auto] items-center">
        <div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">{developerProfile.name}</span>.
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 font-medium max-w-3xl mt-4">
            I engineer <span className="text-white">LLM-driven search platforms</span> and fault-tolerant data pipelines that maximize application throughput.
          </p>
          <p className="text-base text-slate-400 max-w-2xl leading-relaxed mt-4">
            {developerProfile.summary}
          </p>
          <div className="pt-4 flex flex-wrap gap-4">
            <a href="#projects" className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-cyan-600 text-slate-950 font-semibold rounded-md shadow-lg shadow-cyan-500/20 hover:opacity-95 transition-all">
              See my work
            </a>
            <a href={developerProfile.resumeUrl} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700/80 text-white font-medium rounded-md border border-slate-700/60 transition-all font-mono text-sm flex items-center gap-2">
              <span>Download resume</span>
            </a>
          </div>
        </div>

        <div className="mx-auto w-44 h-44 rounded-full overflow-hidden border border-cyan-500/30 shadow-2xl shadow-cyan-500/10 md:w-52 md:h-52">
          <img src="/images/placeholder-avatar.png" alt="Avatar of Piyush Gaur" className="object-cover w-full h-full" />
        </div>
      </div>
    </section>
  );
}