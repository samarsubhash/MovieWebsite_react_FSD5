import React from 'react';

function Services({ services }) {
  return (
    <div className="w-full flex flex-col items-center justify-center min-h-screen pt-28 pb-16 bg-gradient-to-b from-black via-purple-950 to-black">
      <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-12 tracking-tight drop-shadow-lg">Our Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-4xl px-4">
        {services.map((service, idx) => (
          <div key={idx} className="bg-black/70 border-2 border-purple-700 rounded-2xl shadow-2xl p-10 flex flex-col items-center hover:scale-105 hover:border-purple-400 transition-transform duration-300">
            <h3 className="font-medium text-base text-white">{service.name}</h3>
            <h3 className="text-2xl font-bold text-white mb-3 text-center drop-shadow">{service.name}</h3>
            <p className="text-gray-300 text-center text-lg">{service.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;
