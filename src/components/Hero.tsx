import React from 'react';
import { ArrowRight, Search, ShieldCheck, FileText, BookmarkCheck, Sparkles, Github, Instagram, ExternalLink } from 'lucide-react';
import { BauhausButton } from './bauhaus/BauhausButton';
import { BauhausBadge } from './bauhaus/BauhausBadge';
import { BauhausCard } from './bauhaus/BauhausCard';

interface HeroProps {
  onExplore: () => void;
  onSearch: () => void;
  onExamMode: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExplore, onSearch, onExamMode }) => {
  return (
    <section className="relative py-6 sm:py-12 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          
          {/* Main Typography & Copy Column - Poster Style */}
          <div className="lg:col-span-7 bg-white border-2 sm:border-4 border-[#121212] shadow-[6px_6px_0px_0px_#121212] sm:shadow-[8px_8px_0px_0px_#121212] p-5 xs:p-6 sm:p-10 flex flex-col justify-between space-y-6 sm:space-y-8 relative overflow-hidden h-auto">
            
            {/* Top Badge & Section Number - Stacked on mobile, side-by-side on sm+ */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 items-start">
                <BauhausBadge color="red" size="md" shape="square" className="text-[10px] xs:text-xs max-w-full">
                  UNOFFICIAL • STUDENT BUILT • MTU
                </BauhausBadge>
                <span className="font-heading font-black text-xs text-[#1040C0] tracking-widest uppercase">
                  01 / ACADEMIC ARCHIVE
                </span>
              </div>

              {/* Constructivist Display Headline */}
              <h1 className="text-3xl xs:text-4xl sm:text-6xl lg:text-7xl font-heading font-black text-[#121212] uppercase tracking-tighter leading-[1.0] sm:leading-[0.95] break-words">
                FIND WHAT <br className="hidden xs:inline" />
                <span className="bg-[#D02020] text-white px-2 py-0.5 inline-block my-1 border-2 border-[#121212]">
                  YOU NEED.
                </span> <br className="hidden xs:inline" />
                STUDY <span className="text-[#1040C0]">SMARTER.</span>
              </h1>
            </div>

            {/* Supporting Copy */}
            <p className="text-sm sm:text-lg text-[#121212] font-medium leading-relaxed max-w-xl">
              An unofficial student resource hub for organized access to semester-wise notes, assignments, practicals, PYQs, and essential academic materials for Manipur Technical University.
            </p>

            {/* CTA Button Group - Stacked full-width on mobile, horizontal on sm+ */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2 w-full">
              <BauhausButton
                onClick={onExplore}
                variant="red"
                size="lg"
                shape="square"
                className="w-full sm:w-auto text-sm sm:text-base px-4 sm:px-7"
              >
                <span>EXPLORE RESOURCES</span>
                <ArrowRight className="w-5 h-5 ml-2 flex-shrink-0" />
              </BauhausButton>

              <BauhausButton
                onClick={onSearch}
                variant="blue"
                size="lg"
                shape="square"
                className="w-full sm:w-auto text-sm sm:text-base px-4 sm:px-7"
              >
                <Search className="w-5 h-5 mr-2 flex-shrink-0" />
                <span>SEARCH</span>
              </BauhausButton>

              <BauhausButton
                onClick={onExamMode}
                variant="yellow"
                size="lg"
                shape="square"
                className="w-full sm:w-auto text-sm sm:text-base px-4 sm:px-7"
              >
                <Sparkles className="w-5 h-5 mr-2 flex-shrink-0" />
                <span>EXAM MODE</span>
              </BauhausButton>
            </div>

            {/* Feature Metadata Footer Strip */}
            <div className="pt-6 border-t-2 sm:border-t-4 border-[#121212] grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 font-heading font-black text-[11px] sm:text-xs uppercase tracking-wider text-[#121212]">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-[#D02020] border border-[#121212] flex-shrink-0" />
                <ShieldCheck className="w-4 h-4 text-[#D02020] flex-shrink-0" />
                <span>GOOGLE DRIVE LINKS</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-[#1040C0] border border-[#121212] flex-shrink-0" />
                <FileText className="w-4 h-4 text-[#1040C0] flex-shrink-0" />
                <span>NOTES, PYQS & LABS</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-[#F0C020] border border-[#121212] flex-shrink-0" />
                <BookmarkCheck className="w-4 h-4 text-[#121212] flex-shrink-0" />
                <span>LOCAL BOOKMARKS</span>
              </div>
            </div>

            {/* Developer Contact Block */}
            <div className="pt-5 border-t-2 sm:border-t-4 border-[#121212] space-y-2.5">
              <div>
                <p className="text-xs font-heading font-black uppercase text-[#1040C0] tracking-wider">
                  Questions, suggestions, or issues?
                </p>
                <p className="text-sm font-heading font-black uppercase text-[#121212] tracking-tight">
                  Reach Mohamad Istab Ahamad
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href="https://github.com/sungjinwoo-monarch"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Mohamad Istab Ahamad on GitHub"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#121212] text-white font-heading font-black text-xs uppercase border-2 border-[#121212] shadow-[2px_2px_0px_0px_#1040C0] hover:bg-[#1040C0] transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                  <ExternalLink className="w-3 h-3 ml-0.5 opacity-80" />
                </a>
                <a
                  href="https://www.instagram.com/jinwoo.sys"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Mohamad Istab Ahamad on Instagram"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#121212] text-white font-heading font-black text-xs uppercase border-2 border-[#121212] shadow-[2px_2px_0px_0px_#D02020] hover:bg-[#D02020] transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  <span>Instagram</span>
                  <ExternalLink className="w-3 h-3 ml-0.5 opacity-80" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Bauhaus Blue Panel Composition */}
          <div className="lg:col-span-5 bg-[#1040C0] border-2 sm:border-4 border-[#121212] shadow-[6px_6px_0px_0px_#121212] sm:shadow-[8px_8px_0px_0px_#121212] p-5 xs:p-6 sm:p-8 text-white flex flex-col justify-between space-y-6 relative overflow-hidden h-auto">
            
            {/* Corner Decorative Yellow Circle */}
            <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-[#F0C020] border-4 border-[#121212] pointer-events-none" />

            {/* Header Info */}
            <div className="flex items-center justify-between border-b-2 sm:border-b-4 border-white/40 pb-4">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-[#D02020] border-2 border-white flex-shrink-0" />
                <span className="font-heading font-black text-xs sm:text-sm uppercase tracking-widest text-white">
                  DISCOVERY LAYER
                </span>
              </div>
              <BauhausBadge color="yellow" size="sm" shape="square">2026 ARCHIVE</BauhausBadge>
            </div>

            {/* Graphic Composition Grid */}
            <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 sm:gap-4">
              
              {/* Semester 01 Card */}
              <div className="bg-white text-[#121212] border-2 sm:border-4 border-[#121212] p-4 shadow-[3px_3px_0px_0px_#121212] sm:shadow-[4px_4px_0px_0px_#121212]">
                <span className="text-xs font-heading font-black text-[#D02020] block uppercase tracking-widest">SEM 01</span>
                <span className="text-xl sm:text-2xl font-heading font-black block mt-1">10 SUBJECTS</span>
                <span className="text-xs font-bold block mt-1 text-[#666]">Foundation Core</span>
              </div>

              {/* Semester 02 Card */}
              <div className="bg-[#F0C020] text-[#121212] border-2 sm:border-4 border-[#121212] p-4 shadow-[3px_3px_0px_0px_#121212] sm:shadow-[4px_4px_0px_0px_#121212]">
                <span className="text-xs font-heading font-black text-[#1040C0] block uppercase tracking-widest">SEM 02</span>
                <span className="text-xl sm:text-2xl font-heading font-black block mt-1">12 SUBJECTS</span>
                <span className="text-xs font-bold block mt-1 text-[#121212]">Engineering Core</span>
              </div>

              {/* Coming Soon Card */}
              <div className="bg-[#121212] text-white border-2 sm:border-4 border-[#121212] p-4 shadow-[3px_3px_0px_0px_#F0C020] sm:shadow-[4px_4px_0px_0px_#F0C020]">
                <span className="text-xs font-heading font-black text-[#F0C020] block uppercase tracking-widest">SEM 03 - 08</span>
                <span className="text-base font-heading font-black block mt-1">COMING SOON</span>
                <span className="text-xs font-bold block mt-1 text-[#AAA]">Future Batches</span>
              </div>

              {/* Curator & Developer Credit Cards */}
              <div className="flex flex-col gap-2">
                <div className="p-3 bg-[#D02020] text-white border-2 border-[#121212] shadow-[2px_2px_0px_0px_#121212]">
                  <span className="text-[9px] font-heading font-black uppercase text-[#F0C020] block">CURATOR</span>
                  <span className="text-xs font-heading font-black block leading-tight">Yumnam Adit Singh</span>
                  <span className="text-[9px] font-bold block text-white/80">2nd Year CSE</span>
                </div>

                <div className="p-3 bg-[#121212] text-white border-2 border-[#121212] shadow-[2px_2px_0px_0px_#D02020]">
                  <span className="text-[9px] font-heading font-black uppercase text-[#F0C020] block">DEVELOPER</span>
                  <span className="text-xs font-heading font-black block leading-tight">Mohamad Istab Ahamad</span>
                  <span className="text-[9px] font-bold block text-white/80">2nd Year CSE</span>
                </div>
              </div>

            </div>

            {/* Poster Footer Note */}
            <div className="pt-4 border-t-2 sm:border-t-4 border-white/40 font-heading font-black text-xs uppercase tracking-widest flex justify-between items-center text-white">
              <span>02 SEMESTERS LIVE</span>
              <span className="bg-[#F0C020] text-[#121212] px-2 py-0.5 border border-[#121212]">22 COLLECTIONS</span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
