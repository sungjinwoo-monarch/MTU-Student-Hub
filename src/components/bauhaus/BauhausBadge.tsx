import React from 'react';

export type BauhausBadgeColor = 'red' | 'blue' | 'yellow' | 'black' | 'white' | 'violet' | 'pink' | 'sky' | 'emerald' | 'amber';

interface BauhausBadgeProps {
  color?: BauhausBadgeColor;
  size?: 'sm' | 'md' | 'lg';
  shape?: 'square' | 'pill';
  children: React.ReactNode;
  className?: string;
}

export const BauhausBadge: React.FC<BauhausBadgeProps> = ({
  color = 'red',
  size = 'md',
  shape = 'square',
  children,
  className = '',
}) => {
  const colorStyles = {
    red: 'bg-[#D02020] text-white',
    blue: 'bg-[#1040C0] text-white',
    yellow: 'bg-[#F0C020] text-[#121212]',
    black: 'bg-[#121212] text-white',
    white: 'bg-white text-[#121212]',
    // Secondary maps to Bauhaus primaries for consistency
    violet: 'bg-[#1040C0] text-white',
    pink: 'bg-[#D02020] text-white',
    sky: 'bg-[#1040C0] text-white',
    emerald: 'bg-[#121212] text-white',
    amber: 'bg-[#F0C020] text-[#121212]',
  };

  const sizeStyles = {
    sm: 'px-2 py-0.5 text-[10px] tracking-wider',
    md: 'px-3 py-1 text-xs tracking-widest',
    lg: 'px-4 py-1.5 text-sm tracking-widest',
  };

  const shapeStyles = {
    square: 'rounded-none',
    pill: 'rounded-full',
  };

  return (
    <span
      className={`
        inline-flex items-center font-heading font-black uppercase border-2 border-[#121212] shadow-[2px_2px_0px_0px_#121212] select-none
        ${colorStyles[color]}
        ${sizeStyles[size]}
        ${shapeStyles[shape]}
        ${className}
      `}
    >
      {children}
    </span>
  );
};
