import React, { useState } from 'react';
import { ResourceItem } from '../types';
import { X, ExternalLink, Copy, Check, Star, ShieldCheck, Tag, UserCheck } from 'lucide-react';
import { BauhausBadge } from './bauhaus/BauhausBadge';
import { BauhausButton } from './bauhaus/BauhausButton';

interface ResourceDetailModalProps {
  resource: ResourceItem | null;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onOpenDrive: (resource: ResourceItem) => void;
}

export const ResourceDetailModal: React.FC<ResourceDetailModalProps> = ({
  resource,
  onClose,
  isFavorite,
  onToggleFavorite,
  onOpenDrive,
}) => {
  const [copied, setCopied] = useState(false);

  if (!resource) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(resource.driveUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#121212]/80 backdrop-blur-sm animate-fadeIn" onClick={onClose}>
      <div 
        className="w-full max-w-2xl bg-white border-2 sm:border-4 border-[#121212] shadow-[12px_12px_0px_0px_#121212] overflow-hidden relative animate-scaleUp p-0"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar - Bauhaus Yellow */}
        <div className="p-6 sm:p-7 border-b-2 sm:border-b-4 border-[#121212] flex items-start justify-between gap-4 bg-[#F0C020]">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <BauhausBadge color="black" size="sm" shape="square">
                {resource.code || `SEM 0${resource.semester}`}
              </BauhausBadge>
              <span className="text-xs font-heading font-black text-[#121212] uppercase">
                1st Year • Semester 0{resource.semester}
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-heading font-black text-[#121212] uppercase tracking-tighter">
              {resource.name}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center bg-white text-[#121212] border-2 border-[#121212] shadow-[2px_2px_0px_0px_#121212] hover:bg-[#D02020] hover:text-white transition-all cursor-pointer font-black"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-7 space-y-6 max-h-[68vh] overflow-y-auto">
          {/* Category & Status Badges */}
          <div className="flex flex-wrap items-center justify-between gap-2 p-4 bg-[#F0F0F0] border-2 border-[#121212] text-xs font-heading font-black uppercase">
            <div className="flex items-center gap-2">
              <span className="text-[#121212]">CATEGORY:</span>
              <BauhausBadge color="blue" size="sm" shape="square">
                {resource.category}
              </BauhausBadge>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#121212]">STORAGE:</span>
              <BauhausBadge color="black" size="sm" shape="square">
                <ShieldCheck className="w-4 h-4 mr-1 text-[#F0C020]" /> Google Drive
              </BauhausBadge>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h4 className="text-xs font-heading font-black uppercase tracking-widest text-[#1040C0]">
              RESOURCE DESCRIPTION
            </h4>
            <p className="text-sm text-[#121212] leading-relaxed font-medium">
              {resource.description}
            </p>
          </div>

          {/* Included Formats */}
          <div className="space-y-2">
            <h4 className="text-xs font-heading font-black uppercase tracking-widest text-[#1040C0]">
              COLLECTION HIGHLIGHTS
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-heading font-black uppercase">
              <div className={`p-3.5 border-2 border-[#121212] text-center shadow-[2px_2px_0px_0px_#121212] ${resource.containsNotes ? 'bg-[#1040C0] text-white' : 'bg-[#E0E0E0] text-[#888]'}`}>
                Notes & Slides
              </div>
              <div className={`p-3.5 border-2 border-[#121212] text-center shadow-[2px_2px_0px_0px_#121212] ${resource.containsAssignments ? 'bg-[#D02020] text-white' : 'bg-[#E0E0E0] text-[#888]'}`}>
                Assignments
              </div>
              <div className={`p-3.5 border-2 border-[#121212] text-center shadow-[2px_2px_0px_0px_#121212] ${resource.containsPracticals ? 'bg-[#121212] text-white' : 'bg-[#E0E0E0] text-[#888]'}`}>
                Practicals
              </div>
              <div className={`p-3.5 border-2 border-[#121212] text-center shadow-[2px_2px_0px_0px_#121212] ${resource.containsPYQs ? 'bg-[#F0C020] text-[#121212]' : 'bg-[#E0E0E0] text-[#888]'}`}>
                PYQs
              </div>
            </div>
          </div>

          {/* Tags */}
          {resource.tags && resource.tags.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-heading font-black uppercase tracking-widest text-[#1040C0] flex items-center gap-1">
                <Tag className="w-3.5 h-3.5 text-[#1040C0]" />
                <span>SEARCH KEYWORDS & TAGS</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {resource.tags.map(tag => (
                  <BauhausBadge key={tag} color="blue" size="sm" shape="square">
                    #{tag}
                  </BauhausBadge>
                ))}
              </div>
            </div>
          )}

          {/* Attribution Notice Box */}
          <div className="p-4 bg-[#F0F0F0] border-2 border-[#121212] space-y-2 text-xs font-heading uppercase">
            <div className="flex items-center gap-2 text-[#121212] font-black">
              <UserCheck className="w-4 h-4 text-[#D02020]" />
              <span>RESOURCE & WEBSITE ATTRIBUTION</span>
            </div>
            <p className="text-[#121212] text-xs leading-relaxed font-medium">
              Original Drive collection curated & organized by <strong className="text-[#D02020] font-black">Yumnam Adit Singh (2nd Year CSE)</strong>. Website discovery interface built & maintained by <strong className="text-[#1040C0] font-black">Mohamad Istab Ahamad (2nd Year CSE)</strong>.
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-6 border-t-2 sm:border-t-4 border-[#121212] bg-[#F0F0F0] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <BauhausButton
              size="sm"
              variant={isFavorite ? "yellow" : "outline"}
              shape="square"
              onClick={() => onToggleFavorite(resource.id)}
            >
              <Star className={`w-4 h-4 mr-1 ${isFavorite ? 'fill-[#121212]' : ''}`} />
              <span>{isFavorite ? 'SAVED' : 'SAVE FAVORITE'}</span>
            </BauhausButton>

            <BauhausButton
              size="sm"
              variant="outline"
              shape="square"
              onClick={handleCopy}
            >
              {copied ? <Check className="w-4 h-4 text-[#D02020] mr-1" /> : <Copy className="w-4 h-4 mr-1" />}
              <span>{copied ? 'COPIED' : 'COPY URL'}</span>
            </BauhausButton>
          </div>

          <BauhausButton
            size="md"
            variant="red"
            shape="square"
            onClick={() => {
              onOpenDrive(resource);
            }}
          >
            <span>OPEN GOOGLE DRIVE</span>
            <ExternalLink className="w-4 h-4 ml-1.5" />
          </BauhausButton>
        </div>
      </div>
    </div>
  );
};
