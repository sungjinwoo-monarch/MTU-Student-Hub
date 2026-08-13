import React from 'react';
import { Code2, FolderGit2, GraduationCap } from 'lucide-react';
import { BauhausBadge } from './bauhaus/BauhausBadge';

export const CreditsSection: React.FC = () => {
  return (
    <div className="space-y-10 animate-fadeIn max-w-4xl mx-auto">
      {/* Header Banner - Bauhaus Red */}
      <div className="bg-[#D02020] text-white border-2 sm:border-4 border-[#121212] shadow-[8px_8px_0px_0px_#121212] p-6 sm:p-8 space-y-3 relative overflow-hidden">
        <div className="absolute top-4 right-4 w-6 h-6 bg-[#F0C020] border-2 border-[#121212]" />

        <div className="flex items-center gap-2">
          <BauhausBadge color="yellow" size="md" shape="square">
            05 / ACKNOWLEDGEMENTS & CREDITS
          </BauhausBadge>
        </div>

        <h1 className="text-3xl sm:text-5xl font-heading font-black text-white uppercase tracking-tighter">
          CREDITS & OWNERSHIP
        </h1>

        <p className="text-sm sm:text-base text-white/90 font-medium leading-relaxed">
          Full clarity on resource curation and web application engineering. MTU Student Hub is an independent student-driven initiative for Manipur Technical University.
        </p>
      </div>

      {/* Two Column Person Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Adit's Card - Bauhaus Blue */}
        <div className="bg-white border-2 sm:border-4 border-[#121212] shadow-[8px_8px_0px_0px_#121212] p-6 space-y-4 relative">
          <div className="flex items-center gap-3 border-b-2 sm:border-b-4 border-[#121212] pb-4">
            <div className="w-12 h-12 bg-[#1040C0] text-white border-2 border-[#121212] flex items-center justify-center font-black shadow-[3px_3px_0px_0px_#121212]">
              <FolderGit2 className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-heading font-black text-[#1040C0] uppercase block tracking-wider">
                RESOURCE COLLECTION & CURATION
              </span>
              <h2 className="text-2xl font-heading font-black text-[#121212] uppercase tracking-tight">
                Yumnam Adit Singh
              </h2>
              <span className="text-xs font-heading font-black text-[#121212] uppercase">2nd Year CSE • Manipur Technical University</span>
            </div>
          </div>

          <p className="text-xs text-[#121212] leading-relaxed font-medium">
            The underlying Google Drive resource collection was compiled, structured, and maintained by Yumnam Adit Singh for the convenience of fellow batchmates and juniors.
          </p>

          <div className="space-y-2 pt-2 border-t-2 sm:border-t-4 border-[#121212] text-xs text-[#121212]">
            <span className="font-heading font-black text-[#121212] uppercase block">Collection Contents:</span>
            <ul className="list-disc list-inside space-y-1 text-[#121212] pl-1 font-medium">
              <li>Semester-wise lecture notes & slides</li>
              <li>Previous Year Questions (PYQs)</li>
              <li>Assignments & solution sets</li>
              <li>Laboratory manuals & practical files</li>
              <li>Front cover page templates & formats</li>
            </ul>
          </div>
        </div>

        {/* Istab's Card - Bauhaus Red */}
        <div className="bg-white border-2 sm:border-4 border-[#121212] shadow-[8px_8px_0px_0px_#121212] p-6 space-y-4 relative">
          <div className="flex items-center gap-3 border-b-2 sm:border-b-4 border-[#121212] pb-4">
            <div className="w-12 h-12 bg-[#D02020] text-white border-2 border-[#121212] flex items-center justify-center font-black shadow-[3px_3px_0px_0px_#121212]">
              <Code2 className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-heading font-black text-[#D02020] uppercase block tracking-wider">
                WEBSITE DEVELOPED & MAINTAINED BY
              </span>
              <h2 className="text-2xl font-heading font-black text-[#121212] uppercase tracking-tight">
                Mohamad Istab Ahamad
              </h2>
              <span className="text-xs font-heading font-black text-[#121212] uppercase">2nd Year CSE • Manipur Technical University</span>
            </div>
          </div>

          <p className="text-xs text-[#121212] leading-relaxed font-medium">
            The website is an independent discovery interface built to replace cumbersome folder navigation with a clean, searchable, responsive academic hub.
          </p>

          <div className="space-y-2 pt-2 border-t-2 sm:border-t-4 border-[#121212] text-xs text-[#121212]">
            <span className="font-heading font-black text-[#121212] uppercase block">Website Architecture & Features:</span>
            <ul className="list-disc list-inside space-y-1 text-[#121212] pl-1 font-medium">
              <li>Bauhaus Constructivist 1919 visual design system</li>
              <li>Instant search across subjects, topics, and tags</li>
              <li>Local browser bookmarking & recent history</li>
              <li>Exam preparation mode and filtering</li>
              <li>Extensible 8-semester data model</li>
            </ul>
          </div>
        </div>

      </div>

      {/* University Distinction Note */}
      <div className="bg-[#F0C020] border-2 sm:border-4 border-[#121212] shadow-[8px_8px_0px_0px_#121212] p-6 space-y-3">
        <div className="flex items-center gap-2 text-[#121212] font-heading font-black text-xl uppercase tracking-tight">
          <GraduationCap className="w-6 h-6 text-[#1040C0]" />
          <span>AFFILIATION & ENDORSEMENT CLARIFICATION</span>
        </div>
        <p className="text-xs sm:text-sm text-[#121212] font-medium leading-relaxed">
          Neither the website developer (Mohamad Istab Ahamad) nor the resource curator (Yumnam Adit Singh) claim that MTU Student Hub is an official university website. It is an independent, non-profit student resource project created to assist students in accessing study materials easily.
        </p>
      </div>
    </div>
  );
};
