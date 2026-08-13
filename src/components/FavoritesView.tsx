import React from 'react';
import { ALL_RESOURCES } from '../data/resources';
import { ResourceItem } from '../types';
import { SubjectCard } from './SubjectCard';
import { Star, BookmarkX, ArrowRight } from 'lucide-react';
import { BauhausBadge } from './bauhaus/BauhausBadge';
import { BauhausButton } from './bauhaus/BauhausButton';

interface FavoritesViewProps {
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  onSelectResource: (resource: ResourceItem) => void;
  onOpenDrive: (resource: ResourceItem) => void;
  onExplore: () => void;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({
  favoriteIds,
  onToggleFavorite,
  onSelectResource,
  onOpenDrive,
  onExplore,
}) => {
  const favoriteResources = ALL_RESOURCES.filter(r => favoriteIds.includes(r.id));

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header Banner - Bauhaus Yellow */}
      <div className="bg-[#F0C020] border-2 sm:border-4 border-[#121212] shadow-[8px_8px_0px_0px_#121212] p-6 sm:p-8 space-y-2 relative overflow-hidden">
        <div className="absolute top-4 right-4 w-5 h-5 bg-[#D02020] border-2 border-[#121212]" />

        <div className="flex items-center gap-2">
          <BauhausBadge color="black" size="md" shape="square">
            <Star className="w-4 h-4 mr-1 fill-[#F0C020]" />
            <span>LOCAL BROWSER BOOKMARKS</span>
          </BauhausBadge>
        </div>

        <h1 className="text-3xl sm:text-5xl font-heading font-black text-[#121212] uppercase tracking-tighter">
          MY SAVED FAVORITES
        </h1>

        <p className="text-sm sm:text-base text-[#121212] max-w-2xl font-medium">
          Resources saved locally in your browser for fast one-click access before classes or exams. No login required.
        </p>
      </div>

      {/* Content Area */}
      {favoriteResources.length > 0 ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b-2 sm:border-b-4 border-[#121212] text-xs font-heading font-black uppercase text-[#121212]">
            <span>SAVED ITEMS ({favoriteResources.length})</span>
            <span>STORED IN LOCALSTORAGE</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteResources.map((resource, index) => (
              <SubjectCard
                key={resource.id}
                resource={resource}
                index={index}
                isFavorite={true}
                onToggleFavorite={onToggleFavorite}
                onSelectResource={onSelectResource}
                onOpenDrive={onOpenDrive}
              />
            ))}
          </div>
        </div>
      ) : (
        /* Empty State */
        <div className="bg-white border-2 sm:border-4 border-[#121212] shadow-[8px_8px_0px_0px_#121212] p-12 text-center space-y-4 max-w-xl mx-auto my-12 relative">
          <div className="w-16 h-16 bg-[#D02020] text-white border-2 border-[#121212] flex items-center justify-center mx-auto shadow-[4px_4px_0px_0px_#121212]">
            <BookmarkX className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <h3 className="text-2xl font-heading font-black text-[#121212] uppercase tracking-tight">
              NOTHING SAVED YET.
            </h3>
            <p className="text-xs sm:text-sm text-[#121212] max-w-sm mx-auto font-medium">
              Save resources you use often by clicking the star icon on any subject card, and they'll appear here for instant access.
            </p>
          </div>

          <BauhausButton
            size="md"
            variant="red"
            shape="square"
            onClick={onExplore}
            className="inline-flex items-center gap-2"
          >
            <span>BROWSE ALL RESOURCES</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </BauhausButton>
        </div>
      )}
    </div>
  );
};
