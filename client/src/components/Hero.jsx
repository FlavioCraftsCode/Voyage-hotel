import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaMapMarkerAlt, FaCalendarAlt, FaUserFriends } from 'react-icons/fa';
import heroImg from '../assets/images/hotel-main.jpg'; 

const Hero = () => {
  const navigate = useNavigate();

  const handleBookingRedirect = (e) => {
    e.preventDefault();
    navigate('/book');
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat pt-20"
      style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url(${heroImg})` }}
    >
      <div className="w-full max-w-7xl mx-auto px-6 py-20 flex flex-col items-center">
        
        
        <div className="text-center mb-12 md:mb-20 text-white">
          <span className="block text-[10px] md:text-xs font-bold tracking-[6px] mb-6 opacity-90 uppercase">
            Est. 2026 — Tropical Serenity
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-light leading-[1.1] tracking-tight">
            An Unparalleled <br className="hidden md:block"/> 
            <span className="italic text-4xl md:text-7xl lg:text-8xl">Sanctuary</span>
          </h1>
        </div>

        
        <form 
          className="w-full max-w-6xl bg-white/95 backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.3)] rounded-sm p-2 md:p-3" 
          onSubmit={handleBookingRedirect}
        >
          <div className="flex flex-col lg:flex-row items-stretch">
            
            
            <div className="flex-1 p-4 md:p-5 flex flex-col gap-2 group cursor-pointer border-b lg:border-b-0 lg:border-r border-gray-100">
              <label className="flex items-center gap-2 text-[9px] font-bold tracking-[2px] text-gray-400 uppercase group-hover:text-[#c19a6b] transition-colors">
                <FaMapMarkerAlt /> Destination
              </label>
              <input 
                type="text" 
                placeholder="Where to go?" 
                className="w-full text-sm font-medium outline-none placeholder:text-gray-300 bg-transparent py-1"
              />
            </div>
            
            
            <div className="flex-[1.5] p-4 md:p-5 flex flex-col gap-2 group cursor-pointer border-b lg:border-b-0 lg:border-r border-gray-100">
              <label className="flex items-center gap-2 text-[9px] font-bold tracking-[2px] text-gray-400 uppercase group-hover:text-[#c19a6b] transition-colors">
                <FaCalendarAlt /> Arrival & Departure
              </label>
              <div className="flex items-center justify-between gap-2 md:gap-4">
                <input 
                  type="date" 
                  className="w-full text-[13px] md:text-sm font-medium outline-none bg-transparent cursor-pointer min-w-0" 
                />
                <span className="text-gray-200 self-center">|</span>
                <input 
                  type="date" 
                  className="w-full text-[13px] md:text-sm font-medium outline-none bg-transparent cursor-pointer min-w-0" 
                />
              </div>
            </div>

            
            <div className="flex-none lg:w-48 p-4 md:p-5 flex flex-col gap-2 group cursor-pointer border-b lg:border-b-0 lg:border-r border-gray-100">
              <label className="flex items-center gap-2 text-[9px] font-bold tracking-[2px] text-gray-400 uppercase group-hover:text-[#c19a6b] transition-colors">
                <FaUserFriends /> Guests
              </label>
              <select className="w-full text-sm font-medium outline-none bg-transparent cursor-pointer">
                <option>2 Adults, 1 Room</option>
                <option>1 Adult, 1 Room</option>
                <option>2 Adults, 2 Rooms</option>
              </select>
            </div>

            
            <div className="p-2 flex items-center lg:min-w-[220px]">
              <button 
                type="submit" 
                className="relative overflow-hidden group w-full h-full min-h-[55px] bg-gray-900 text-white text-[11px] font-bold tracking-[3px] uppercase px-6 transition-all duration-500 rounded-sm"
              >
                <span className="relative z-10 group-hover:text-white transition-colors duration-500">
                  Check Availability
                </span>
                <div className="absolute inset-0 bg-[#c19a6b] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
              </button>
            </div>

          </div>
        </form>
      </div>
    </section>
  );
};

export default Hero;