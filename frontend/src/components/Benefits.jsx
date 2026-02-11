import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Code, Layout, Send, Rocket } from 'lucide-react';
import { benefitsData } from '../data/mockData';

const iconMap = {
  Zap: Zap,
  Code: Code,
  Layout: Layout,
  Send: Send,
  Rocket: Rocket,
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

const Benefits = () => {
  return (
    <section className="py-[80px] px-6">
      <div className="max-w-[1200px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-[13px] font-medium text-[#888] uppercase tracking-wider mb-3 font-inter">
            {benefitsData.badge}
          </span>
          <h2
            className="text-[40px] md:text-[48px] leading-[1.1] text-[#1A1A1A] mb-4"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            {benefitsData.heading}
          </h2>
          <p className="text-[16px] text-[#888] max-w-[550px] mx-auto font-inter">
            {benefitsData.subheading}
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {benefitsData.items.map((item, index) => {
            const IconComponent = iconMap[item.icon];
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`group p-7 rounded-2xl border border-[#EBEBEB] bg-white/60 backdrop-blur-sm hover:bg-white hover:shadow-lg hover:shadow-black/[0.03] transition-all duration-300 ${
                  index >= 3 ? 'lg:col-span-1' : ''
                } ${index === 3 ? 'md:col-span-1' : ''}`}
              >
                <div className="w-10 h-10 rounded-xl bg-[#F5F5F5] flex items-center justify-center mb-5 group-hover:bg-[#FFF3E8] transition-colors duration-300">
                  <IconComponent size={20} strokeWidth={1.5} className="text-[#555] group-hover:text-[#F97316] transition-colors duration-300" />
                </div>
                <h3 className="text-[17px] font-semibold text-[#1A1A1A] mb-2.5 font-inter">
                  {item.title}
                </h3>
                <p className="text-[14px] leading-[1.6] text-[#888] font-inter">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Benefits;
