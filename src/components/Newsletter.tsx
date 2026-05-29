import { developerProfile } from '../data/portfolioData';

export default function Newsletter() {
  return (
    <section id="publications" className="p-8 bg-gradient-to-br from-slate-900 to-slate-950 border border-cyan-950/40 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
      <div className="space-y-2 max-w-xl">
        <div className="text-xs font-mono text-emerald-400 uppercase tracking-widest">Thought Leadership</div>
        <h3 className="text-xl font-bold text-white tracking-tight">Tech Threads Newsletter</h3>
        <p className="text-sm text-slate-400 leading-relaxed">
          I write deep dives into High-Level Design (HLD), Low-Level Design (LLD), and practical distributed infrastructure bottlenecks. Join a network of over <span className="text-white font-semibold">2,000+ engineers</span> scaling technical stacks.
        </p>
      </div>
      <a href={developerProfile.socials.newsletter} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap px-6 py-3 bg-slate-800 text-white font-semibold rounded-lg border border-slate-700 hover:bg-slate-700 hover:border-cyan-500/50 transition-all font-mono text-sm shadow-md">
        Read Architecture Logs →
      </a>
    </section>
  );
}