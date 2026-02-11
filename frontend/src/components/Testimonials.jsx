import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { testimonialsData } from '../data/mockData';

const Testimonials = () => {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 5);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 5);
    }
  };

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (el) {
      el.addEventListener('scroll', checkScroll);
      return () => el.removeEventListener('scroll', checkScroll);
    }
  }, []);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 380;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  // Duplicate items for infinite scroll feel
  const allItems = [...testimonialsData.items, ...testimonialsData.items, ...testimonialsData.items];

  return (
    <section className="py-[80px] px-6">
      <div className="max-w-[1200px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-[13px] font-medium text-[#888] uppercase tracking-wider mb-3 font-inter">
            {testimonialsData.badge}
          </span>
          <h2
            className="text-[40px] md:text-[48px] leading-[1.1] text-[#1A1A1A] mb-4"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            {testimonialsData.heading}
          </h2>
          <p className="text-[16px] text-[#888] max-w-[600px] mx-auto font-inter">
            {testimonialsData.subheading}
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="relative">
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {allItems.map((item, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-[350px] snap-start"
              >
                <div className="p-6 rounded-2xl border border-[#EBEBEB] bg-white/70 backdrop-blur-sm h-full">
                  {/* Author */}
                  <div className="flex items-center gap-3 mb-4">
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className="w-10 h-10 rounded-full"
                    />
                    <div>
                      <div className="text-[14px] font-semibold text-[#1A1A1A] font-inter">
                        {item.name}
                      </div>
                      <div className="text-[12px] text-[#999] font-inter">
                        {item.role}
                      </div>
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={13} fill="#F97316" color="#F97316" />
                      ))}
                    </div>
                    <span className="text-[13px] text-[#666] font-inter">{item.rating}</span>
                  </div>

                  {/* Quote */}
                  <p className="text-[14px] leading-[1.65] text-[#555] font-inter">
                    {item.quote}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <div className="flex justify-center gap-3 mt-6">
            <button
              onClick={() => scroll('left')}
              className={`w-10 h-10 rounded-full border border-[#E0E0E0] flex items-center justify-center transition-all duration-200 ${
                canScrollLeft
                  ? 'bg-white hover:bg-[#F5F5F5] text-[#333]'
                  : 'bg-[#F8F8F8] text-[#CCC] cursor-default'
              }`}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => scroll('right')}
              className={`w-10 h-10 rounded-full border border-[#E0E0E0] flex items-center justify-center transition-all duration-200 ${
                canScrollRight
                  ? 'bg-white hover:bg-[#F5F5F5] text-[#333]'
                  : 'bg-[#F8F8F8] text-[#CCC] cursor-default'
              }`}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
