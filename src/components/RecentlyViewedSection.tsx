import React from 'react';
import { ALL_RESOURCES } from '../data/resources';
import { ResourceItem } from '../types';
import { Clock, ExternalLink, Trash2 } from 'lucide-react';
import { BauhausBadge } from './bauhaus/BauhausBadge';

interface RecentlyViewedSectionProps {
  recentlyViewedIds: string[];
  onOpenDrive: (resource: ResourceItem) => void;
  onClear: () => void;
}

export const RecentlyViewedSection: React.FC<RecentlyViewedSectionProps> = ({
  recentlyViewedIds,
  onOpenDrive,
  onClear,
}) => {
  const recentResources = recentlyViewedIds
    .map(id => ALL_RESOURCES.find(r => r.id === id))
    .filter((r): r is ResourceItem => r !== undefined);

  if (recentResources.length === 0) return null;

  return (
    <section className="py-4 border-b-2 sm:border-b-4 border-[#121212] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
        <div className="flex items-center justify-between font-heading text-xs text-[#121212] font-black uppercase">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#1040C0]" />
            <span className="font-black text-[#121212]">RECENTLY VIEWED</span>
          </div>
          <button
            onClick={onClear}
            className="text-[#121212] hover:text-[#D02020] flex items-center gap-1 transition-colors cursor-pointer font-black uppercase"
            title="Clear history"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>CLEAR HISTORY</span>
          </button>
        </div>

        {/* Horizontal Scroll Pill List */}
        <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-thin">
          {recentResources.map((item) => (
            <button
              key={item.id}
              onClick={() => onOpenDrive(item)}
              className="flex-shrink-0 bg-[#F0C020] border-2 border-[#121212] hover:bg-[#D02020] hover:text-white px-3.5 py-1.5 flex items-center gap-2.5 text-xs font-heading font-black text-[#121212] uppercase shadow-[2px_2px_0px_0px_#121212] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all group cursor-pointer"
            >
              <BauhausBadge color="black" size="sm" shape="square">
                SEM 0{item.semester}
              </BauhausBadge>
              <span className="font-black max-w-[160px] truncate">
                {item.name}
              </span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
