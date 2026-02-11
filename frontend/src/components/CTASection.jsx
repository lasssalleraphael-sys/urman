import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { ctaData } from '../data/mockData';

const CTASection = () => {
  return (
    <section className="py-[60px] px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="max-w-[1200px] mx-auto relative overflow-hidden rounded-3xl"
        style={{
          background: 'linear-gradient(135deg, #F97316 0%, #FB923C 30%, #FBBF24 70%, #F59E0B 100%)',
        }}
      >
        {/* Decorative overlay image */}
        <div className="absolute inset-0 opacity-20">
          <img
            src={ctaData.image}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-10 py-16 md:py-20 px-8 md:px-16 text-center">
          <h2
            className="text-[36px] md:text-[48px] leading-[1.1] text-white mb-5 max-w-[600px] mx-auto"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            {ctaData.heading}
          </h2>
          <p className="text-[15px] md:text-[16px] leading-[1.6] text-white/80 max-w-[550px] mx-auto mb-8 font-inter">
            {ctaData.subheading}
          </p>
          <motion.a
            href="#get-started"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white text-[#1A1A1A] text-[15px] font-semibold font-inter shadow-lg hover:shadow-xl transition-shadow duration-300"
          >
            {ctaData.cta}
            <ChevronRight size={16} strokeWidth={2.5} />
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
};

export default CTASection;
