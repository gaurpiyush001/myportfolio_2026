// src/components/Footer.tsx
import { developerProfile } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-slate-900/60 py-12 mt-20">
      <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-slate-500">
        <div>© {new Date().getFullYear()} Piyush Gaur. Built clean.</div>
        <div className="flex gap-6">
          <a href={developerProfile.socials.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
          <a href={developerProfile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
          <a href={`mailto:${developerProfile.socials.email}`} className="hover:text-white transition-colors">Email</a>
        </div>
      </div>
    </footer>
  );
}