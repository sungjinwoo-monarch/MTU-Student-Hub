import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { ActiveTab } from '../types';

interface BreadcrumbsProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  selectedSemesterNum?: number | null;
  subjectName?: string | null;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  activeTab,
  setActiveTab,
  selectedSemesterNum,
  subjectName,
}) => {
  if (activeTab === 'home') return null;

  return (
    <nav className="flex items-center gap-2 font-heading text-xs font-black uppercase text-[#121212] mb-6 overflow-x-auto whitespace-nowrap py-1">
      <button
        onClick={() => setActiveTab('home')}
        className="flex items-center gap-1.5 px-3 py-1.5 bg-white border-2 border-[#121212] text-[#121212] hover:bg-[#F0C020] shadow-[2px_2px_0px_0px_#121212] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all cursor-pointer"
      >
        <Home className="w-3.5 h-3.5" />
        <span>HOME</span>
      </button>

      <ChevronRight className="w-4 h-4 text-[#1040C0] flex-shrink-0" />

      {activeTab === 'resources' && (
        <span className="px-3.5 py-1.5 bg-[#1040C0] text-white border-2 border-[#121212] font-black shadow-[2px_2px_0px_0px_#121212]">
          {selectedSemesterNum ? `1ST YEAR / SEMESTER 0${selectedSemesterNum}` : 'ALL SEMESTERS'}
        </span>
      )}

      {activeTab === 'exam_mode' && (
        <span className="px-3.5 py-1.5 bg-[#D02020] text-white border-2 border-[#121212] font-black shadow-[2px_2px_0px_0px_#121212]">EXAM PREPARATION MODE</span>
      )}

      {activeTab === 'favorites' && (
        <span className="px-3.5 py-1.5 bg-[#F0C020] text-[#121212] border-2 border-[#121212] font-black shadow-[2px_2px_0px_0px_#121212]">MY SAVED FAVORITES</span>
      )}

      {activeTab === 'credits' && (
        <span className="px-3.5 py-1.5 bg-[#1040C0] text-white border-2 border-[#121212] font-black shadow-[2px_2px_0px_0px_#121212]">CREDITS & ATTRIBUTION</span>
      )}

      {activeTab === 'disclaimer' && (
        <span className="px-3.5 py-1.5 bg-[#1040C0] text-white border-2 border-[#121212] font-black shadow-[2px_2px_0px_0px_#121212]">DISCLAIMER NOTICE</span>
      )}

      {subjectName && (
        <>
          <ChevronRight className="w-4 h-4 text-[#1040C0] flex-shrink-0" />
          <span className="px-3.5 py-1.5 bg-[#121212] text-white border-2 border-[#121212] font-black shadow-[2px_2px_0px_0px_#D02020] truncate max-w-[200px]">
            {subjectName}
          </span>
        </>
      )}
    </nav>
  );
};
