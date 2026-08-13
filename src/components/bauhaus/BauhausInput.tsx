import React from 'react';

interface BauhausInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode;
  shape?: 'square' | 'pill';
}

export const BauhausInput: React.FC<BauhausInputProps> = ({
  icon,
  shape = 'square',
  className = '',
  ...props
}) => {
  const shapeStyles = {
    square: 'rounded-none',
    pill: 'rounded-full',
  };

  return (
    <div className="relative w-full">
      {icon && (
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#121212] z-10 pointer-events-none">
          {icon}
        </div>
      )}
      <input
        className={`
          w-full bg-white text-[#121212] placeholder-[#666666] font-heading font-bold text-sm sm:text-base
          border-2 sm:border-4 border-[#121212] shadow-[4px_4px_0px_0px_#121212]
          focus:outline-none focus:bg-[#FFF] focus:border-[#D02020] focus:shadow-[6px_6px_0px_0px_#121212]
          transition-all duration-150
          ${icon ? 'pl-12' : 'pl-4'} pr-4 py-3
          ${shapeStyles[shape]}
          ${className}
        `}
        {...props}
      />
    </div>
  );
};
