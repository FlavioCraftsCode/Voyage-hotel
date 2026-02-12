import React from 'react';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaCompass } from 'react-icons/fa';
import contactImg from '../assets/images/hotel-main.jpg'; 

const Contacts = () => {
  return (
    
    <section className="pt-20 pb-10 md:py-32 bg-white px-6 md:px-[8%]" id="contacts">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
        
        
        <div className="w-full lg:w-1/2 flex flex-col justify-center order-2 lg:order-1">
          <span className="text-[10px] md:text-xs font-bold tracking-[4px] text-[#c19a6b] mb-4 uppercase">
            Contact Our Concierge
          </span>
          <h2 className="text-4xl md:text-6xl font-serif text-gray-900 mb-8 md:mb-12 leading-tight tracking-tight">
            Seamless <br className="hidden md:block" /> Connection
          </h2>
          
          <div className="space-y-8 md:space-y-10 mb-12 md:mb-16">
            <div className="flex items-start gap-5">
              <span className="text-[#c19a6b] text-xl mt-1 shrink-0">
                <FaEnvelope />
              </span>
              <div className="flex flex-col">
                <label className="text-[9px] font-black tracking-[2px] text-gray-400 uppercase mb-1">Inquiries</label>
                <p className="text-gray-800 font-light tracking-wide text-base md:text-lg italic break-all md:break-normal">stay@voyage-homes.demo</p>
              </div>
            </div>
            
            <div className="flex items-start gap-5">
              <span className="text-[#c19a6b] text-xl mt-1 shrink-0">
                <FaPhoneAlt />
              </span>
              <div className="flex flex-col">
                <label className="text-[9px] font-black tracking-[2px] text-gray-400 uppercase mb-1">Assistance</label>
                <p className="text-gray-800 font-light tracking-wide text-base md:text-lg">+00 123 456 7890</p>
              </div>
            </div>
            
            <div className="flex items-start gap-5">
              <span className="text-[#c19a6b] text-xl mt-1 shrink-0">
                <FaMapMarkerAlt />
              </span>
              <div className="flex flex-col">
                <label className="text-[9px] font-black tracking-[2px] text-gray-400 uppercase mb-1">Our Sanctuary</label>
                <p className="text-gray-800 font-light tracking-wide text-base md:text-lg max-w-sm">
                  Secret Bay, Meridian Zero Route <br />
                  <span className="text-sm text-gray-400 italic">Accessible by Private Charter</span>
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-10">
            <h4 className="flex items-center gap-3 text-xs font-bold tracking-[2px] text-gray-900 uppercase mb-6">
              <FaCompass className="text-[#c19a6b]" /> Surroundings
            </h4>
            <div className="flex flex-wrap gap-2 md:gap-3">
              {["Crystal Waters", "Open Horizon", "Deep Blue", "Celestial Skies"].map((tag) => (
                <span 
                  key={tag} 
                  className="px-3 py-2 bg-gray-50 text-[9px] font-bold tracking-widest text-gray-400 rounded-sm border border-gray-100 uppercase"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        
        <div className="w-full lg:w-1/2 order-1 lg:order-2">
          <div className="relative w-full aspect-[4/5] md:aspect-square lg:h-[650px] rounded-2xl md:rounded-[40px] overflow-hidden shadow-2xl group">
            <img 
              src={contactImg} 
              alt="Voyage Sanctuary View" 
              className="absolute inset-0 w-full h-full object-cover grayscale-[0.1] transition-transform duration-[2000ms] group-hover:scale-110"
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-90"></div>
            
            
            <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 text-white">
              <p className="text-[8px] tracking-[4px] uppercase font-bold mb-1 opacity-80">Arrival View</p>
              <h4 className="text-xl md:text-2xl font-serif">Private Jetty</h4>
            </div>
          </div>
        </div>
      </div>

      
      <div className="mt-12 md:mt-20 text-center border-t border-gray-50 pt-10">
        <p className="text-[9px] text-gray-300 tracking-[2px] uppercase">
          © 2026 Voyage Luxury Homes — Fictional Concept for Portfolio Purposes
        </p>
      </div>
    </section>
  );
};

export default Contacts;