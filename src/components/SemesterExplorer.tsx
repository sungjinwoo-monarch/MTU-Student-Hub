import React from 'react';
import { YEARS_DATA } from '../data/resources';
import { SemesterInfo } from '../types';
import { ArrowRight, Lock, CheckCircle2, Clock, BookOpen } from 'lucide-react';
import { BauhausBadge } from './bauhaus/BauhausBadge';
import { BauhausButton } from './bauhaus/BauhausButton';

interface SemesterExplorerProps {
  onSelectSemester: (semesterNum: number) => void;
  selectedSemesterNum?: number | null;
}

export const SemesterExplorer: React.FC<SemesterExplorerProps> = ({
  onSelectSemester,
  selectedSemesterNum,
}) => {
  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 pb-6 border-b-2 sm:border-b-4 border-[#121212] gap-4">
          <div>
            <BauhausBadge color="blue" size="sm" shape="square" className="mb-2">
              02 / ACADEMIC STRUCTURE
            </BauhausBadge>
            <h2 className="text-3xl sm:text-5xl font-heading font-black text-[#121212] uppercase tracking-tighter">
              EXPLORE YOUR SEMESTER
            </h2>
          </div>
          <div className="text-xs font-heading font-black text-[#121212] uppercase tracking-widest bg-[#F0C020] px-3 py-1.5 border-2 border-[#121212] shadow-[2px_2px_0px_0px_#121212]">
            SEMESTERS 01 - 02 LIVE • 03 - 08 PLANNED
          </div>
        </div>

        {/* Years Grid */}
        <div className="space-y-12">
          {YEARS_DATA.map((year) => (
            <div key={year.yearNumber} className="space-y-6">
              
              {/* Year Label Header */}
              <div className="flex items-center gap-3">
                <BauhausBadge color="red" size="md" shape="square">
                  YEAR 0{year.yearNumber}
                </BauhausBadge>
                <h3 className="text-2xl font-heading font-black text-[#121212] uppercase tracking-tight">
                  {year.title}
                </h3>
                <div className="h-1 bg-[#121212] flex-1"></div>
              </div>

              {/* Semesters Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                {year.semesters.map((sem: SemesterInfo) => {
                  const isAvailable = sem.status === 'available';
                  const isSelected = selectedSemesterNum === sem.semesterNumber;

                  return (
                    <div
                      key={sem.semesterNumber}
                      onClick={() => isAvailable && onSelectSemester(sem.semesterNumber)}
                      className={`
                        p-6 sm:p-8 border-2 sm:border-4 border-[#121212] transition-all duration-200 relative overflow-hidden flex flex-col justify-between
                        ${isAvailable ? 'bg-white shadow-[8px_8px_0px_0px_#121212] cursor-pointer hover:-translate-y-1.5' : 'bg-[#E0E0E0] shadow-[4px_4px_0px_0px_#121212] opacity-85 cursor-not-allowed'}
                        ${isSelected ? 'bg-[#F0C020]' : ''}
                      `}
                    >
                      {/* Top Corner Geometric Accent */}
                      <div className="absolute top-4 right-4 w-4 h-4 bg-[#D02020] border-2 border-[#121212]" />

                      <div>
                        <div className="flex items-start justify-between gap-4 mb-4 pr-6">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-heading font-black text-4xl text-[#1040C0]">
                                0{sem.semesterNumber}
                              </span>
                              <span className="text-xs font-heading font-black text-[#121212] uppercase tracking-wider">
                                • {sem.subtitle}
                              </span>
                            </div>
                            <h4 className="text-2xl font-heading font-black text-[#121212] uppercase tracking-tight">
                              {sem.title}
                            </h4>
                          </div>

                          {/* Status Badge */}
                          {isAvailable ? (
                            <BauhausBadge color="red" size="sm" shape="square">
                              <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                              <span>AVAILABLE</span>
                            </BauhausBadge>
                          ) : (
                            <BauhausBadge color="yellow" size="sm" shape="square">
                              <Clock className="w-3.5 h-3.5 mr-1" />
                              <span>SOON</span>
                            </BauhausBadge>
                          )}
                        </div>

                        <p className="text-sm text-[#121212] mb-6 leading-relaxed font-medium">
                          {sem.description}
                        </p>
                      </div>

                      {/* Card Footer */}
                      <div className="pt-4 border-t-2 sm:border-t-4 border-[#121212] flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs font-heading font-black text-[#121212] uppercase">
                          <BookOpen className="w-4 h-4 text-[#1040C0]" />
                          <span>
                            {isAvailable ? `${sem.subjectCount} COLLECTIONS AVAILABLE` : 'CURATION IN PROGRESS'}
                          </span>
                        </div>

                        {isAvailable ? (
                          <BauhausButton 
                            size="sm"
                            variant="red"
                            shape="square"
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectSemester(sem.semesterNumber);
                            }}
                          >
                            <span>OPEN SEMESTER</span>
                            <ArrowRight className="w-4 h-4 ml-1" />
                          </BauhausButton>
                        ) : (
                          <span className="text-xs font-heading font-black text-[#121212] flex items-center gap-1 uppercase bg-[#E0E0E0] px-2 py-1 border border-[#121212]">
                            <Lock className="w-3.5 h-3.5" />
                            <span>LOCKED</span>
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
