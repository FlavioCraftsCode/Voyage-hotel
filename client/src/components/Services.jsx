import React from 'react';
import s1 from '../assets/images/Services1.jpg';
import s2 from '../assets/images/Services2.jpg';
import s3 from '../assets/images/Services3.jpg';

const Services = () => {
  const servicesData = [
    {
      id: 1,
      img: s1,
      title: "Fine Dining",
      description: "Experience a symphony of flavors in our newly refurbished restaurant. Every dish is carefully crafted by world-class chefs to provide an intimate and panoramic culinary journey.",
      tag: "GASTRONOMY"
    },
    {
      id: 2,
      img: s2,
      title: "Wellness Pool",
      description: "Dive into serenity in our temperature-controlled swimming oasis. Designed to blend seamlessly with the horizon, it offers the perfect escape for morning laps or sunset relaxation.",
      tag: "RELAXATION"
    },
    {
      id: 3,
      img: s3,
      title: "Lounge & Spirits",
      description: "Unwind at our poolside bar, where artisanal cocktails and premium spirits meet the gentle ocean breeze. A refined atmosphere for sophisticated evenings.",
      tag: "NIGHTLIFE"
    }
  ];

  return (
    <section id="services" className="bg-[#0a1a14] py-24 px-6 md:px-[8%] text-white">
      <div className="max-w-7xl mx-auto">
        
        <header className="flex flex-col items-center mb-24 text-center">
          <span className="text-[10px] md:text-xs font-bold tracking-[4px] text-gray-400 mb-6 uppercase">
            GUEST EXPERIENCE
          </span>
          <h2 className="text-4xl md:text-7xl font-serif mb-8 tracking-tight">
            World Class Facilities
          </h2>
          <div className="w-24 h-[1px] bg-[#c19a6b]"></div>
        </header>

        
        <div className="space-y-32">
          {servicesData.map((service, index) => (
            <div 
              key={service.id}
              className={`flex flex-col md:flex-row items-center gap-12 md:gap-24 ${
                index % 2 !== 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              
              <div className="w-full md:w-1/2 overflow-hidden rounded-[40px] shadow-2xl">
                <img 
                  src={service.img} 
                  alt={service.title} 
                  className="w-full h-[400px] md:h-[550px] object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>

              
              <div className="w-full md:w-1/2 flex flex-col items-start space-y-6">
                <span className="text-[10px] font-bold tracking-[3px] text-[#c19a6b] uppercase">
                  {service.tag}
                </span>
                <h3 className="text-3xl md:text-5xl font-serif tracking-wide leading-tight text-white">
                  {service.title}
                </h3>
                <p className="text-gray-400 font-light leading-relaxed text-lg max-w-md">
                  {service.description}
                </p>
                
                
                <button className="mt-4 px-10 py-3 border border-[#c19a6b]/40 text-[#c19a6b] text-[11px] font-bold tracking-[2px] uppercase rounded-full hover:bg-[#c19a6b] hover:text-white transition-all duration-500">
                  Explore More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;