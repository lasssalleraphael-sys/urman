import React from 'react';
import { ChevronRight } from 'lucide-react';
import { footerData } from '../data/mockData';

const Footer = () => {
  return (
    <footer className="pt-[60px] pb-8 px-6 border-t border-[#EBEBEB]">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" fill="#1A1A1A"/>
              </svg>
              <span className="font-semibold text-[16px] text-[#1A1A1A] font-inter">
                {footerData.brand}
              </span>
            </div>
            <p className="text-[13px] leading-[1.6] text-[#888] font-inter max-w-[250px]">
              {footerData.tagline}
            </p>
          </div>

          {/* Link Columns */}
          {footerData.columns.map((col, index) => (
            <div key={index}>
              <h4 className="text-[14px] font-semibold text-[#1A1A1A] mb-4 font-inter">
                {col.title}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href="#"
                      className="text-[13px] text-[#888] hover:text-[#1A1A1A] transition-colors duration-200 font-inter"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter Column */}
          <div>
            <h4 className="text-[14px] font-semibold text-[#1A1A1A] mb-3 font-inter">
              {footerData.newsletter.title}
            </h4>
            <p className="text-[13px] leading-[1.5] text-[#888] mb-4 font-inter">
              {footerData.newsletter.description}
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder={footerData.newsletter.placeholder}
                className="flex-1 px-4 py-2.5 rounded-full border border-[#E0E0E0] bg-white text-[13px] text-[#333] font-inter placeholder:text-[#BBB] focus:outline-none focus:border-[#F97316] transition-colors duration-200"
              />
              <button className="px-5 py-2.5 rounded-full bg-[#F97316] text-white text-[13px] font-medium font-inter hover:bg-[#EA6C0E] transition-colors duration-300 whitespace-nowrap">
                {footerData.newsletter.cta}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-6 border-t border-[#EBEBEB] gap-4">
          <p className="text-[12px] text-[#AAA] font-inter">
            {footerData.copyright}
          </p>
          <p className="text-[12px] text-[#AAA] font-inter">
            {footerData.poweredBy}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
