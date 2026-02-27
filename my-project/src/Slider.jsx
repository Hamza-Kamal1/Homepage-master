import React, { useState } from 'react';

const Slider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const sliderData = [
    {
      id: 1,
      title: "Discover innovative ways to decorate",
      desc: "We provide unmatched quality, comfort, and style for property owners across the country...",
      desktopImg: "/images/desktop-image-hero-1.jpg",
    },
    {
      id: 2,
      title: "We are available all over the world",
      desc: "With stores all over the world, it's easy for you to find furniture for your home...",
      desktopImg: "/images/desktop-image-hero-2.jpg",
    },
    {
      id: 3,
      title: "Manufactured with the best materials",
      desc: "Our modern furniture store provide a high level of quality. Our company has invested...",
      desktopImg: "/images/desktop-image-hero-3.jpg",
    }
  ];

  // دالة التغيير المباشرة
  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % sliderData.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + sliderData.length) % sliderData.length);
  };

  return (
    <div className="flex flex-col md:flex-row">
      
      {/* الجزء الخاص بالصورة والأزرار */}
      <div className="relative md:w-7/12">
        <img 
          src={sliderData[currentIndex].desktopImg} 
          alt="hero" 
          className="w-full h-full object-fill"
        />
        
        {/* أزرار التنقل - مكانها مباشر وواضح */}
        <div className="absolute bottom-0 right-0 md:-right-[140px] flex bg-black">
          <button onClick={handlePrev} className="p-6 px-7 hover:bg-neutral-800 transition">
            <img src="/images/icon-angle-left.svg" alt="left" />
          </button>
          <button onClick={handleNext} className="p-6 px-7 hover:bg-neutral-800 transition">
            <img src="/images/icon-angle-right.svg" alt="right" />
          </button>
        </div>
      </div>

      {/* الجزء الخاص بالنصوص */}
      <div className="md:w-5/12 flex flex-col justify-center px-10 py-20 md:px-20">
        <h1 className="text-4xl font-bold mb-6">
          {sliderData[currentIndex].title}
        </h1>
        <p className="text-gray-400 mb-10">
          {sliderData[currentIndex].desc}
        </p>
        <button className="flex items-center gap-6 tracking-[10px] uppercase font-bold hover:text-gray-400 transition">
          Shop Now <img src="/images/icon-arrow.svg" alt="" />
        </button>
      </div>

    </div>
  );
}

export default Slider;
