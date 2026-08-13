import React from 'react';
import { ShieldAlert, FileWarning, Lock, CheckCircle } from 'lucide-react';
import { BauhausBadge } from './bauhaus/BauhausBadge';

export const DisclaimerSection: React.FC = () => {
  return (
    <div className="space-y-8 animate-fadeIn max-w-4xl mx-auto">
      {/* Header Banner - Bauhaus Yellow */}
      <div className="bg-[#F0C020] border-2 sm:border-4 border-[#121212] shadow-[8px_8px_0px_0px_#121212] p-6 sm:p-8 space-y-3 relative overflow-hidden">
        <div className="absolute top-4 right-4 w-6 h-6 bg-[#D02020] border-2 border-[#121212]" />

        <div className="flex items-center gap-2">
          <BauhausBadge color="black" size="md" shape="square">
            <ShieldAlert className="w-4 h-4 mr-1" />
            <span>06 / LEGAL & ACADEMIC NOTICE</span>
          </BauhausBadge>
        </div>

        <h1 className="text-3xl sm:text-5xl font-heading font-black text-[#121212] uppercase tracking-tighter">
          DISCLAIMER & DATA POLICY
        </h1>

        <p className="text-sm sm:text-base text-[#121212] font-medium leading-relaxed">
          Please read this academic disclaimer regarding resource accuracy, university affiliation, and user privacy.
        </p>
      </div>

      {/* Main Disclaimer Block */}
      <div className="bg-white border-2 sm:border-4 border-[#121212] shadow-[8px_8px_0px_0px_#121212] p-6 sm:p-8 space-y-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-[#D02020] text-white border-2 border-[#121212] flex items-center justify-center font-black shadow-[3px_3px_0px_0px_#121212] flex-shrink-0">
            <FileWarning className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-heading font-black text-[#121212] uppercase tracking-tight">
              RESOURCE ACCURACY & RESPONSIBILITY
            </h2>
            <p className="text-xs sm:text-sm text-[#121212] leading-relaxed font-medium">
              The Google Drive collection was created and organized by <strong className="text-[#D02020] font-black uppercase">Yumnam Adit Singh</strong> for convenience. It contains notes, PYQs, assignments, slides, lab manuals, practical files and other study materials shared during the course, including materials shared by faculty as well as notes contributed by fellow batchmates.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t-2 sm:border-t-4 border-[#121212] text-xs">
          <div className="p-4 bg-[#F0F0F0] border-2 border-[#121212] shadow-[3px_3px_0px_0px_#121212] space-y-1">
            <span className="font-heading font-black text-[#1040C0] uppercase block">UNOFFICIAL REPOSITORY</span>
            <p className="text-[#121212] text-xs leading-relaxed font-medium">
              This is NOT an official repository of Manipur Technical University or its faculty. The website is an independent discovery layer.
            </p>
          </div>

          <div className="p-4 bg-[#F0F0F0] border-2 border-[#121212] shadow-[3px_3px_0px_0px_#121212] space-y-1">
            <span className="font-heading font-black text-[#D02020] uppercase block">VERIFICATION RECOMMENDED</span>
            <p className="text-[#121212] text-xs leading-relaxed font-medium">
              Materials may contain errors, omissions, or outdated information. Students should verify critical syllabus details with official sources.
            </p>
          </div>
        </div>
      </div>

      {/* Privacy & Data Philosophy Section */}
      <div className="bg-white border-2 sm:border-4 border-[#121212] shadow-[8px_8px_0px_0px_#121212] p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#1040C0] text-white border-2 border-[#121212] flex items-center justify-center font-black shadow-[3px_3px_0px_0px_#121212]">
            <Lock className="w-5 h-5" />
          </div>
          <h2 className="text-2xl font-heading font-black text-[#121212] uppercase tracking-tight">
            PRIVACY & DATA PHILOSOPHY
          </h2>
        </div>

        <p className="text-xs sm:text-sm text-[#121212] leading-relaxed font-medium">
          MTU Student Hub respects student privacy and operates on a zero-tracking philosophy:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs">
          <div className="p-4 bg-[#F0F0F0] border-2 border-[#121212] shadow-[3px_3px_0px_0px_#121212] space-y-1">
            <CheckCircle className="w-5 h-5 text-[#D02020] mb-1" />
            <span className="font-heading font-black text-[#121212] uppercase block">NO REGISTRATION</span>
            <span className="text-[#121212] text-xs font-medium">No account creation, passwords, or personal details collected.</span>
          </div>

          <div className="p-4 bg-[#F0F0F0] border-2 border-[#121212] shadow-[3px_3px_0px_0px_#121212] space-y-1">
            <CheckCircle className="w-5 h-5 text-[#D02020] mb-1" />
            <span className="font-heading font-black text-[#121212] uppercase block">LOCAL STORAGE ONLY</span>
            <span className="text-[#121212] text-xs font-medium">Favorites and recently viewed items stay 100% in your browser.</span>
          </div>

          <div className="p-4 bg-[#F0F0F0] border-2 border-[#121212] shadow-[3px_3px_0px_0px_#121212] space-y-1">
            <CheckCircle className="w-5 h-5 text-[#D02020] mb-1" />
            <span className="font-heading font-black text-[#121212] uppercase block">SAFE DIRECT LINKS</span>
            <span className="text-[#121212] text-xs font-medium">External links open securely in new browser tabs.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
