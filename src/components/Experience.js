import React from 'react';

const Experience = () => {
  return (
    <section>
      <h2 className="text-2xl font-bold text-indigo-900 dark:text-indigo-300 mb-6">💼 Work History</h2>
      <div className="space-y-6">
        <div className="relative pl-6 before:content-[''] before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:bg-indigo-500 before:rounded-full">
          <h3 className="font-bold text-slate-800 dark:text-white text-lg">Virtual Assistant</h3>
          <p className="text-indigo-600 dark:text-indigo-400 font-medium">1.5 Years</p>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Managed administrative tasks, scheduling, and digital organization.</p>
        </div>
        <div className="relative pl-6 before:content-[''] before:absolute before:left-0 before:top-2 before:w-2 before:h-2 before:bg-indigo-500 before:rounded-full">
          <h3 className="font-bold text-slate-800 dark:text-white text-lg">Customer Service Representative</h3>
          <p className="text-indigo-600 dark:text-indigo-400 font-medium">1 Year</p>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Provided technical support and high-level problem resolution for clients.</p>
        </div>
      </div>
    </section>
  );
};

export default Experience;