import React from 'react';
import { BauhausInput } from '../bauhaus/BauhausInput';

interface ClayInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode;
  shape?: 'square' | 'pill';
  className?: string;
}

export const ClayInput = React.forwardRef<HTMLInputElement, ClayInputProps>(
  ({ icon, shape = 'square', className = '', ...props }, ref) => {
    return (
      <BauhausInput
        ref={ref}
        icon={icon}
        shape={shape}
        className={className}
        {...props}
      />
    );
  }
);

ClayInput.displayName = 'ClayInput';
