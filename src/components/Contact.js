import React from 'react';

const Contact = () => {
  return (
    <section>
      <h2 className="text-2xl font-bold mb-6 flex items-center">
        <span className="mr-3">📧</span> Let's Connect
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <a href="tel:09071671423" className="flex items-center group">
          <div className="w-10 h-10 bg-indigo-500/20 rounded-full flex items-center justify-center mr-4 group-hover:bg-indigo-500 transition-colors">
            📱
          </div>
          <div>
            <p className="text-xs text-indigo-200 uppercase font-bold">Phone</p>
            <p className="font-medium">0907-167-1423</p>
          </div>
        </a>
        
        <div className="flex items-center group">
          <div className="w-10 h-10 bg-indigo-500/20 rounded-full flex items-center justify-center mr-4">
            👤
          </div>
          <div>
            <p className="text-xs text-indigo-200 uppercase font-bold">Social Media</p>
            <p className="font-medium">Sam Cali (FB/IG)</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;