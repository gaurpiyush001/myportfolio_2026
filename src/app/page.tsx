// src/app/page.tsx
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import TechStack from '../components/TechStack';
import Experience from '../components/Experience';
import Projects from '../components/Projects';
import Newsletter from '../components/Newsletter';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen selection:bg-cyan-500 selection:text-slate-900">
      <Navbar />
      <main className="max-w-5xl mx-auto px-6 md:px-12 py-20 space-y-32">
        <Hero />
        <TechStack />
        <Experience />
        <Projects />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}