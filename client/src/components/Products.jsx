import React, { useState } from 'react'; 
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';

import p1 from '../assets/images/Products1.jpg';
import p2 from '../assets/images/Products2.jpg';
import p3 from '../assets/images/Products3.jpg';
import p4 from '../assets/images/Products4.jpg';
import p5 from '../assets/images/Products5.jpg';

const ArrowIcon = ({ direction }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {direction === 'left' ? <path d="M15 18l-6-6 6-6" /> : <path d="M9 18l6-6-6-6" />}
  </svg>
);

const Products = () => {
  const rooms = [
    { id: 1, img: p1, title: "Ocean Suite", price: "850", type: "LUXURY" },
    { id: 2, img: p2, title: "Garden Villa", price: "620", type: "EXCLUSIVE" },
    { id: 3, img: p3, title: "Mountain Retreat", price: "540", type: "NATURE" },
    { id: 4, img: p4, title: "Riverside Cabin", price: "480", type: "SERENITY" },
    { id: 5, img: p5, title: "Horizon Room", price: "710", type: "PREMIUM" },
  ];

  
  const [prevEl, setPrevEl] = useState(null);
  const [nextEl, setNextEl] = useState(null);

  return (
    <section id="products" className="py-24 bg-white px-6 md:px-[5%]">
      
      <div className="flex flex-col items-center mb-16 text-center">
        <span className="text-[10px] md:text-xs font-bold tracking-[4px] text-gray-500 mb-4 uppercase">
          Discover Our
        </span>
        <h2 className="text-4xl md:text-6xl font-serif text-gray-900 mb-6 tracking-tight">
          Rooms & Suites
        </h2>
        <div className="w-16 h-[1.5px] bg-[#c19a6b]"></div>
      </div>

      <div className="relative group max-w-7xl mx-auto">
        
        
        <div className="absolute -top-12 right-0 md:left-0 flex gap-4 z-20">
          <button
            ref={(node) => setPrevEl(node)}
            className="p-2 text-gray-400 hover:text-black transition-colors duration-300 disabled:opacity-20 cursor-pointer active:scale-90"
            aria-label="Previous slide"
          >
            <ArrowIcon direction="left" />
          </button>
          <button
            ref={(node) => setNextEl(node)}
            className="p-2 text-gray-400 hover:text-black transition-colors duration-300 disabled:opacity-20 cursor-pointer active:scale-90"
          >
            <ArrowIcon direction="right" />
          </button>
        </div>

        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={25}
          slidesPerView={1}
          loop={true}
          speed={1000}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          
          navigation={{
            prevEl,
            nextEl,
          }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1440: { slidesPerView: 4 },
          }}
          className="pb-10"
        >
          {rooms.map((room) => (
            <SwiperSlide key={room.id}>
              <div className="group/card cursor-pointer">
                <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-gray-100 mb-6">
                  <img
                    src={room.img}
                    alt={room.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/5 group-hover/card:bg-black/0 transition-colors duration-500"></div>
                </div>

                <div className="text-center">
                  <span className="text-[9px] font-bold tracking-[3px] text-gray-400 uppercase mb-2 block">
                    {room.type}
                  </span>
                  <h3 className="text-xl md:text-2xl font-serif text-gray-800 mb-3 group-hover/card:text-[#c19a6b] transition-colors duration-300">
                    {room.title}
                  </h3>
                  <p className="text-sm text-gray-500 font-light tracking-wide">
                    From <span className="font-bold text-black ml-1">${room.price}</span>
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Products;