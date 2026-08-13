import React from 'react';
import { ActiveTab } from '../types';
import { ArrowUp } from 'lucide-react';
import { BauhausLogo } from './bauhaus/BauhausLogo';
import { BauhausBadge } from './bauhaus/BauhausBadge';
import { BauhausButton } from './bauhaus/BauhausButton';

interface FooterProps {
  setActiveTab: (tab: ActiveTab) => void;
  onSelectSemester: (semNum: number) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab, onSelectSemester }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNav = (tab: ActiveTab) => {
    setActiveTab(tab);
    scrollToTop();
  };

  return (
    <footer className="bg-[#121212] text-white border-t-4 border-[#121212] pt-12 pb-8 text-xs font-heading uppercase">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Brand Info Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <BauhausLogo size="md" />
              <span className="font-heading font-black text-2xl text-white tracking-tight">
                MTU <span className="text-[#D02020]">/</span> HUB
              </span>
            </div>

            <p className="text-white/80 leading-relaxed max-w-sm font-medium">
              An unofficial student-built academic resource hub providing organized, searchable access to Manipur Technical University notes, assignments, practicals, and PYQs.
            </p>

            {/* Attribution Callout */}
            <div className="pt-2 text-xs space-y-1 text-white/90 border-l-4 border-[#D02020] pl-3 font-black">
              <div><strong className="text-[#F0C020]">RESOURCE COLLECTION:</strong> Yumnam Adit Singh (2nd Year CSE)</div>
              <div><strong className="text-[#1040C0]">WEBSITE ENGINEERING:</strong> Mohamad Istab Ahamad (2nd Year CSE)</div>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3 space-y-3 font-black">
            <span className="text-xs uppercase tracking-widest text-[#F0C020] font-black block border-b-2 border-white/20 pb-1">
              QUICK NAVIGATION
            </span>
            <ul className="space-y-2.5">
              <li>
                <button onClick={() => handleNav('home')} className="hover:text-[#F0C020] transition-colors cursor-pointer text-white/90">
                  • HOMEPAGE
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('resources')} className="hover:text-[#F0C020] transition-colors cursor-pointer text-white/90">
                  • ALL SEMESTERS
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('exam_mode')} className="hover:text-[#F0C020] transition-colors text-[#D02020] font-black cursor-pointer">
                  • EXAM PREP MODE
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('favorites')} className="hover:text-[#F0C020] transition-colors cursor-pointer text-white/90">
                  • SAVED FAVORITES
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('credits')} className="hover:text-[#F0C020] transition-colors cursor-pointer text-white/90">
                  • CREDITS & ATTRIBUTION
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('disclaimer')} className="hover:text-[#F0C020] transition-colors cursor-pointer text-white/90">
                  • DISCLAIMER NOTICE
                </button>
              </li>
            </ul>
          </div>

          {/* Semesters Direct Links Column */}
          <div className="md:col-span-4 space-y-3 font-black">
            <span className="text-xs uppercase tracking-widest text-[#F0C020] font-black block border-b-2 border-white/20 pb-1">
              AVAILABLE SEMESTERS
            </span>
            <ul className="space-y-2.5">
              <li>
                <button 
                  onClick={() => {
                    setActiveTab('resources');
                    onSelectSemester(1);
                    scrollToTop();
                  }} 
                  className="hover:text-[#F0C020] transition-colors flex items-center justify-between w-full cursor-pointer text-white"
                >
                  <span>• SEMESTER 01 (1ST YEAR)</span>
                  <BauhausBadge color="red" size="sm" shape="square">10 SUBJECTS</BauhausBadge>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => {
                    setActiveTab('resources');
                    onSelectSemester(2);
                    scrollToTop();
                  }} 
                  className="hover:text-[#F0C020] transition-colors flex items-center justify-between w-full cursor-pointer text-white"
                >
                  <span>• SEMESTER 02 (1ST YEAR)</span>
                  <BauhausBadge color="yellow" size="sm" shape="square">12 SUBJECTS</BauhausBadge>
                </button>
              </li>
              <li className="text-white/40 pt-1">
                • SEMESTERS 03 TO 08 (COMING SOON)
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar Disclaimer */}
        <div className="pt-8 border-t-2 border-white/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-xs text-white/70 font-black">
          <div>
            <p>NOT AFFILIATED WITH OR OFFICIALLY ENDORSED BY MANIPUR TECHNICAL UNIVERSITY (MTU) OR ITS FACULTY.</p>
            <p>© {new Date().getFullYear()} MTU STUDENT HUB. BUILT BY STUDENTS, FOR STUDENTS.</p>
          </div>

          <BauhausButton
            size="sm"
            variant="yellow"
            shape="square"
            onClick={scrollToTop}
            title="Back to top"
          >
            <span>TOP</span>
            <ArrowUp className="w-4 h-4 ml-1" />
          </BauhausButton>
        </div>
      </div>
    </footer>
  );
};
