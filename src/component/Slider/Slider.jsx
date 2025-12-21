'use client';
import React, { useState, useEffect, useCallback } from 'react';
import { 
  FiChevronLeft, 
  FiChevronRight, 
  FiStar, 
  FiClock, 
  FiTruck,
  FiHeart,
  FiShoppingCart
} from 'react-icons/fi';
import { IoFastFoodOutline } from 'react-icons/io5';
import { GiHotSpices } from 'react-icons/gi';
import { MdLocalOffer, MdVerified } from 'react-icons/md';
import Image from 'next/image';

const Slider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isFavorite, setIsFavorite] = useState([]);

  const slides = [
    // {
    //   id: 1,
    //   title: "Spicy Chicken Biryani",
    //   subtitle: "Traditional Bangladeshi Delight",
    //   description: "Authentic biryani cooked with aromatic spices.",
    //   image: "https://images.unsplash.com/photo-1563379091339-03246963d9d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    //   bgColor: "from-orange-500/90 to-red-600/90",
    //   textColor: "text-white",
    //   offer: "30% OFF",
    //   rating: 4.8,
    //   deliveryTime: "30-40 min",
    //   price: "৳ 450",
    //   tags: ["Spicy", "Popular"]
    // },
    {
      id: 2,
      title: "Beef Kacchi Biryani",
      subtitle: "Premium Mutton Special",
      description: "Premium quality mutton slow-cooked.",
      image: "https://images.unsplash.com/photo-1599043513900-ed6fe01d3833?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      bgColor: "from-amber-700/90 to-yellow-600/90",
      textColor: "text-white",
      offer: "Free Dessert",
      rating: 4.9,
      deliveryTime: "40-50 min",
      price: "৳ 650",
      tags: ["Premium", "Limited"]
    },
    {
      id: 3,
      title: "Vegetable Platter",
      subtitle: "Healthy & Fresh",
      description: "Fresh seasonal vegetables.",
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      bgColor: "from-emerald-500/90 to-green-600/90",
      textColor: "text-white",
      rating: 4.5,
      deliveryTime: "25-35 min",
      price: "৳ 350",
      tags: ["Vegetarian", "Healthy"]
    },
    {
      id: 4,
      title: "Grilled Sea Food",
      subtitle: "Ocean Fresh Delicacy",
      description: "Fresh catch grilled.",
      image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      bgColor: "from-blue-500/90 to-cyan-600/90",
      textColor: "text-white",
      offer: "20% OFF",
      rating: 4.7,
      deliveryTime: "35-45 min",
      price: "৳ 750",
      tags: ["Seafood", "Premium"]
    },
    {
      id: 5,
      title: "Mango Lassi",
      subtitle: "Sweet Summer Treat",
      description: "Creamy mango lassi.",
      image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      bgColor: "from-pink-500/90 to-rose-600/90",
      textColor: "text-white",
      offer: "Buy 1 Get 1",
      rating: 4.6,
      deliveryTime: "20-30 min",
      price: "৳ 250",
      tags: ["Dessert", "Summer"]
    }
  ];

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, [slides.length]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const toggleFavorite = (id) => {
    setIsFavorite((prev) => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying);
  };

  useEffect(() => {
    let interval;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        nextSlide();
      }, 4000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide]);

  return (
    <div className="relative w-full">
      {/* Mobile & Tablet Slider (16:9 aspect ratio) */}
      <div className="lg:hidden">
        <div className="relative aspect-video w-full overflow-hidden rounded-xl md:rounded-2xl shadow-lg">
          {/* Slides Container */}
          <div 
            className="flex h-full transition-transform duration-300 ease-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {slides.map((slide) => (
              <div
                key={slide.id}
                className="relative w-full h-full shrink-0"
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    className="object-cover"
                    sizes="100vw"
                    priority={slide.id === 1}
                  />
                  {/* Gradient Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${slide.bgColor}`}></div>
                </div>

                {/* Content Container - Side by Side Layout for Mobile */}
                <div className="relative h-full flex items-center p-3 sm:p-4 md:p-5">
                  <div className="grid grid-cols-12 gap-3 sm:gap-4 md:gap-5 w-full items-center">
                    
                    {/* Left: Food Image */}
                    <div className="col-span-5">
                      <div className="relative">
                        <div className="aspect-square rounded-xl sm:rounded-2xl overflow-hidden border-4 border-white/30 shadow-lg">
                          <Image
                            src={slide.image}
                            alt={slide.title}
                            width={200}
                            height={200}
                            className="object-cover w-full h-full"
                          />
                        </div>
                        
                        {/* Favorite Button */}
                        <button
                          onClick={() => toggleFavorite(slide.id)}
                          className={`absolute -top-1.5 -right-1.5 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shadow-md ${isFavorite.includes(slide.id) ? 'bg-red-500 text-white' : 'bg-white text-gray-700'}`}
                          aria-label={isFavorite.includes(slide.id) ? 'Remove from favorites' : 'Add to favorites'}
                        >
                          <FiHeart className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isFavorite.includes(slide.id) ? 'fill-white' : ''}`} />
                        </button>
                        
                        {/* Fresh Badge */}
                        <div className="absolute -bottom-1.5 -left-1.5 bg-gradient-to-r from-orange-500 to-red-500 text-white px-2 py-1 rounded-full shadow-md">
                          <div className="flex items-center gap-1">
                            <MdVerified className="w-3 h-3" />
                            <span className="font-bold text-[10px] sm:text-xs font-body">Fresh</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right: Food Info */}
                    <div className="col-span-7">
                      <div className={`${slide.textColor} space-y-2 sm:space-y-3`}>
                        
                        {/* Offer Badge */}
                        {slide.offer && (
                          <div className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-sm px-2.5 py-1 rounded-full">
                            <MdLocalOffer className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            <span className="font-bold text-xs sm:text-sm font-body">{slide.offer}</span>
                          </div>
                        )}

                        {/* Title & Subtitle */}
                        <div>
                          <h2 className="text-sm sm:text-base md:text-lg font-bold font-heading mb-0.5 line-clamp-1">
                            {slide.title}
                          </h2>
                          <p className="text-xs sm:text-sm opacity-90 font-body line-clamp-1">
                            {slide.subtitle}
                          </p>
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1">
                          {slide.tags.map((tag, index) => (
                            <span
                              key={index}
                              className="px-2 py-0.5 bg-white/20 backdrop-blur-sm rounded-full text-[10px] sm:text-xs font-medium font-body"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* Rating & Delivery Info */}
                        <div className="flex flex-wrap items-center gap-2 sm:gap-3 font-body">
                          <div className="flex items-center gap-1">
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <FiStar
                                  key={i}
                                  className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${i < Math.floor(slide.rating) ? 'fill-yellow-300 text-yellow-300' : 'text-white/60'}`}
                                />
                              ))}
                            </div>
                            <span className="font-semibold text-xs sm:text-sm">
                              {slide.rating}
                            </span>
                          </div>

                          <div className="flex items-center gap-1">
                            <FiClock className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                            <span className="font-medium text-xs sm:text-sm">{slide.deliveryTime}</span>
                          </div>

                          <div className="flex items-center gap-1">
                            <FiTruck className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                            <span className="font-medium text-xs sm:text-sm">Free</span>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-xs sm:text-sm opacity-80 font-body line-clamp-2">
                          {slide.description}
                        </p>

                        {/* Price & CTA */}
                        <div className="flex items-center justify-between pt-2 border-t border-white/20">
                          <div className="flex items-baseline gap-1">
                            <span className="text-lg sm:text-xl md:text-2xl font-bold font-body">
                              {slide.price}
                            </span>
                            <span className="opacity-70 line-through text-xs sm:text-sm font-body">
                              ৳ 550
                            </span>
                          </div>

                          <button className="px-3 py-1.5 sm:px-4 sm:py-2 bg-white text-gray-900 rounded-full font-bold font-body text-xs sm:text-sm shadow-md hover:bg-gray-50 active:scale-95 transition-all duration-200">
                            Order Now
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-2 top-1/2 transform -translate-y-1/2 w-7 h-7 sm:w-8 sm:h-8 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white active:bg-white/40 transition-all z-10 shadow-sm"
            aria-label="Previous slide"
          >
            <FiChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 w-7 h-7 sm:w-8 sm:h-8 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white active:bg-white/40 transition-all z-10 shadow-sm"
            aria-label="Next slide"
          >
            <FiChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>

          {/* Slide Indicators */}
          <div className="absolute bottom-2.5 sm:bottom-3 left-1/2 transform -translate-x-1/2 flex gap-1 sm:gap-1.5 z-10">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'w-4 h-1.5 sm:w-5 sm:h-2 bg-white' 
                    : 'w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white/60'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Auto-play Control */}
          <button
            onClick={toggleAutoPlay}
            className="absolute top-2.5 sm:top-3 left-2.5 sm:left-3 bg-black/30 backdrop-blur-sm text-white px-2 py-1 rounded-full z-10 text-xs sm:text-sm"
            aria-label={isAutoPlaying ? 'Pause auto-play' : 'Start auto-play'}
          >
            <div className="flex items-center gap-1.5">
              <span className="font-body">{isAutoPlaying ? '⏸️' : '▶️'}</span>
              <span>{isAutoPlaying ? 'Pause' : 'Play'}</span>
            </div>
          </button>
        </div>
      </div>

      {/* Desktop Slider (Original Layout) */}
      <div className="hidden lg:block relative w-full h-[500px] md:h-[600px] overflow-hidden rounded-2xl shadow-2xl mx-auto max-w-7xl">
        <div 
          className="flex h-full transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((slide) => (
            <div
              key={slide.id}
              className="relative w-full h-full shrink-0"
            >
              <div className="absolute inset-0">
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1200px) 100vw, 50vw"
                />
                <div className={`absolute inset-0 bg-gradient-to-r ${slide.bgColor.replace('/90', '/80')}`}></div>
              </div>

              <div className="relative h-full container mx-auto px-16 flex items-center">
                <div className="grid grid-cols-2 gap-12 items-center w-full">
                  <div className="text-white space-y-6 animate-slideIn">
                    <div className="flex flex-wrap gap-2">
                      {slide.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium font-body"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {slide.offer && (
                      <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full">
                        <MdLocalOffer className="w-5 h-5" />
                        <span className="font-bold text-lg font-body">{slide.offer}</span>
                      </div>
                    )}

                    <h2 className="text-5xl font-bold leading-tight font-heading">
                      {slide.title}
                    </h2>
                    <p className="text-xl opacity-90 font-body">
                      {slide.subtitle}
                    </p>
                    <p className="text-lg opacity-80 max-w-lg font-body">
                      {slide.description}
                    </p>

                    <div className="flex items-center gap-6 font-body">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <FiStar
                              key={i}
                              className={`w-5 h-5 ${i < Math.floor(slide.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-white/40'}`}
                            />
                          ))}
                        </div>
                        <span className="font-semibold text-lg">
                          {slide.rating}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <FiClock className="w-5 h-5" />
                        <span className="font-medium text-lg">{slide.deliveryTime}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <FiTruck className="w-5 h-5" />
                        <span className="font-medium text-lg">Free Delivery</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-bold font-body">{slide.price}</span>
                        <span className="opacity-70 line-through text-lg font-body">৳ 550</span>
                      </div>

                      <div className="flex gap-4">
                        <button className="px-8 py-3 bg-white text-gray-900 rounded-full font-bold font-body hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg flex items-center gap-2">
                          <FiShoppingCart className="w-5 h-5" />
                          Order Now
                        </button>
                        <button
                          onClick={() => toggleFavorite(slide.id)}
                          className={`p-3 rounded-full border-2 ${isFavorite.includes(slide.id) ? 'bg-red-500 border-red-500 text-white' : 'border-white text-white hover:bg-white/20'} transition-all duration-300`}
                        >
                          <FiHeart className={`w-5 h-5 ${isFavorite.includes(slide.id) ? 'fill-white' : ''}`} />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <div className="relative">
                      <div className="w-[400px] h-[400px] rounded-full overflow-hidden border-8 border-white/20 shadow-2xl">
                        <Image
                          src={slide.image}
                          alt={slide.title}
                          width={400}
                          height={400}
                          className="object-cover w-full h-full"
                        />
                      </div>
                      <div className="absolute -top-4 -right-4 bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-full shadow-lg animate-pulse">
                        <div className="flex items-center gap-2">
                          <MdVerified className="w-5 h-5" />
                          <span className="font-bold font-body">Fresh Today</span>
                        </div>
                      </div>
                      <div className="absolute -bottom-4 -left-4 bg-white text-gray-900 px-4 py-2 rounded-full shadow-lg">
                        <div className="flex items-center gap-2">
                          <GiHotSpices className="w-5 h-5" />
                          <span className="font-bold font-body">Natural Spices</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={prevSlide}
          className="absolute left-8 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all z-10"
        >
          <FiChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-8 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all z-10"
        >
          <FiChevronRight className="w-6 h-6" />
        </button>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-3 z-10">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide ? 'w-8 bg-white' : 'bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Slider;