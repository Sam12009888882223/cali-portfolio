import React from 'react';

const Skills = () => {
  const technical = ["React.js", "Cisco Packet Tracer", "VLSM/Subnetting", "NAT/PAT Config"];
  const professional = ["Communication", "Virtual Assistance", "Problem Solving"];

  return (
    <section>
      <h2 className="text-2xl font-bold text-indigo-900 dark:text-indigo-300 mb-4">🧠 Skills & Expertise</h2>
      
      <div className="space-y-4">
        <div>
          <p className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-2">Technical</p>
          <div className="flex flex-wrap gap-2">
            {technical.map(skill => (
              <span key={skill} className="bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-lg text-sm font-bold border border-indigo-100 dark:border-indigo-800">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-2">Professional</p>
          <div className="flex flex-wrap gap-2">
            {professional.map(skill => (
              <span key={skill} className="bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-3 py-1 rounded-lg text-sm font-medium">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;