import React from 'react';

export type BauhausButtonVariant = 'red' | 'blue' | 'yellow' | 'outline' | 'black' | 'ghost' | 'primary' | 'secondary';
export type BauhausButtonShape = 'square' | 'pill';

interface BauhausButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: BauhausButtonVariant;
  shape?: BauhausButtonShape;
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const BauhausButton: React.FC<BauhausButtonProps> = ({
  variant = 'red',
  shape = 'square',
  size = 'md',
  children,
  className = '',
  ...props
}) => {
  // Map primary/secondary alias to red/blue
  const resolvedVariant = variant === 'primary' ? 'red' : variant === 'secondary' ? 'blue' : variant;

  const variantStyles = {
    red: 'bg-[#D02020] text-white hover:bg-[#b01818] border-2 sm:border-4 border-[#121212] shadow-[4px_4px_0px_0px_#121212]',
    blue: 'bg-[#1040C0] text-white hover:bg-[#0d3399] border-2 sm:border-4 border-[#121212] shadow-[4px_4px_0px_0px_#121212]',
    yellow: 'bg-[#F0C020] text-[#121212] hover:bg-[#d9ab18] border-2 sm:border-4 border-[#121212] shadow-[4px_4px_0px_0px_#121212]',
    outline: 'bg-white text-[#121212] hover:bg-[#F0F0F0] border-2 sm:border-4 border-[#121212] shadow-[4px_4px_0px_0px_#121212]',
    black: 'bg-[#121212] text-white hover:bg-[#252525] border-2 sm:border-4 border-[#121212] shadow-[4px_4px_0px_0px_#F0C020]',
    ghost: 'bg-transparent text-[#121212] hover:bg-[#E0E0E0] border-2 border-transparent',
  };

  const shapeStyles = {
    square: 'rounded-none',
    pill: 'rounded-full',
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs tracking-wider',
    md: 'px-5 py-2.5 text-sm tracking-widest',
    lg: 'px-7 py-3.5 text-base tracking-widest',
  };

  return (
    <button
      className={`
        font-heading font-black uppercase transition-all duration-150 inline-flex items-center justify-center cursor-pointer select-none
        active:translate-x-[2px] active:translate-y-[2px] active:shadow-none
        ${variantStyles[resolvedVariant]}
        ${shapeStyles[shape]}
        ${sizeStyles[size]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
};
