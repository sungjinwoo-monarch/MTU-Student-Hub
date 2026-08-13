import React from 'react';
import { BauhausCard, BauhausCardBg, BauhausCardDecoration } from '../bauhaus/BauhausCard';

interface ClayCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'glass' | 'solid' | 'deep' | 'red' | 'blue' | 'yellow' | 'black';
  radius?: 'medium' | 'default' | 'large' | 'super' | 'pill';
  hoverEffect?: boolean;
  decoration?: BauhausCardDecoration;
  className?: string;
}

export const ClayCard: React.FC<ClayCardProps> = ({
  children,
  variant = 'solid',
  radius = 'default',
  hoverEffect = false,
  decoration = 'none',
  className = '',
  ...props
}) => {
  let cardBg: BauhausCardBg = 'white';
  if (variant === 'red') cardBg = 'red';
  else if (variant === 'blue') cardBg = 'blue';
  else if (variant === 'yellow') cardBg = 'yellow';
  else if (variant === 'black' || variant === 'deep') cardBg = 'offwhite';

  const shape = radius === 'pill' ? 'pill' : 'square';

  return (
    <BauhausCard
      bg={cardBg}
      shape={shape}
      hoverLift={hoverEffect}
      decoration={decoration}
      borderSize="thick"
      shadowSize="lg"
      className={className}
      {...props}
    >
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </BauhausCard>
  );
};
