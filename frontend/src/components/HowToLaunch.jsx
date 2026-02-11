import React from 'react';
import { motion } from 'framer-motion';
import { howToLaunchData } from '../data/mockData';

const HowToLaunch = () => {
  return (
    <section className="py-[80px] px-6">
      <div className="max-w-[1200px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[13px] font-medium text-[#888] uppercase tracking-wider mb-3 font-inter">
            {howToLaunchData.badge}
          </span>
          <h2
            className="text-[40px] md:text-[48px] leading-[1.1] text-[#1A1A1A] mb-4"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            {howToLaunchData.heading}
          </h2>
          <p className="text-[16px] text-[#888] max-w-[550px] mx-auto font-inter">
            {howToLaunchData.subheading}
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 relative">
          {/* Connector lines */}
          <div className="hidden md:block absolute top-[28px] left-[20%] right-[20%] h-px border-t border-dashed border-[#D5D5D5]" />
          
          {howToLaunchData.steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center relative"
            >
              {/* Step number circle */}
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full border border-[#E8E8E8] bg-white text-[14px] font-semibold text-[#1A1A1A] font-inter mb-5 relative z-10">
                {step.number}
              </div>
              <h3 className="text-[20px] font-semibold text-[#1A1A1A] mb-3 font-inter">
                {step.title}
              </h3>
              <p className="text-[14px] leading-[1.6] text-[#888] font-inter max-w-[280px] mx-auto">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowToLaunch;
