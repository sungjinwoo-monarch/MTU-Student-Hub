import React from 'react';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { BauhausButton } from './bauhaus/BauhausButton';

interface NotFoundPageProps {
  onBackHome: () => void;
  onBrowseResources: () => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({
  onBackHome,
  onBrowseResources,
}) => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6 space-y-6">
      <div className="bg-white border-2 sm:border-4 border-[#121212] shadow-[8px_8px_0px_0px_#121212] p-8 sm:p-12 space-y-4 max-w-lg">
        <span className="text-7xl sm:text-8xl font-black text-[#D02020] tracking-tighter block font-heading">
          404
        </span>
        <h1 className="text-2xl sm:text-3xl font-black font-heading uppercase text-[#121212]">
          THIS PAGE DOESN'T EXIST.
        </h1>
        <p className="text-[#121212] text-sm font-medium">
          But your semester resources probably do!
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          <BauhausButton
            onClick={onBackHome}
            variant="outline"
            size="md"
            shape="square"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            <span>BACK HOME</span>
          </BauhausButton>

          <BauhausButton
            onClick={onBrowseResources}
            variant="red"
            size="md"
            shape="square"
          >
            <BookOpen className="w-4 h-4 mr-1" />
            <span>BROWSE RESOURCES</span>
          </BauhausButton>
        </div>
      </div>
    </div>
  );
};
