import React from 'react';
import myLogo from '../assets/images/Logo.png'; 
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faInstagram, faFacebookF } from '@fortawesome/free-brands-svg-icons';
import { useNavigate } from 'react-router-dom'; 

const Footer = () => {
  const navigate = useNavigate(); 

  const handleScroll = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 90;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  
  const goToBooking = () => {
    navigate('/book');
    window.scrollTo(0, 0); 
  };

  return (
    <footer className="bg-[#0a0a0a] text-white pt-20 pb-10 px-6 md:px-[8%] border-t border-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          
          
          <div className="flex flex-col space-y-6">
            <div className="flex items-center gap-4">
              <img 
                src={myLogo} 
                alt="Voyage Luxury Logo" 
                className="h-12 w-auto object-contain transition-transform duration-500 hover:scale-110" 
              />
              <div className="flex flex-col">
                <span className="font-black text-xl tracking-[4px] leading-none">VOYAGE</span>
                <span className="text-[8px] tracking-[2px] text-[#c19a6b] font-bold mt-1">LUXURY HOMES</span>
              </div>
            </div>
            <p className="text-gray-500 text-sm font-light leading-relaxed max-w-xs italic">
              "Redefining the art of luxury hospitality. A sanctuary where nature meets sophisticated elegance in every detail."
            </p>
            <div className="flex gap-5">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#c19a6b] hover:border-[#c19a6b] transition-all duration-300">
                <FontAwesomeIcon icon={faInstagram} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#c19a6b] hover:border-[#c19a6b] transition-all duration-300">
                <FontAwesomeIcon icon={faFacebookF} />
              </a>
            </div>
          </div>

          
          <div>
            <h4 className="text-[10px] font-bold tracking-[3px] uppercase mb-8 text-[#c19a6b]">Navigation</h4>
            <ul className="space-y-4">
              {['Home', 'Products', 'Services', 'Contacts'].map((item) => (
                <li key={item}>
                  <a 
                    href={`#${item.toLowerCase()}`} 
                    onClick={(e) => handleScroll(e, item.toLowerCase() === 'products' ? 'products' : item.toLowerCase())}
                    className="text-gray-400 hover:text-white text-[13px] font-light tracking-wide transition-colors flex items-center group"
                  >
                    <span className="w-0 group-hover:w-4 h-[1px] bg-[#c19a6b] mr-0 group-hover:mr-2 transition-all duration-300"></span>
                    {item === 'Products' ? 'Rooms & Suites' : item === 'Services' ? 'Our Facilities' : item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          
          <div>
            <h4 className="text-[10px] font-bold tracking-[3px] uppercase mb-8 text-[#c19a6b]">Experience</h4>
            <ul className="space-y-4">
              {['Special Offers', 'Wellness & Spa', 'Private Villas', 'Booking Policy'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 hover:text-white text-[13px] font-light tracking-wide transition-colors flex items-center group">
                    <span className="w-0 group-hover:w-4 h-[1px] bg-[#c19a6b] mr-0 group-hover:mr-2 transition-all duration-300"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          
          <div className="flex flex-col space-y-6">
            <h4 className="text-[10px] font-bold tracking-[3px] uppercase mb-2 text-[#c19a6b]">Location</h4>
            <div className="text-gray-400 text-[13px] font-light leading-relaxed">
              <p>Meridian Zero Route, Secret Bay</p>
              <p>Private Island Sanctuary</p>
              <p className="mt-4 text-white font-medium">+00 123 456 7890</p>
            </div>
            
            
            <button 
              onClick={goToBooking}
              className="w-full px-8 py-4 bg-transparent border border-[#c19a6b] text-[#c19a6b] text-[10px] font-bold tracking-[2px] uppercase hover:bg-[#c19a6b] hover:text-white transition-all duration-500"
            >
              Book a Stay
            </button>
          </div>
        </div>

        
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] text-gray-600 tracking-[2px] uppercase">
            &copy; 2026 Voyage Luxury Hotels. Conceptual Demonstration.
          </p>
          <div className="flex gap-8 text-[10px] text-gray-600 tracking-[2px] uppercase">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;