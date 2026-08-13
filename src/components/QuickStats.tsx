import React from 'react';
import { getAppStats } from '../data/resources';
import { BookOpen, FolderCheck, Sparkles, Layers } from 'lucide-react';

export const QuickStats: React.FC = () => {
  const stats = getAppStats();

  return (
    <section className="py-8 my-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Yellow Color Block Banner with Grid */}
        <div className="bg-[#F0C020] border-2 sm:border-4 border-[#121212] shadow-[8px_8px_0px_0px_#121212] p-6 sm:p-8">
          
          <div className="mb-6 pb-4 border-b-2 sm:border-b-4 border-[#121212] flex items-center justify-between">
            <span className="font-heading font-black text-xs uppercase tracking-widest text-[#121212]">
              02 / SYSTEM TELEMETRY
            </span>
            <span className="bg-[#121212] text-white text-[10px] font-heading font-black px-2 py-0.5 uppercase tracking-widest">
              LIVE ARCHIVE
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Stat 1 - Red Accent */}
            <div className="bg-white border-2 sm:border-4 border-[#121212] p-5 shadow-[4px_4px_0px_0px_#121212] space-y-2 relative overflow-hidden">
              <div className="w-10 h-10 rounded-full bg-[#D02020] text-white border-2 border-[#121212] flex items-center justify-center font-black">
                <BookOpen className="w-5 h-5" />
              </div>
              <div className="text-4xl sm:text-5xl font-heading font-black text-[#121212]">
                {String(stats.availableSemestersCount).padStart(2, '0')}
              </div>
              <div className="text-xs font-heading font-black uppercase tracking-wider text-[#D02020]">
                SEMESTERS AVAILABLE
              </div>
              <p className="text-xs text-[#121212] font-bold">
                1st Year (Sem 01 & 02)
              </p>
            </div>

            {/* Stat 2 - Blue Accent */}
            <div className="bg-white border-2 sm:border-4 border-[#121212] p-5 shadow-[4px_4px_0px_0px_#121212] space-y-2 relative overflow-hidden">
              <div className="w-10 h-10 bg-[#1040C0] text-white border-2 border-[#121212] flex items-center justify-center font-black">
                <FolderCheck className="w-5 h-5" />
              </div>
              <div className="text-4xl sm:text-5xl font-heading font-black text-[#121212]">
                {stats.totalCollectionsCount}+
              </div>
              <div className="text-xs font-heading font-black uppercase tracking-wider text-[#1040C0]">
                RESOURCE COLLECTIONS
              </div>
              <p className="text-xs text-[#121212] font-bold">
                Drive folders & syllabus docs
              </p>
            </div>

            {/* Stat 3 - Black Accent */}
            <div className="bg-white border-2 sm:border-4 border-[#121212] p-5 shadow-[4px_4px_0px_0px_#121212] space-y-2 relative overflow-hidden">
              <div className="w-10 h-10 bg-[#121212] text-white border-2 border-[#121212] flex items-center justify-center font-black [clip-path:polygon(50%_0%,_0%_100%,_100%_100%)]">
                <Layers className="w-4 h-4 translate-y-1" />
              </div>
              <div className="text-4xl sm:text-5xl font-heading font-black text-[#121212]">
                {String(stats.plannedSemestersCount).padStart(2, '0')}
              </div>
              <div className="text-xs font-heading font-black uppercase tracking-wider text-[#121212]">
                SEMESTERS PLANNED
              </div>
              <p className="text-xs text-[#121212] font-bold">
                Full 4-Year B.Tech expansion
              </p>
            </div>

            {/* Stat 4 - Red Accent */}
            <div className="bg-[#D02020] text-white border-2 sm:border-4 border-[#121212] p-5 shadow-[4px_4px_0px_0px_#121212] space-y-2 relative overflow-hidden">
              <div className="w-10 h-10 bg-white text-[#121212] border-2 border-[#121212] rounded-full flex items-center justify-center font-black">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="text-4xl sm:text-5xl font-heading font-black text-white">
                01
              </div>
              <div className="text-xs font-heading font-black uppercase tracking-wider text-[#F0C020]">
                STUDENT RESOURCE HUB
              </div>
              <p className="text-xs text-white/90 font-bold">
                Unified discovery interface
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
