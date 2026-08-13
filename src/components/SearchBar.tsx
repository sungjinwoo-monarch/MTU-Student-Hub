import React, { useRef, useEffect } from 'react';
import { Search, X, SlidersHorizontal } from 'lucide-react';
import { CategoryType } from '../types';
import { BauhausInput } from './bauhaus/BauhausInput';
import { BauhausButton } from './bauhaus/BauhausButton';
import { BauhausBadge } from './bauhaus/BauhausBadge';

interface SearchBarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedYear: number | 'all';
  setSelectedYear: (year: number | 'all') => void;
  selectedSemester: number | 'all';
  setSelectedSemester: (sem: number | 'all') => void;
  selectedCategory: CategoryType | 'all';
  setSelectedCategory: (cat: CategoryType | 'all') => void;
  totalResults: number;
  onClearFilters: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  searchQuery,
  setSearchQuery,
  selectedYear,
  setSelectedYear,
  selectedSemester,
  setSelectedSemester,
  selectedCategory,
  setSelectedCategory,
  totalResults,
  onClearFilters,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  // Global Keyboard Shortcut: '/' or 'Ctrl+K' / 'Cmd+K' to focus search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.key === '/' || (e.key === 'k' && (e.metaKey || e.ctrlKey))) && document.activeElement !== inputRef.current) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const hasActiveFilters = searchQuery !== '' || selectedYear !== 'all' || selectedSemester !== 'all' || selectedCategory !== 'all';

  return (
    <div className="bg-white border-2 sm:border-4 border-[#121212] shadow-[8px_8px_0px_0px_#121212] p-4 sm:p-6 space-y-4">
      {/* Input Field */}
      <div className="relative flex items-center">
        <Search className="w-5 h-5 text-[#121212] absolute left-4 pointer-events-none z-10" />
        <BauhausInput
          ref={inputRef}
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="SEARCH SUBJECTS, TOPICS, PYQS, LABS (E.G. 'CHEMISTRY', 'MECHANICS')..."
          className="pl-12 pr-12 text-sm font-heading font-black uppercase"
          shape="square"
        />
        {searchQuery ? (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-4 p-1 text-[#121212] hover:text-[#D02020] transition-colors z-10 cursor-pointer"
            title="Clear search input"
          >
            <X className="w-5 h-5" />
          </button>
        ) : (
          <BauhausBadge color="black" size="sm" shape="square" className="absolute right-4 z-10 font-black">
            /
          </BauhausBadge>
        )}
      </div>

      {/* Filter Options Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t-2 sm:border-t-4 border-[#121212] text-xs font-heading font-black uppercase">
        
        {/* Dropdown Filters Group */}
        <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
          <div className="flex items-center gap-1.5 text-[#1040C0] mr-1 w-full sm:w-auto">
            <SlidersHorizontal className="w-4 h-4 flex-shrink-0" />
            <span>FILTERS:</span>
          </div>

          {/* Year Filter */}
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value === 'all' ? 'all' : Number(e.target.value))}
            className="bg-white text-[#121212] font-heading font-black uppercase border-2 border-[#121212] px-2 sm:px-3 py-1.5 shadow-[2px_2px_0px_0px_#121212] focus:outline-none focus:border-[#D02020] cursor-pointer text-xs flex-1 sm:flex-initial max-w-full"
          >
            <option value="all">ALL YEARS</option>
            <option value="1">1ST YEAR</option>
            <option value="2">2ND YEAR (SOON)</option>
            <option value="3">3RD YEAR (SOON)</option>
            <option value="4">4TH YEAR (SOON)</option>
          </select>

          {/* Semester Filter */}
          <select
            value={selectedSemester}
            onChange={(e) => setSelectedSemester(e.target.value === 'all' ? 'all' : Number(e.target.value))}
            className="bg-white text-[#121212] font-heading font-black uppercase border-2 border-[#121212] px-2 sm:px-3 py-1.5 shadow-[2px_2px_0px_0px_#121212] focus:outline-none focus:border-[#D02020] cursor-pointer text-xs flex-1 sm:flex-initial max-w-full"
          >
            <option value="all">ALL SEMESTERS</option>
            <option value="1">SEMESTER 01</option>
            <option value="2">SEMESTER 02</option>
          </select>

          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value as any)}
            className="bg-white text-[#121212] font-heading font-black uppercase border-2 border-[#121212] px-2 sm:px-3 py-1.5 shadow-[2px_2px_0px_0px_#121212] focus:outline-none focus:border-[#D02020] cursor-pointer text-xs flex-1 sm:flex-initial max-w-full"
          >
            <option value="all">ALL CATEGORIES</option>
            <option value="Subject">SUBJECTS</option>
            <option value="Laboratory">LABORATORIES</option>
            <option value="General Resource">GENERAL RESOURCES</option>
            <option value="Academic Document">ACADEMIC DOCUMENTS</option>
          </select>
        </div>

        {/* Results Counter & Clear Button */}
        <div className="flex items-center justify-between sm:justify-end gap-3 w-full lg:w-auto pt-1 lg:pt-0">
          <span className="text-[#121212] font-black">
            {totalResults} {totalResults === 1 ? 'RESOURCE' : 'RESOURCES'} FOUND
          </span>

          {hasActiveFilters && (
            <BauhausButton
              size="sm"
              variant="red"
              shape="square"
              onClick={onClearFilters}
            >
              <X className="w-3.5 h-3.5 mr-1" />
              <span>RESET</span>
            </BauhausButton>
          )}
        </div>

      </div>
    </div>
  );
};
