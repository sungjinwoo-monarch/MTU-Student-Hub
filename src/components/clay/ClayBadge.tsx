import React from 'react';
import { BauhausBadge, BauhausBadgeColor } from '../bauhaus/BauhausBadge';

interface ClayBadgeProps {
  children: React.ReactNode;
  color?: 'violet' | 'pink' | 'blue' | 'emerald' | 'amber' | 'slate' | 'red' | 'yellow' | 'black';
  size?: 'sm' | 'md' | 'lg';
  shape?: 'square' | 'pill';
  className?: string;
}

export const ClayBadge: React.FC<ClayBadgeProps> = ({
  children,
  color = 'violet',
  size = 'md',
  shape = 'square',
  className = '',
}) => {
  let mappedColor: BauhausBadgeColor = 'red';
  if (color === 'pink' || color === 'red') mappedColor = 'red';
  else if (color === 'blue' || color === 'violet') mappedColor = 'blue';
  else if (color === 'amber' || color === 'yellow') mappedColor = 'yellow';
  else if (color === 'emerald' || color === 'slate' || color === 'black') mappedColor = 'black';

  return (
    <BauhausBadge color={mappedColor} size={size} shape={shape} className={className}>
      {children}
    </BauhausBadge>
  );
};
