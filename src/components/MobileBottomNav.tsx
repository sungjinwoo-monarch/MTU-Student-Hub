import React from 'react';
import { Home, BookOpen, Sparkles, Search, Star } from 'lucide-react';
import { ActiveTab } from '../types';

interface MobileBottomNavProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  favoritesCount: number;
  onOpenSearch: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  setActiveTab,
  favoritesCount,
  onOpenSearch,
}) => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t-2 sm:border-t-4 border-[#121212] px-2 py-1.5 pb-[calc(0.5rem+env(safe-area-inset-bottom))] flex items-center justify-around font-heading text-xs font-black uppercase shadow-[0px_-4px_0px_0px_#121212]">
      <button
        onClick={() => {
          setActiveTab('home');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        className={`flex flex-col items-center justify-center gap-0.5 px-2 py-1 border border-[#121212] transition-all cursor-pointer flex-1 max-w-[68px] ${
          activeTab === 'home' ? 'bg-[#D02020] text-white shadow-[2px_2px_0px_0px_#121212]' : 'text-[#121212] bg-white'
        }`}
      >
        <Home className="w-4 h-4 sm:w-5 sm:h-5" />
        <span className="text-[9px] sm:text-[10px]">HOME</span>
      </button>

      <button
        onClick={() => {
          setActiveTab('resources');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        className={`flex flex-col items-center justify-center gap-0.5 px-2 py-1 border border-[#121212] transition-all cursor-pointer flex-1 max-w-[68px] ${
          activeTab === 'resources' || activeTab === 'semester' ? 'bg-[#1040C0] text-white shadow-[2px_2px_0px_0px_#121212]' : 'text-[#121212] bg-white'
        }`}
      >
        <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
        <span className="text-[9px] sm:text-[10px]">SEMESTERS</span>
      </button>

      <button
        onClick={() => {
          setActiveTab('exam_mode');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        className={`flex flex-col items-center justify-center gap-0.5 px-2 py-1 border border-[#121212] transition-all cursor-pointer flex-1 max-w-[68px] ${
          activeTab === 'exam_mode' ? 'bg-[#D02020] text-white shadow-[2px_2px_0px_0px_#121212]' : 'text-[#121212] bg-[#F0C020]'
        }`}
      >
        <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
        <span className="text-[9px] sm:text-[10px]">EXAM</span>
      </button>

      <button
        onClick={onOpenSearch}
        className="flex flex-col items-center justify-center gap-0.5 px-2 py-1 border border-[#121212] bg-white text-[#121212] transition-all cursor-pointer hover:bg-[#F0C020] flex-1 max-w-[68px]"
      >
        <Search className="w-4 h-4 sm:w-5 sm:h-5" />
        <span className="text-[9px] sm:text-[10px]">SEARCH</span>
      </button>

      <button
        onClick={() => {
          setActiveTab('favorites');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        className={`flex flex-col items-center justify-center gap-0.5 px-2 py-1 border border-[#121212] transition-all relative cursor-pointer flex-1 max-w-[68px] ${
          activeTab === 'favorites' ? 'bg-[#1040C0] text-white shadow-[2px_2px_0px_0px_#121212]' : 'text-[#121212] bg-white'
        }`}
      >
        <Star className={`w-4 h-4 sm:w-5 sm:h-5 ${activeTab === 'favorites' ? 'fill-white' : ''}`} />
        <span className="text-[9px] sm:text-[10px]">SAVED</span>
        {favoritesCount > 0 && activeTab !== 'favorites' && (
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#D02020] rounded-full border border-[#121212]"></span>
        )}
      </button>
    </div>
  );
};
