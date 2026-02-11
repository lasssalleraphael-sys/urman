import React from 'react';
import { motion } from 'framer-motion';
import { Check, ChevronRight } from 'lucide-react';
import { pricingData } from '../data/mockData';

const Pricing = () => {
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
          <span className="inline-block text-[13px] font-medium text-[#F97316] uppercase tracking-wider mb-3 font-inter">
            {pricingData.badge}
          </span>
          <h2
            className="text-[40px] md:text-[48px] leading-[1.1] text-[#1A1A1A] mb-4"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            {pricingData.heading}
          </h2>
          <p className="text-[16px] text-[#888] max-w-[600px] mx-auto font-inter">
            {pricingData.subheading}
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[1050px] mx-auto">
          {pricingData.plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`rounded-2xl border p-7 flex flex-col ${
                plan.highlighted
                  ? 'border-[#F97316]/30 bg-gradient-to-b from-[#FFF8F3] to-white shadow-lg shadow-orange-100/40 relative'
                  : 'border-[#EBEBEB] bg-white/60'
              }`}
            >
              {/* Plan name badge */}
              <div className="mb-5">
                <span
                  className={`inline-block text-[12px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full font-inter ${
                    plan.highlighted
                      ? 'bg-[#FFF0E0] text-[#F97316]'
                      : 'bg-[#F5F5F5] text-[#888]'
                  }`}
                >
                  {plan.name}
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-1 mb-2">
                <span
                  className="text-[48px] font-normal text-[#1A1A1A]"
                  style={{ fontFamily: "'Instrument Serif', serif" }}
                >
                  {plan.price}
                </span>
                <span className="text-[15px] text-[#999] font-inter">{plan.period}</span>
              </div>

              {/* Description */}
              <p className="text-[14px] text-[#888] mb-6 font-inter">
                {plan.description}
              </p>

              {/* CTA */}
              <a
                href="#"
                className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-[14px] font-medium font-inter transition-all duration-300 ${ 
                  plan.highlighted
                    ? 'bg-[#F97316] text-white hover:bg-[#EA6C0E] shadow-md shadow-orange-200/40'
                    : 'border border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white'
                }`}
              >
                {plan.cta}
                <ChevronRight size={14} strokeWidth={2.5} />
              </a>

              {/* Save badge for highlighted plan */}
              {plan.saveBadge && (
                <div className="flex items-center justify-center mt-3 mb-3">
                  <span className="text-[12px] font-medium text-[#F97316] bg-[#FFF0E0] px-3 py-1 rounded-full font-inter">
                    {plan.saveBadge}
                  </span>
                </div>
              )}

              {!plan.saveBadge && <div className="mb-6" />}

              {/* Features */}
              <div className="border-t border-[#F0F0F0] pt-5">
                <p className="text-[13px] font-semibold text-[#1A1A1A] mb-4 font-inter">
                  What's Included:
                </p>
                <ul className="flex flex-col gap-3">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-2.5">
                      <div className="w-4 h-4 rounded-full bg-[#F0F0F0] flex items-center justify-center flex-shrink-0">
                        <Check size={10} strokeWidth={3} className="text-[#888]" />
                      </div>
                      <span className="text-[13px] text-[#666] font-inter">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
