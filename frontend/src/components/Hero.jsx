import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Star } from 'lucide-react';
import { heroData } from '../data/mockData';

const Hero = () => {
  return (
    <section className="relative pt-[140px] pb-[60px] px-6">
      <div className="max-w-[1200px] mx-auto flex flex-col items-center text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-[#E8E8E8] bg-white/60 backdrop-blur-sm mb-6"
        >
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
            <span className="text-[14px] font-medium text-[#F97316] font-inter">New</span>
          </span>
          <span className="w-px h-4 bg-[#E0E0E0]" />
          <span className="text-[14px] text-[#666] font-inter">{heroData.badge.text}</span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-[52px] md:text-[64px] lg:text-[72px] leading-[1.05] font-normal text-[#1A1A1A] mb-6 max-w-[750px] font-serif"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          {heroData.heading}
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="text-[16px] md:text-[17px] leading-[1.6] text-[#888] max-w-[600px] mb-8 font-inter"
        >
          {heroData.subheading}
        </motion.p>

        {/* CTA Button */}
        <motion.a
          href="#get-started"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#F97316] text-white text-[15px] font-medium font-inter shadow-lg shadow-orange-200/50 hover:shadow-orange-300/60 transition-shadow duration-300"
        >
          {heroData.cta}
          <ChevronRight size={16} strokeWidth={2.5} />
        </motion.a>

        {/* Reviews */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="mt-10 inline-flex items-center gap-4 px-5 py-2.5 rounded-full border border-[#E8E8E8] bg-white/70 backdrop-blur-sm"
        >
          {/* Avatars */}
          <div className="flex -space-x-2">
            {heroData.reviews.avatars.map((avatar, i) => (
              <img
                key={i}
                src={avatar}
                alt="User"
                className="w-8 h-8 rounded-full border-2 border-white object-cover"
              />
            ))}
          </div>
          <span className="text-[14px] text-[#666] font-inter">{heroData.reviews.count}</span>
          <span className="w-px h-4 bg-[#E0E0E0]" />
          <span className="text-[14px] text-[#666] font-inter">{heroData.reviews.rating}</span>
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={14} fill="#F97316" color="#F97316" />
            ))}
          </div>
        </motion.div>

        {/* Dashboard Image */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-16 w-full max-w-[1100px] rounded-2xl overflow-hidden shadow-2xl shadow-black/5 border border-[#E8E8E8]"
        >
          <img
            src={heroData.dashboardImage}
            alt="Urman Dashboard"
            className="w-full h-auto"
            loading="eager"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
