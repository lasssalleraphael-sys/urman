import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Sparkles } from 'lucide-react';
import { featuresData } from '../data/mockData';

const Features = () => {
  return (
    <section className="py-[80px] px-6">
      <div className="max-w-[1200px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={16} className="text-[#888]" />
            <span className="text-[13px] font-medium text-[#888] uppercase tracking-wider font-inter">
              {featuresData.badge}
            </span>
          </div>
          <h2
            className="text-[40px] md:text-[48px] leading-[1.1] text-[#1A1A1A] mb-4"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            {featuresData.heading}
          </h2>
          <p className="text-[16px] text-[#888] max-w-[600px] font-inter">
            {featuresData.subheading}
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="flex flex-col gap-8">
          {featuresData.items.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`rounded-3xl overflow-hidden border border-[#E0E0E0] ${
                index === 0
                  ? 'bg-gradient-to-br from-[#EEF2FF] via-[#F0F4FF] to-[#F8F9FF]'
                  : 'bg-gradient-to-br from-[#F3EEFF] via-[#F5F0FF] to-[#FAF8FF]'
              }`}
            >
              <div
                className={`flex flex-col ${
                  feature.imagePosition === 'left'
                    ? 'lg:flex-row'
                    : 'lg:flex-row-reverse'
                } items-stretch min-h-[420px]`}
              >
                {/* Image Side */}
                <div className="lg:w-[45%] p-6 flex items-center justify-center">
                  <div className="rounded-2xl overflow-hidden w-full max-w-[450px] shadow-lg shadow-black/[0.04]">
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-auto object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>

                {/* Content Side */}
                <div className="lg:w-[55%] p-8 lg:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles size={14} className="text-[#888]" />
                    <span className="text-[12px] font-medium text-[#888] uppercase tracking-wider font-inter">
                      {feature.badge}
                    </span>
                  </div>
                  <h3
                    className="text-[28px] md:text-[34px] leading-[1.15] text-[#1A1A1A] mb-4"
                    style={{ fontFamily: "'Instrument Serif', serif" }}
                  >
                    {feature.title}
                  </h3>
                  <p className="text-[15px] leading-[1.7] text-[#777] mb-6 font-inter max-w-[480px]">
                    {feature.description}
                  </p>
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#1A1A1A] hover:text-[#F97316] transition-colors duration-200 font-inter group/link"
                  >
                    {feature.cta}
                    <ChevronRight
                      size={14}
                      strokeWidth={2.5}
                      className="group-hover/link:translate-x-1 transition-transform duration-200"
                    />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
