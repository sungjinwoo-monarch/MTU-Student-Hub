import React from 'react';
import { BauhausButton, BauhausButtonVariant } from '../bauhaus/BauhausButton';

interface ClayButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: string;
  size?: 'sm' | 'md' | 'lg' | 'default';
  shape?: 'square' | 'pill';
  children: React.ReactNode;
  className?: string;
}

export const ClayButton: React.FC<ClayButtonProps> = ({
  variant = 'primary',
  size = 'md',
  shape = 'square',
  children,
  className = '',
  ...props
}) => {
  // Map legacy variant names to Bauhaus variants
  let bauhausVariant: BauhausButtonVariant = 'red';
  if (variant === 'secondary' || variant === 'ghost') bauhausVariant = 'outline';
  else if (variant === 'accent-amber' || variant === 'yellow') bauhausVariant = 'yellow';
  else if (variant === 'accent-sky' || variant === 'blue') bauhausVariant = 'blue';
  else if (variant === 'accent-emerald' || variant === 'green' || variant === 'black') bauhausVariant = 'black';
  else if (variant === 'outline') bauhausVariant = 'outline';
  else if (variant === 'primary' || variant === 'red') bauhausVariant = 'red';

  const mappedSize = size === 'default' ? 'md' : size;

  return (
    <BauhausButton
      variant={bauhausVariant}
      shape={shape}
      size={mappedSize}
      className={className}
      {...props}
    >
      {children}
    </BauhausButton>
  );
};
