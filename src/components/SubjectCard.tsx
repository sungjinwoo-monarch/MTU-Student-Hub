import React, { useState } from 'react';
import { ExternalLink, Star, Copy, Check, FileText, BookOpen, FlaskConical, Folder } from 'lucide-react';
import { ResourceItem } from '../types';
import { BauhausBadge, BauhausBadgeColor } from './bauhaus/BauhausBadge';
import { BauhausButton } from './bauhaus/BauhausButton';

interface SubjectCardProps {
  resource: ResourceItem;
  index: number;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onSelectResource: (resource: ResourceItem) => void;
  onOpenDrive: (resource: ResourceItem) => void;
}

export const SubjectCard: React.FC<SubjectCardProps> = ({
  resource,
  index,
  isFavorite,
  onToggleFavorite,
  onSelectResource,
  onOpenDrive,
}) => {
  const [copied, setCopied] = useState(false);

  const formattedIndex = String(index + 1).padStart(2, '0');

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(resource.driveUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getCategoryBadgeColor = (category: string): BauhausBadgeColor => {
    switch (category) {
      case 'Subject':
        return 'blue';
      case 'Laboratory':
        return 'black';
      case 'General Resource':
        return 'yellow';
      case 'Academic Document':
        return 'red';
      default:
        return 'blue';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Laboratory':
        return <FlaskConical className="w-3.5 h-3.5 mr-1" />;
      case 'Academic Document':
        return <FileText className="w-3.5 h-3.5 mr-1" />;
      case 'General Resource':
        return <Folder className="w-3.5 h-3.5 mr-1" />;
      default:
        return <BookOpen className="w-3.5 h-3.5 mr-1" />;
    }
  };

  // Alternating corner shapes based on index
  const cornerShapes = ['circle', 'square', 'triangle'];
  const cornerShape = cornerShapes[index % 3];

  return (
    <div 
      className="bg-white border-2 sm:border-4 border-[#121212] shadow-[6px_6px_0px_0px_#121212] p-6 flex flex-col justify-between cursor-pointer group hover:-translate-y-1.5 transition-all duration-200 relative overflow-hidden"
      onClick={() => onSelectResource(resource)}
    >
      {/* Corner Geometric Accent */}
      {cornerShape === 'circle' && (
        <div className="absolute top-3 right-3 w-4 h-4 rounded-full bg-[#D02020] border-2 border-[#121212]" />
      )}
      {cornerShape === 'square' && (
        <div className="absolute top-3 right-3 w-4 h-4 bg-[#1040C0] border-2 border-[#121212]" />
      )}
      {cornerShape === 'triangle' && (
        <div className="absolute top-3 right-3 w-4 h-4 bg-[#F0C020] border-2 border-[#121212] [clip-path:polygon(50%_0%,_0%_100%,_100%_100%)]" />
      )}

      {/* Top Header Row */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-4 pr-6">
          <div className="flex flex-wrap items-center gap-2">
            <BauhausBadge color="black" size="sm" shape="square">
              #{formattedIndex}
            </BauhausBadge>
            <BauhausBadge color={getCategoryBadgeColor(resource.category)} size="sm" shape="square">
              {getCategoryIcon(resource.category)}
              <span>{resource.category}</span>
            </BauhausBadge>
          </div>

          {/* Favorite Toggle Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(resource.id);
            }}
            className={`w-8 h-8 flex items-center justify-center border-2 border-[#121212] transition-all cursor-pointer shadow-[2px_2px_0px_0px_#121212] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none ${
              isFavorite 
                ? 'bg-[#F0C020] text-[#121212]' 
                : 'bg-white text-[#121212] hover:bg-[#F0C020]'
            }`}
            title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Star className={`w-4 h-4 ${isFavorite ? 'fill-[#121212]' : ''}`} />
          </button>
        </div>

        {/* Subject Title & Code */}
        <div className="space-y-1 mb-2">
          {resource.code && (
            <span className="text-[11px] font-heading font-black text-[#1040C0] tracking-widest uppercase block">
              {resource.code} • SEMESTER 0{resource.semester}
            </span>
          )}
          <h3 className="text-xl font-heading font-black text-[#121212] group-hover:text-[#D02020] transition-colors line-clamp-2 uppercase tracking-tight leading-snug">
            {resource.name}
          </h3>
        </div>

        {/* Short Description */}
        <p className="text-xs text-[#121212] line-clamp-2 mb-4 leading-relaxed font-medium">
          {resource.description}
        </p>

        {/* Contents Pill Indicators */}
        <div className="flex flex-wrap items-center gap-1.5 mb-4">
          {resource.containsNotes && (
            <BauhausBadge color="blue" size="sm" shape="square">Notes</BauhausBadge>
          )}
          {resource.containsAssignments && (
            <BauhausBadge color="red" size="sm" shape="square">Assignments</BauhausBadge>
          )}
          {resource.containsPracticals && (
            <BauhausBadge color="black" size="sm" shape="square">Practicals</BauhausBadge>
          )}
          {resource.containsPYQs && (
            <BauhausBadge color="yellow" size="sm" shape="square">PYQs</BauhausBadge>
          )}
        </div>
      </div>

      {/* Card Actions Footer */}
      <div className="pt-4 border-t-2 sm:border-t-4 border-[#121212] flex items-center justify-between gap-2">
        <BauhausButton
          size="sm"
          variant="outline"
          shape="square"
          onClick={handleCopy}
          title="Copy Google Drive URL"
        >
          {copied ? <Check className="w-4 h-4 text-[#D02020]" /> : <Copy className="w-4 h-4" />}
          <span className="hidden sm:inline ml-1">{copied ? 'COPIED' : 'SHARE'}</span>
        </BauhausButton>

        <BauhausButton
          size="sm"
          variant="red"
          shape="square"
          onClick={(e) => {
            e.stopPropagation();
            onOpenDrive(resource);
          }}
        >
          <span>OPEN DRIVE</span>
          <ExternalLink className="w-4 h-4 ml-1" />
        </BauhausButton>
      </div>
    </div>
  );
};
