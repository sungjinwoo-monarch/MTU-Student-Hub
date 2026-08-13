import React from 'react';

export type BauhausCardBg = 'white' | 'offwhite' | 'red' | 'blue' | 'yellow' | 'black';
export type BauhausCardDecoration = 'circle' | 'square' | 'triangle' | 'none';

interface BauhausCardProps extends React.HTMLAttributes<HTMLDivElement> {
  bg?: BauhausCardBg;
  decoration?: BauhausCardDecoration;
  shape?: 'square' | 'pill';
  hoverLift?: boolean;
  borderSize?: 'normal' | 'thick';
  shadowSize?: 'sm' | 'md' | 'lg' | 'none';
  children: React.ReactNode;
}

export const BauhausCard: React.FC<BauhausCardProps> = ({
  bg = 'white',
  decoration = 'none',
  shape = 'square',
  hoverLift = false,
  borderSize = 'thick',
  shadowSize = 'lg',
  children,
  className = '',
  ...props
}) => {
  const bgStyles = {
    white: 'bg-white text-[#121212]',
    offwhite: 'bg-[#F0F0F0] text-[#121212]',
    red: 'bg-[#D02020] text-white',
    blue: 'bg-[#1040C0] text-white',
    yellow: 'bg-[#F0C020] text-[#121212]',
    black: 'bg-[#121212] text-white',
  };

  const shadowStyles = {
    none: 'shadow-none',
    sm: 'shadow-[3px_3px_0px_0px_#121212]',
    md: 'shadow-[5px_5px_0px_0px_#121212]',
    lg: 'shadow-[8px_8px_0px_0px_#121212]',
  };

  const borderStyles = {
    normal: 'border-2 border-[#121212]',
    thick: 'border-2 sm:border-4 border-[#121212]',
  };

  const shapeStyles = {
    square: 'rounded-none',
    pill: 'rounded-[32px] sm:rounded-full',
  };

  const hoverStyle = hoverLift ? 'transition-all duration-200 hover:-translate-y-1.5' : '';

  return (
    <div
      className={`
        relative overflow-hidden
        ${bgStyles[bg]}
        ${borderStyles[borderSize]}
        ${shadowStyles[shadowSize]}
        ${shapeStyles[shape]}
        ${hoverStyle}
        ${className}
      `}
      {...props}
    >
      {/* Corner Geometric Accent Decoration */}
      {decoration === 'circle' && (
        <div className="absolute top-3 right-3 w-4 h-4 rounded-full bg-[#D02020] border-2 border-[#121212] shadow-[1px_1px_0px_0px_#121212] z-10" />
      )}
      {decoration === 'square' && (
        <div className="absolute top-3 right-3 w-4 h-4 bg-[#1040C0] border-2 border-[#121212] shadow-[1px_1px_0px_0px_#121212] z-10" />
      )}
      {decoration === 'triangle' && (
        <div className="absolute top-3 right-3 w-4 h-4 bg-[#F0C020] border-2 border-[#121212] shadow-[1px_1px_0px_0px_#121212] [clip-path:polygon(50%_0%,_0%_100%,_100%_100%)] z-10" />
      )}

      {children}
    </div>
  );
};
