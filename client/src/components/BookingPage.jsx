import React, { useState } from 'react';
import { FaCalendarCheck, FaRegUser, FaShieldAlt } from 'react-icons/fa';

const BookingPage = () => {
  const [formData, setFormData] = useState({
    checkIn: '',
    checkOut: '',
    guests: '2',
    roomType: 'ocean-suite',
    fullName: '',
    email: '',
    specialRequests: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Enviando dados para o servidor:", formData);

    
    const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://voyage-hotel-backend.onrender.com';
    
    try {
      
      const cleanBaseUrl = API_BASE_URL.endsWith('/') ? API_BASE_URL.slice(0, -1) : API_BASE_URL;

      const response = await fetch(`${cleanBaseUrl}/api/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        alert("✨ Inquiry Sent! Your reservation has been recorded in our sanctuary.");
        setFormData({
          checkIn: '', checkOut: '', guests: '2',
          roomType: 'ocean-suite', fullName: '',
          email: '', specialRequests: ''
        });
      } else {
        alert("❌ Error: " + (data.error || "Ocorreu um erro inesperado"));
      }
    } catch (error) {
      console.error("Erro de conexão:", error);
      alert("❌ Could not connect to the server. Check your internet or backend status.");
    }
  };

  return (
    <section className="min-h-screen bg-[#fcfcfc] pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        
        
        <div className="text-center mb-16">
          <span className="text-[10px] font-bold tracking-[5px] text-[#c19a6b] uppercase">
            Reservations
          </span>
          <h2 className="text-4xl md:text-6xl font-serif text-gray-900 mt-4 mb-6">
            Book Your Sanctuary
          </h2>
          <div className="w-12 h-[1px] bg-[#c19a6b] mx-auto mb-6"></div>
          <p className="text-gray-500 font-light max-w-lg mx-auto leading-relaxed">
            Please provide your details below. Our concierge team will personally review your request and confirm availability within 24 hours.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white shadow-sm border border-gray-100 p-8 md:p-16 rounded-sm">
          
          
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-10 border-b border-gray-50 pb-4">
              <FaCalendarCheck className="text-[#c19a6b] text-xl" />
              <h3 className="text-sm font-bold tracking-[2px] uppercase text-gray-800">Stay Details</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Arrival Date</label>
                <input 
                  type="date" 
                  name="checkIn" 
                  value={formData.checkIn} 
                  onChange={handleChange} 
                  required 
                  className="border-b border-gray-200 py-3 focus:border-[#c19a6b] outline-none transition-colors font-light text-gray-700"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Departure Date</label>
                <input 
                  type="date" 
                  name="checkOut" 
                  value={formData.checkOut} 
                  onChange={handleChange} 
                  required 
                  className="border-b border-gray-200 py-3 focus:border-[#c19a6b] outline-none transition-colors font-light text-gray-700"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Guests</label>
                <select 
                  name="guests" 
                  value={formData.guests} 
                  onChange={handleChange}
                  className="border-b border-gray-200 py-3 focus:border-[#c19a6b] outline-none bg-transparent font-light text-gray-700"
                >
                  <option value="1">1 Person</option>
                  <option value="2">2 People</option>
                  <option value="3">3 People</option>
                  <option value="4+">4+ People</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Accommodation</label>
                <select 
                  name="roomType" 
                  value={formData.roomType} 
                  onChange={handleChange}
                  className="border-b border-gray-200 py-3 focus:border-[#c19a6b] outline-none bg-transparent font-light text-gray-700"
                >
                  <option value="ocean-suite">Ocean Suite</option>
                  <option value="garden-villa">Garden Villa</option>
                  <option value="mountain-retreat">Mountain Retreat</option>
                </select>
              </div>
            </div>
          </div>

          
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-10 border-b border-gray-50 pb-4">
              <FaRegUser className="text-[#c19a6b] text-xl" />
              <h3 className="text-sm font-bold tracking-[2px] uppercase text-gray-800">Personal Information</h3>
            </div>
            
            <div className="space-y-8">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  placeholder="As it appears on your passport"
                  onChange={handleChange}
                  required
                  className="border-b border-gray-200 py-3 focus:border-[#c19a6b] outline-none transition-colors font-light placeholder:text-gray-200 text-gray-700"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  placeholder="contact@example.com"
                  onChange={handleChange}
                  required
                  className="border-b border-gray-200 py-3 focus:border-[#c19a6b] outline-none transition-colors font-light placeholder:text-gray-200 text-gray-700"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Special Requests (Optional)</label>
                <textarea
                  name="specialRequests"
                  value={formData.specialRequests}
                  rows="2"
                  placeholder="Dietary requirements, airport transfer..."
                  onChange={handleChange}
                  className="border-b border-gray-200 py-3 focus:border-[#c19a6b] outline-none transition-colors font-light resize-none placeholder:text-gray-200 text-gray-700"
                ></textarea>
              </div>
            </div>
          </div>

          <div className="text-center flex flex-col items-center">
            <button 
              type="submit" 
              className="group relative overflow-hidden w-full md:w-auto min-w-[280px] px-16 py-5 bg-black text-white text-[11px] font-bold tracking-[4px] uppercase transition-all duration-700 ease-in-out hover:bg-[#c19a6b] hover:shadow-2xl hover:shadow-[#c19a6b]/20 active:scale-[0.98] rounded-sm mb-8"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] transition-transform"></span>
              <span className="relative">Send Request</span>
            </button>

            <div className="flex items-center justify-center gap-3 text-gray-400 text-[9px] uppercase tracking-[3px] opacity-70">
              <div className="w-8 h-[1px] bg-gray-100"></div>
              <div className="flex items-center gap-2">
                <FaShieldAlt className="text-[#c19a6b]" />
                Secure Encrypted Connection
              </div>
              <div className="w-8 h-[1px] bg-gray-100"></div>
            </div>
          </div>

        </form>

        <p className="text-center mt-12 text-[10px] text-gray-400 uppercase tracking-[2px]">
          By confirming, you agree to our <a href="#" className="underline underline-offset-4 hover:text-black transition-colors">Booking Policies</a>
        </p>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}} />
    </section>
  );
};

export default BookingPage;