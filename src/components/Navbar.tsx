// src/components/Navbar.tsx
export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-[#0F172A]/80 backdrop-blur-md border-b border-slate-900 px-6 py-4">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <a href="#about" className="font-mono text-sm tracking-tight text-white hover:text-cyan-400 font-bold transition-colors">piyush.dev</a>
        <div className="flex items-center gap-6 font-mono text-xs text-slate-400">
          <a href="#skills" className="hover:text-white transition-colors">Skills</a>
          <a href="#experience" className="hover:text-white transition-colors">Experience</a>
          <a href="#projects" className="hover:text-white transition-colors">Projects</a>
        </div>
      </div>
    </nav>
  );
}