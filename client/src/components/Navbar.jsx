import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaTimes, FaBars, FaUserCircle, FaSignOutAlt, FaEnvelope, FaLock, FaUser, FaChevronRight } from 'react-icons/fa';
import myLogo from '../assets/images/Logo.png';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isLoginTab, setIsLoginTab] = useState(true);
  const [user, setUser] = useState(null);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  
  useEffect(() => {
    const savedUser = localStorage.getItem('voyage_user');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  
  useEffect(() => {
    document.body.style.overflow = (isOpen || showAuthModal) ? 'hidden' : 'unset';
  }, [isOpen, showAuthModal]);

  const handleLogout = () => {
    localStorage.removeItem('voyage_token');
    localStorage.removeItem('voyage_user');
    setUser(null);
    setShowUserMenu(false);
    setIsOpen(false);
    navigate('/');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    const endpoint = isLoginTab ? '/api/auth/login' : '/api/auth/register';
    
    
    const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://voyage-hotel-backend.onrender.com';
    
    try {
      
      const cleanBaseUrl = API_BASE_URL.endsWith('/') ? API_BASE_URL.slice(0, -1) : API_BASE_URL;
      
      const response = await fetch(`${cleanBaseUrl}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      
      const result = await response.json();

      if (response.ok) {
        if (isLoginTab) {
          localStorage.setItem('voyage_token', result.token);
          localStorage.setItem('voyage_user', JSON.stringify(result.user));
          setUser(result.user);
          setShowAuthModal(false);
        } else {
          setIsLoginTab(true);
          alert('Conta criada com sucesso! Faça login para continuar.');
        }
      } else {
        setError(result.error || 'Ocorreu um erro.');
      }
    } catch (err) {
      console.error("Erro de conexão:", err);
      setError('Erro ao conectar com o servidor.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleNavClick = (sectionId) => {
    setIsOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => scrollToSection(sectionId), 100);
    } else {
      scrollToSection(sectionId);
    }
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
  };

  const menuItems = [
    { label: 'Home', id: 'home' },
    { label: 'Suites & Villas', id: 'products' },
    { label: 'Services', id: 'services' },
    { label: 'Contacts', id: 'contacts' }
  ];

  return (
    <>
      
      <nav className="fixed top-0 left-0 right-0 z-[1000] bg-white/90 backdrop-blur-md border-b border-gray-100 px-4 md:px-10 h-[80px] flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => handleNavClick('home')}>
          <img src={myLogo} alt="Voyage" className="h-8 md:h-10 transition-transform group-hover:scale-105" />
          <span className="font-bold text-base md:text-lg tracking-[3px] text-black uppercase">Voyage</span>
        </div>

        
        <div className="hidden md:flex items-center gap-8">
          {menuItems.map((item) => (
            <button 
              key={item.id} 
              onClick={() => handleNavClick(item.id)} 
              className="text-[10px] font-bold tracking-[2px] uppercase hover:text-[#c19a6b] transition-all relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-[#c19a6b] hover:after:w-full after:transition-all"
            >
              {item.label}
            </button>
          ))}

          {user ? (
            <div className="relative">
              <button 
                onClick={() => setShowUserMenu(!showUserMenu)} 
                className="flex items-center gap-3 focus:outline-none hover:opacity-80 transition-opacity"
              >
                <div className="text-right">
                  <p className="text-[9px] font-bold tracking-widest uppercase text-[#c19a6b]">Guest</p>
                  <p className="text-[11px] font-serif italic">{user.name}</p>
                </div>
                <FaUserCircle className="text-2xl text-gray-400" />
              </button>

              {showUserMenu && (
                <div className="absolute right-0 mt-4 w-64 bg-white shadow-2xl ring-1 ring-black/5 py-2 animate-in fade-in slide-in-from-top-2 z-[1100]">
                  <div className="px-6 py-4 border-b border-gray-50">
                    <p className="text-[10px] font-bold tracking-widest uppercase text-gray-400 mb-1">Account Info</p>
                    <p className="text-sm font-serif truncate">{user.name}</p>
                    <p className="text-[10px] text-gray-400 truncate lowercase">{user.email}</p>
                  </div>
                  
                  <button className="w-full text-left px-6 py-4 text-[10px] font-bold tracking-widest uppercase hover:bg-gray-50 transition-colors">
                    My Bookings
                  </button>
                  
                  <div className="h-[1px] bg-gray-100 mx-4 my-1" />
                  
                  <button 
                    onClick={handleLogout} 
                    className="w-full text-left px-6 py-4 text-[10px] font-bold tracking-widest uppercase text-red-500 hover:bg-red-50 flex items-center justify-between transition-colors"
                  >
                    Sign Out <FaSignOutAlt />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button onClick={() => setShowAuthModal(true)} className="text-[10px] font-bold tracking-[2px] border border-black px-8 py-3 uppercase hover:bg-black hover:text-white transition-all">
              Login
            </button>
          )}
        </div>

        
        <button className="md:hidden text-2xl p-2" onClick={() => setIsOpen(true)}>
          <FaBars />
        </button>
      </nav>

      
      <div className={`fixed inset-0 z-[1100] bg-white transition-all duration-500 ease-in-out ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="flex justify-between items-center px-6 h-[80px] border-b border-gray-50 bg-white">
           <span className="font-bold tracking-[2px] text-sm uppercase text-black">Voyage</span>
           <button onClick={() => setIsOpen(false)} className="text-2xl p-2 text-black"><FaTimes /></button>
        </div>

        <div className="h-[calc(100vh-80px)] overflow-y-auto flex flex-col p-8 sm:p-12 gap-10 pb-20">
          <div className="flex flex-col gap-6">
            <p className="text-[10px] font-bold tracking-[4px] text-[#c19a6b] uppercase">Explore</p>
            <div className="flex flex-col gap-5">
              {menuItems.map((item) => (
                <button key={item.id} onClick={() => handleNavClick(item.id)} className="text-left text-4xl sm:text-5xl font-serif flex items-center justify-between group py-1">
                  {item.label} <FaChevronRight className="text-sm text-[#c19a6b]" />
                </button>
              ))}
            </div>
          </div>

          <div className="h-[1px] bg-gray-100 w-full" />

          <div className="flex flex-col gap-6">
            <p className="text-[10px] font-bold tracking-[4px] text-[#c19a6b] uppercase">Account</p>
            {user ? (
              <div className="flex flex-col gap-6">
                 <div>
                    <p className="text-gray-400 text-[10px] uppercase tracking-widest mb-1">Authenticated Guest</p>
                    <p className="font-serif text-3xl">{user.name}</p>
                    <p className="text-sm text-gray-400 lowercase">{user.email}</p>
                 </div>
                 <button 
                  onClick={handleLogout} 
                  className="flex items-center gap-3 text-red-500 font-bold text-[11px] tracking-[3px] uppercase border border-red-100 w-fit px-8 py-4 hover:bg-red-50"
                 >
                   <FaSignOutAlt /> Sign Out
                 </button>
              </div>
            ) : (
              <button onClick={() => { setIsOpen(false); setShowAuthModal(true); }} className="text-left text-4xl sm:text-5xl font-serif flex items-center justify-between">
                Sign In <FaChevronRight className="text-sm text-[#c19a6b]" />
              </button>
            )}
          </div>
        </div>
      </div>

      
      {showAuthModal && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-in fade-in" onClick={() => setShowAuthModal(false)} />
          <div className="bg-white w-full max-w-[420px] relative shadow-2xl animate-in zoom-in-95 duration-300">
            <button onClick={() => setShowAuthModal(false)} className="absolute top-6 right-6 text-gray-400 hover:text-black transition-colors"><FaTimes size={20} /></button>
            
            <div className="p-8 md:p-12">
              <div className="text-center mb-10">
                <h2 className="text-3xl font-serif">{isLoginTab ? 'Sign In' : 'Join Us'}</h2>
                <div className="w-10 h-[1px] bg-[#c19a6b] mx-auto mt-4" />
              </div>

              <div className="flex border-b border-gray-100 mb-8">
                <button onClick={() => setIsLoginTab(true)} className={`flex-1 pb-4 text-[10px] font-bold tracking-[2px] uppercase transition-all ${isLoginTab ? 'border-b-2 border-black text-black' : 'text-gray-300'}`}>Login</button>
                <button onClick={() => setIsLoginTab(false)} className={`flex-1 pb-4 text-[10px] font-bold tracking-[2px] uppercase transition-all ${!isLoginTab ? 'border-b-2 border-black text-black' : 'text-gray-300'}`}>Register</button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {!isLoginTab && (
                  <div className="group border-b border-gray-200 focus-within:border-[#c19a6b] transition-all">
                    <label className="text-[9px] font-bold tracking-widest text-gray-400 uppercase">Full Name</label>
                    <div className="flex items-center gap-3 py-2">
                      <FaUser className="text-gray-300 text-xs" />
                      <input type="text" required className="w-full outline-none text-xs tracking-wide" onChange={(e) => setFormData({...formData, name: e.target.value})} />
                    </div>
                  </div>
                )}
                <div className="group border-b border-gray-200 focus-within:border-[#c19a6b] transition-all">
                  <label className="text-[9px] font-bold tracking-widest text-gray-400 uppercase">Email Address</label>
                  <div className="flex items-center gap-3 py-2">
                    <FaEnvelope className="text-gray-300 text-xs" />
                    <input type="email" required className="w-full outline-none text-xs tracking-wide" onChange={(e) => setFormData({...formData, email: e.target.value})} />
                  </div>
                </div>
                <div className="group border-b border-gray-200 focus-within:border-[#c19a6b] transition-all">
                  <label className="text-[9px] font-bold tracking-widest text-gray-400 uppercase">Password</label>
                  <div className="flex items-center gap-3 py-2">
                    <FaLock className="text-gray-300 text-xs" />
                    <input type="password" required className="w-full outline-none text-xs tracking-wide" onChange={(e) => setFormData({...formData, password: e.target.value})} />
                  </div>
                </div>

                {error && <p className="text-[10px] text-red-500 font-bold text-center pt-2 animate-bounce">{error}</p>}

                <button 
                  disabled={isLoading}
                  type="submit" 
                  className="w-full bg-black text-white py-5 text-[10px] font-bold tracking-[4px] uppercase hover:bg-[#c19a6b] transition-all duration-500 mt-6 disabled:bg-gray-400"
                >
                  {isLoading ? 'Processing...' : (isLoginTab ? 'Enter Sanctuary' : 'Create Account')}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;