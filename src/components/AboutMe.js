import React from 'react';

const AboutMe = () => {
  return (
    <section>
      <h2 className="text-3xl font-bold text-indigo-900 dark:text-indigo-300 mb-6 flex items-center">
        <span className="mr-3">👤</span> About Me
      </h2>
      
      <div className="space-y-4 text-slate-600 dark:text-slate-300 text-lg leading-relaxed">
        <p>
          I am <span className="text-indigo-600 dark:text-indigo-400 font-bold">Samroden Cali</span>, a 24-year-old 
          Information Technology student at the <span className="italic">University of the Cordilleras</span>, 
          specializing in <span className="font-semibold text-slate-800 dark:text-white">Network Security</span>.
        </p>

        <p>
          Beyond my academic studies, I have built a strong professional foundation with 
          <span className="font-semibold text-slate-800 dark:text-white"> 1.5 years of experience as a Virtual Assistant</span> and 
          <span className="font-semibold text-slate-800 dark:text-white"> 1 year in Customer Service</span>. 
          This background has sharpened my communication skills and my ability to solve complex problems under pressure.
        </p>

        <p>
          I stand 5'7" and, when I'm not configuring networks or coding, you'll likely find me immersed in 
          online games—a hobby that fueled my initial curiosity for technology and high-performance systems. 
          I am deeply interested in the intersection of <span className="text-indigo-600 dark:text-indigo-400 font-medium">web development and digital security</span>.
        </p>
      </div>

      {/* Quick Fact Tags */}
      <div className="mt-8 flex flex-wrap gap-3">
        <div className="bg-slate-100 dark:bg-slate-700 px-4 py-2 rounded-xl text-sm font-medium">
          📍 Baguio City, PH
        </div>
        <div className="bg-slate-100 dark:bg-slate-700 px-4 py-2 rounded-xl text-sm font-medium">
          🎮 Gamer
        </div>
        <div className="bg-slate-100 dark:bg-slate-700 px-4 py-2 rounded-xl text-sm font-medium">
          🛡️ Security Enthusiast
        </div>
      </div>
    </section>
  );
};

export default AboutMe;