import React from 'react';

const Education = () => {
  return (
    <section>
      <h2 className="text-2xl font-bold text-indigo-900 dark:text-indigo-300 mb-4">🎓 Education</h2>
      <div className="border-l-4 border-indigo-500 pl-4 py-2">
        <h3 className="text-xl font-bold text-slate-800 dark:text-white">BS in Information Technology</h3>
        <p className="text-indigo-600 dark:text-indigo-400 font-semibold text-lg">Major in Network Security</p>
        <p className="text-slate-500 dark:text-slate-400 mt-1">University of the Cordilleras</p>
        <p className="text-slate-400 text-sm italic">Expected Graduation: 2027</p>
      </div>
    </section>
  );
};

export default Education;