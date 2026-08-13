import React, { useState } from 'react';
import { ALL_RESOURCES } from '../data/resources';
import { ResourceItem } from '../types';
import { Sparkles, ExternalLink, BookOpen, FileCheck, Layers, FlaskConical } from 'lucide-react';
import { BauhausBadge } from './bauhaus/BauhausBadge';
import { BauhausButton } from './bauhaus/BauhausButton';

interface ExamModeProps {
  onOpenDrive: (resource: ResourceItem) => void;
  onSelectResource: (resource: ResourceItem) => void;
}

type ExamFilterType = 'sem1' | 'sem2' | 'pyq' | 'labs' | 'all';

export const ExamMode: React.FC<ExamModeProps> = ({ onOpenDrive, onSelectResource }) => {
  const [filter, setFilter] = useState<ExamFilterType>('sem1');

  const getFilteredResources = () => {
    switch (filter) {
      case 'sem1':
        return ALL_RESOURCES.filter(r => r.semester === 1);
      case 'sem2':
        return ALL_RESOURCES.filter(r => r.semester === 2);
      case 'pyq':
        return ALL_RESOURCES.filter(r => r.containsPYQs);
      case 'labs':
        return ALL_RESOURCES.filter(r => r.category === 'Laboratory');
      case 'all':
      default:
        return ALL_RESOURCES;
    }
  };

  const resources = getFilteredResources();

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Exam Mode Header Poster */}
      <div className="bg-[#D02020] text-white border-2 sm:border-4 border-[#121212] shadow-[8px_8px_0px_0px_#121212] p-6 sm:p-8 space-y-4 relative overflow-hidden">
        {/* Corner Geometric Decoration */}
        <div className="absolute top-4 right-4 w-6 h-6 bg-[#F0C020] border-2 border-[#121212]" />

        <div className="flex items-center gap-2">
          <BauhausBadge color="yellow" size="md" shape="square">
            <Sparkles className="w-4 h-4 mr-1" />
            <span>EXAM PREPARATION MODE</span>
          </BauhausBadge>
        </div>

        <h1 className="text-3xl sm:text-5xl font-heading font-black text-white uppercase tracking-tighter">
          WHAT ARE YOU PREPARING FOR?
        </h1>

        <p className="text-sm sm:text-base text-white/90 max-w-2xl font-medium leading-relaxed">
          Quick-access revision mode designed for last-minute exam prep. Select your focus area below to isolate notes, practical manuals, and Google Drive collections instantly.
        </p>

        {/* Exam Mode Filter Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <BauhausButton
            size="sm"
            variant={filter === 'sem1' ? 'yellow' : 'black'}
            shape="square"
            onClick={() => setFilter('sem1')}
          >
            <BookOpen className="w-4 h-4 mr-1" />
            <span>SEMESTER 01</span>
          </BauhausButton>

          <BauhausButton
            size="sm"
            variant={filter === 'sem2' ? 'yellow' : 'black'}
            shape="square"
            onClick={() => setFilter('sem2')}
          >
            <BookOpen className="w-4 h-4 mr-1" />
            <span>SEMESTER 02</span>
          </BauhausButton>

          <BauhausButton
            size="sm"
            variant={filter === 'pyq' ? 'yellow' : 'black'}
            shape="square"
            onClick={() => setFilter('pyq')}
          >
            <FileCheck className="w-4 h-4 mr-1" />
            <span>PREVIOUS YEAR QUESTIONS (PYQs)</span>
          </BauhausButton>

          <BauhausButton
            size="sm"
            variant={filter === 'labs' ? 'yellow' : 'black'}
            shape="square"
            onClick={() => setFilter('labs')}
          >
            <FlaskConical className="w-4 h-4 mr-1" />
            <span>PRACTICALS & LAB MANUALS</span>
          </BauhausButton>

          <BauhausButton
            size="sm"
            variant={filter === 'all' ? 'yellow' : 'black'}
            shape="square"
            onClick={() => setFilter('all')}
          >
            <Layers className="w-4 h-4 mr-1" />
            <span>ALL EXAM MATERIALS</span>
          </BauhausButton>
        </div>
      </div>

      {/* Results Listing Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between pb-2 border-b-2 sm:border-b-4 border-[#121212] font-heading font-black text-xs uppercase text-[#121212]">
          <span>SHOWING {resources.length} EXAM REVISION COLLECTIONS</span>
          <span>CURATED GOOGLE DRIVE FOLDERS</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => onSelectResource(item)}
              className="bg-white border-2 sm:border-4 border-[#121212] shadow-[6px_6px_0px_0px_#121212] p-6 flex flex-col justify-between cursor-pointer group hover:-translate-y-1.5 transition-all duration-200 relative"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-heading font-black text-xs text-[#1040C0] uppercase">
                    SEM 0{item.semester} • {item.code || 'CORE'}
                  </span>
                  <BauhausBadge color="black" size="sm" shape="square">
                    {item.category}
                  </BauhausBadge>
                </div>

                <h3 className="text-xl font-heading font-black text-[#121212] group-hover:text-[#D02020] transition-colors line-clamp-2 uppercase tracking-tight">
                  {item.name}
                </h3>

                <p className="text-xs text-[#121212] line-clamp-2 font-medium">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t-2 sm:border-t-4 border-[#121212] flex items-center justify-between">
                <span className="text-xs font-heading font-black text-[#121212] uppercase">
                  {item.containsPYQs ? 'INCLUDES PYQS' : 'STUDY NOTES'}
                </span>

                <BauhausButton
                  size="sm"
                  variant="red"
                  shape="square"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenDrive(item);
                  }}
                >
                  <span>OPEN DRIVE</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-1" />
                </BauhausButton>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
