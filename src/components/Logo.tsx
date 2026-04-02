import React from 'react';

export const Logo: React.FC<{ className?: string, iconOnly?: boolean }> = ({ className = "", iconOnly = false }) => {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <div className="relative flex items-center justify-center">
        <img 
          src="/image/2-orange.svg" 
          alt="Music All Around Logo" 
          className="w-[140px] h-[70px] object-contain"
          referrerPolicy="no-referrer"
        />
      </div>
    </div>
  );
};
