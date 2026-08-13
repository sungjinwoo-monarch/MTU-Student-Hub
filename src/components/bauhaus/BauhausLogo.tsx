import React from 'react';

interface BauhausLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const BauhausLogo: React.FC<BauhausLogoProps> = ({ className = '', size = 'md' }) => {
  const shapeSizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
  };

  const containerGaps = {
    sm: 'gap-1.5',
    md: 'gap-2',
    lg: 'gap-3',
  };

  const s = shapeSizes[size];

  return (
    <div className={`flex items-center ${containerGaps[size]} ${className}`}>
      {/* Circle (Red) */}
      <div className={`${s} bg-[#D02020] rounded-full border-2 border-[#121212] shadow-[2px_2px_0px_0px_#121212] flex-shrink-0`} />
      {/* Square (Blue) */}
      <div className={`${s} bg-[#1040C0] rounded-none border-2 border-[#121212] shadow-[2px_2px_0px_0px_#121212] flex-shrink-0`} />
      {/* Triangle (Yellow) */}
      <div 
        className={`${s} bg-[#F0C020] border-2 border-[#121212] shadow-[2px_2px_0px_0px_#121212] flex-shrink-0 [clip-path:polygon(50%_0%,_0%_100%,_100%_100%)]`} 
      />
    </div>
  );
};
