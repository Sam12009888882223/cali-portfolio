import React from 'react';
import AboutMe from './components/AboutMe';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  return (
    <div className="bg-slate-50 min-h-screen font-sans text-slate-900">
      {/* 1. HERO SECTION */}
      <header className="bg-indigo-900 text-white py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-black mb-4 uppercase tracking-tighter">
            Samroden Cali
          </h1>
          <p className="text-indigo-200 text-xl font-medium tracking-wide">
            IT Student • Network Security Specialist • VA
          </p>
        </div>
      </header>

      {/* 2. MAIN PORTFOLIO BODY */}
      <main className="max-w-4xl mx-auto px-6 py-12 space-y-12">
        
        {/* About Me Section */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <AboutMe />
        </div>

        {/* Two Column Layout for Education & Skills */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <Education />
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <Skills />
          </div>
        </div>

        {/* Experience Section */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <Experience />
        </div>

        {/* Contact Section */}
        <div className="bg-indigo-50 p-8 rounded-3xl border-2 border-indigo-100">
          <Contact />
        </div>

      </main>

      {/* 3. FOOTER */}
      <footer className="py-12 text-center text-slate-400 text-sm">
        &copy; 2026 Samroden Cali | Built with React & Tailwind
      </footer>
    </div>
  );
}

export default App;