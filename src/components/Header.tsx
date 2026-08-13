import React, { useState } from 'react';
import { 
  BookOpen, 
  Search, 
  Star, 
  Sparkles, 
  Info, 
  ShieldAlert, 
  Menu, 
  X,
} from 'lucide-react';
import { ActiveTab } from '../types';
import { BauhausLogo } from './bauhaus/BauhausLogo';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  favoritesCount: number;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  onOpenSearch: () => void;
  selectedSemesterNum?: number | null;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  favoritesCount,
  onOpenSearch,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (tab: ActiveTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 transition-colors bg-[#F0F0F0]">
      {/* Top Banner Disclaimer Strip - Bauhaus Yellow */}
      <div className="bg-[#F0C020] border-b-2 sm:border-b-4 border-[#121212] text-[10px] xs:text-[11px] sm:text-xs font-heading font-black py-2 px-3 text-[#121212] flex flex-wrap md:flex-nowrap items-center justify-center gap-x-2 gap-y-1 text-center leading-tight">
        <div className="flex items-center gap-1.5">
          <span className="inline-block w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#D02020] border-2 border-[#121212] flex-shrink-0"></span>
          <span className="uppercase tracking-widest font-black">UNOFFICIAL STUDENT RESOURCE HUB</span>
        </div>
        <span className="hidden md:inline font-black text-[#1040C0]">•</span>
        <span className="uppercase tracking-wider font-bold">NOT AFFILIATED WITH MANIPUR TECHNICAL UNIVERSITY</span>
        <span className="hidden md:inline font-black text-[#1040C0]">•</span>
        <span className="uppercase tracking-wider font-extrabold text-[#D02020]">CURATED BY YUMNAM ADIT SINGH</span>
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2 sm:py-3">
        <div className="bg-white border-2 sm:border-4 border-[#121212] shadow-[4px_4px_0px_0px_#121212] sm:shadow-[6px_6px_0px_0px_#121212] px-3 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
          
          {/* Brand Logo with Bauhaus Geometric Symbol */}
          <button 
            onClick={() => handleNav('home')}
            className="flex items-center gap-2 sm:gap-3.5 text-left group cursor-pointer focus:outline-none min-w-0"
          >
            <BauhausLogo size="md" className="flex-shrink-0 scale-90 sm:scale-100" />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-heading font-black text-lg sm:text-2xl tracking-tighter uppercase text-[#121212] group-hover:text-[#D02020] transition-colors truncate">
                  MTU <span className="text-[#D02020]">/</span> HUB
                </span>
              </div>
              <p className="text-[9px] sm:text-[11px] font-heading font-black uppercase tracking-widest text-[#1040C0] truncate">
                Constructivist Archive
              </p>
            </div>
          </button>

          {/* Desktop Nav Links - Bauhaus Style */}
          <nav className="hidden md:flex items-center gap-1.5 lg:gap-2 text-xs lg:text-sm font-heading font-black uppercase">
            <button
              onClick={() => handleNav('home')}
              className={`px-3.5 py-2 transition-all cursor-pointer border-2 border-[#121212] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ${
                activeTab === 'home' 
                  ? 'bg-[#D02020] text-white shadow-[3px_3px_0px_0px_#121212]' 
                  : 'bg-white text-[#121212] hover:bg-[#F0C020] shadow-[2px_2px_0px_0px_#121212]'
              }`}
            >
              Home
            </button>

            <button
              onClick={() => handleNav('resources')}
              className={`px-3.5 py-2 transition-all flex items-center gap-1.5 cursor-pointer border-2 border-[#121212] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ${
                activeTab === 'resources' || activeTab === 'semester'
                  ? 'bg-[#1040C0] text-white shadow-[3px_3px_0px_0px_#121212]' 
                  : 'bg-white text-[#121212] hover:bg-[#F0C020] shadow-[2px_2px_0px_0px_#121212]'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Semesters</span>
            </button>

            <button
              onClick={() => handleNav('exam_mode')}
              className={`px-3.5 py-2 transition-all flex items-center gap-1.5 cursor-pointer border-2 border-[#121212] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ${
                activeTab === 'exam_mode'
                  ? 'bg-[#D02020] text-white shadow-[3px_3px_0px_0px_#121212]' 
                  : 'bg-[#F0C020] text-[#121212] hover:bg-[#D02020] hover:text-white shadow-[2px_2px_0px_0px_#121212]'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Exam Mode</span>
            </button>

            <button
              onClick={() => handleNav('favorites')}
              className={`px-3.5 py-2 transition-all flex items-center gap-1.5 cursor-pointer border-2 border-[#121212] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ${
                activeTab === 'favorites'
                  ? 'bg-[#1040C0] text-white shadow-[3px_3px_0px_0px_#121212]' 
                  : 'bg-white text-[#121212] hover:bg-[#F0C020] shadow-[2px_2px_0px_0px_#121212]'
              }`}
            >
              <Star className="w-4 h-4 text-[#F0C020] fill-[#F0C020]" />
              <span>Favorites</span>
              {favoritesCount > 0 && (
                <span className="px-1.5 py-0.5 bg-[#D02020] text-white text-[10px] font-black border border-[#121212]">
                  {favoritesCount}
                </span>
              )}
            </button>

            <button
              onClick={() => handleNav('credits')}
              className={`px-3.5 py-2 transition-all flex items-center gap-1.5 cursor-pointer border-2 border-[#121212] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ${
                activeTab === 'credits'
                  ? 'bg-[#1040C0] text-white shadow-[3px_3px_0px_0px_#121212]' 
                  : 'bg-white text-[#121212] hover:bg-[#F0C020] shadow-[2px_2px_0px_0px_#121212]'
              }`}
            >
              <Info className="w-4 h-4" />
              <span>Credits</span>
            </button>

            <button
              onClick={() => handleNav('disclaimer')}
              className={`px-3.5 py-2 transition-all flex items-center gap-1.5 cursor-pointer border-2 border-[#121212] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ${
                activeTab === 'disclaimer'
                  ? 'bg-[#1040C0] text-white shadow-[3px_3px_0px_0px_#121212]' 
                  : 'bg-white text-[#121212] hover:bg-[#F0C020] shadow-[2px_2px_0px_0px_#121212]'
              }`}
            >
              <ShieldAlert className="w-4 h-4" />
              <span>Disclaimer</span>
            </button>
          </nav>

          {/* Action Controls */}
          <div className="flex items-center gap-2.5">
            {/* Quick Search Button */}
            <button
              onClick={onOpenSearch}
              className="flex items-center gap-2 px-4 py-2 bg-[#F0C020] hover:bg-[#D02020] hover:text-white text-xs font-heading font-black uppercase text-[#121212] border-2 border-[#121212] shadow-[3px_3px_0px_0px_#121212] transition-all cursor-pointer active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
              title="Search resources"
            >
              <Search className="w-4 h-4" />
              <span className="hidden sm:inline">SEARCH</span>
            </button>

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#121212] bg-[#F0C020] border-2 border-[#121212] shadow-[3px_3px_0px_0px_#121212]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mx-4 mb-4 p-4 bg-white border-4 border-[#121212] shadow-[8px_8px_0px_0px_#121212] space-y-2 animate-fadeIn font-heading font-black uppercase">
          <button
            onClick={() => handleNav('home')}
            className={`w-full text-left px-4 py-3 border-2 border-[#121212] text-sm ${
              activeTab === 'home' ? 'bg-[#D02020] text-white shadow-[3px_3px_0px_0px_#121212]' : 'bg-white text-[#121212]'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => handleNav('resources')}
            className={`w-full text-left px-4 py-3 border-2 border-[#121212] text-sm ${
              activeTab === 'resources' || activeTab === 'semester' ? 'bg-[#1040C0] text-white shadow-[3px_3px_0px_0px_#121212]' : 'bg-white text-[#121212]'
            }`}
          >
            Semesters & Resources
          </button>
          <button
            onClick={() => handleNav('exam_mode')}
            className={`w-full text-left px-4 py-3 border-2 border-[#121212] text-sm flex items-center gap-2 ${
              activeTab === 'exam_mode' ? 'bg-[#D02020] text-white shadow-[3px_3px_0px_0px_#121212]' : 'bg-[#F0C020] text-[#121212]'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Exam Preparation Mode</span>
          </button>
          <button
            onClick={() => handleNav('favorites')}
            className={`w-full text-left px-4 py-3 border-2 border-[#121212] text-sm flex items-center justify-between ${
              activeTab === 'favorites' ? 'bg-[#1040C0] text-white shadow-[3px_3px_0px_0px_#121212]' : 'bg-white text-[#121212]'
            }`}
          >
            <span className="flex items-center gap-2">
              <Star className="w-4 h-4 text-[#F0C020] fill-[#F0C020]" />
              <span>Saved Favorites</span>
            </span>
            {favoritesCount > 0 && (
              <span className="px-2 py-0.5 bg-[#D02020] text-white text-xs border border-[#121212]">
                {favoritesCount}
              </span>
            )}
          </button>
          <button
            onClick={() => handleNav('credits')}
            className={`w-full text-left px-4 py-3 border-2 border-[#121212] text-sm ${
              activeTab === 'credits' ? 'bg-[#1040C0] text-white shadow-[3px_3px_0px_0px_#121212]' : 'bg-white text-[#121212]'
            }`}
          >
            Credits & Attribution
          </button>
          <button
            onClick={() => handleNav('disclaimer')}
            className={`w-full text-left px-4 py-3 border-2 border-[#121212] text-sm ${
              activeTab === 'disclaimer' ? 'bg-[#1040C0] text-white shadow-[3px_3px_0px_0px_#121212]' : 'bg-white text-[#121212]'
            }`}
          >
            Disclaimer Notice
          </button>
        </div>
      )}
    </header>
  );
};
