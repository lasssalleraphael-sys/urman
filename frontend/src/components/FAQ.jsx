import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Plus, Minus } from 'lucide-react';
import { faqData } from '../data/mockData';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="py-[80px] px-6">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="lg:w-[35%] lg:sticky lg:top-[120px] lg:self-start"
          >
            <span className="inline-block text-[13px] font-medium text-[#F97316] uppercase tracking-wider mb-3 font-inter">
              {faqData.badge}
            </span>
            <h2
              className="text-[36px] md:text-[44px] leading-[1.1] text-[#1A1A1A] mb-4"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              {faqData.heading}
            </h2>
            <p className="text-[15px] text-[#888] leading-[1.6] mb-6 font-inter">
              {faqData.subheading}
            </p>
            <a
              href="#get-started"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1A1A1A] text-white text-[14px] font-medium font-inter hover:bg-[#333] transition-colors duration-300"
            >
              {faqData.cta}
              <ChevronRight size={14} strokeWidth={2.5} />
            </a>
          </motion.div>

          {/* Right Side - Accordion */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:w-[65%]"
          >
            <div className="flex flex-col">
              {faqData.items.map((item, index) => (
                <div
                  key={index}
                  className="border-b border-[#EBEBEB] last:border-b-0"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full flex items-center justify-between py-5 text-left group"
                  >
                    <span className="text-[15px] font-medium text-[#1A1A1A] pr-4 font-inter group-hover:text-[#F97316] transition-colors duration-200">
                      {item.question}
                    </span>
                    <div className="flex-shrink-0">
                      {openIndex === index ? (
                        <Minus size={18} className="text-[#999]" />
                      ) : (
                        <Plus size={18} className="text-[#999]" />
                      )}
                    </div>
                  </button>
                  <AnimatePresence initial={false}>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <p className="text-[14px] leading-[1.65] text-[#777] pb-5 pr-8 font-inter">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
