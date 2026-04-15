import React, { useState } from 'react';
import AboutMe from './components/AboutMe';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  // This is the "Switch" for the lights
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark" : ""}>
      {/* Background container */}
      <div className="bg-slate-50 dark:bg-slate-900 min-h-screen transition-colors duration-500 pb-20">
        
        {/* Navigation Bar */}
        <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-6 py-4">
          <div className="max-w-4xl mx-auto flex justify-between items-center">
            <span className="font-black text-indigo-600 dark:text-indigo-400 text-xl tracking-tighter">
              SC.PORTFOLIO
            </span>
            
            {/* The Button */}
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="flex items-center gap-2 px-5 py-2 rounded-xl font-bold transition-all shadow-lg bg-indigo-600 text-white dark:bg-yellow-400 dark:text-slate-900"
            >
              <span>{darkMode ? "☀️ Light" : "🌙 Dark"}</span>
            </button>
          </div>
        </nav>

        {/* Content */}
        <main className="max-w-4xl mx-auto px-6 mt-10 space-y-10">
          <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-8 border border-slate-100 dark:border-slate-700">
            <AboutMe />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-8 border border-slate-100 dark:border-slate-700">
              <Education />
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-8 border border-slate-100 dark:border-slate-700">
              <Skills />
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-8 border border-slate-100 dark:border-slate-700">
            <Experience />
          </div>

          <div className="bg-indigo-600 dark:bg-indigo-800 rounded-3xl shadow-2xl p-8 text-white">
            <Contact />
          </div>
        </main>

        <footer className="mt-10 text-center text-slate-400 dark:text-slate-500 text-sm">
          © 2026 Samroden Cali
        </footer>
      </div>
    </div>
  );
}

export default App;