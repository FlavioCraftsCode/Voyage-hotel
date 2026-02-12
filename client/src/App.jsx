import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';


import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import Services from './components/Services';
import Contacts from './components/Contacts';
import Footer from './components/Footer';
import BookingPage from './components/BookingPage';


const Home = () => {
  useEffect(() => {
    const observerOptions = { threshold: 0.15 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div id="home"><Hero /></div>
      <div id="products" className="reveal"><Products /></div>
      <div id="services" className="reveal"><Services /></div>
      <div id="contacts" className="reveal"><Contacts /></div>
    </>
  );
};

function App() {
  return (
    
    <Router>
      <div className="app-wrapper">
        
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/book" element={<BookingPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;