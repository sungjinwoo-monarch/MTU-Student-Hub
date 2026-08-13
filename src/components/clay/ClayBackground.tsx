import React from 'react';

export const ClayBackground: React.FC = () => {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10 bg-[#F0F0F0]">
      {/* Bauhaus Dot Grid Background */}
      <div 
        className="absolute inset-0 opacity-[0.25]"
        style={{
          backgroundImage: `radial-gradient(#121212 1.5px, transparent 1.5px)`,
          backgroundSize: '24px 24px'
        }}
      />

      {/* Constructivist Geometric Decorative Shapes in Margins */}
      {/* Top Left Red Circle */}
      <div className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-[#D02020]/15 border-4 border-[#121212] pointer-events-none" />
      
      {/* Top Right Blue Square */}
      <div className="absolute top-12 -right-12 w-48 h-48 bg-[#1040C0]/15 border-4 border-[#121212] rotate-12 pointer-events-none" />

      {/* Middle Left Yellow Triangle */}
      <div 
        className="absolute top-1/2 -left-16 w-56 h-56 bg-[#F0C020]/20 border-4 border-[#121212] -rotate-45 pointer-events-none [clip-path:polygon(50%_0%,_0%_100%,_100%_100%)]" 
      />

      {/* Bottom Right Red Square Rotated 45 degrees */}
      <div className="absolute -bottom-16 right-12 w-64 h-64 bg-[#D02020]/10 border-4 border-[#121212] rotate-45 pointer-events-none" />
    </div>
  );
};
