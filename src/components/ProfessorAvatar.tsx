import React, { useState } from 'react';
import { Professor } from '../types/mba';

interface ProfessorAvatarProps {
  professor: Professor;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_MAP = {
  sm: 'h-10 w-10 text-xs',
  md: 'h-14 w-14 text-sm',
  lg: 'h-20 w-20 text-lg',
  xl: 'h-28 w-28 text-2xl',
};

export const ProfessorAvatar: React.FC<ProfessorAvatarProps> = ({
  professor,
  size = 'md',
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);
  const showImage = Boolean(professor.avatarUrl) && !imgError;

  if (showImage) {
    return (
      <div
        className={`relative shrink-0 overflow-hidden rounded-full ring-2 ring-amber-500/40 dark:ring-amber-400/35 bg-navy-900 ${SIZE_MAP[size]} ${className}`}
      >
        <img
          src={professor.avatarUrl}
          alt={professor.name}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-top"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full ring-2 ring-amber-500/50 shadow-inner ${SIZE_MAP[size]} ${className}`}
      style={{
        background: `radial-gradient(circle at 30% 25%, ${professor.accentColor}44, #0b1426 75%)`,
      }}
      title={professor.name}
    >
      <div className="pointer-events-none absolute inset-0 rounded-full border border-amber-300/20" />
      <span className="font-editorial font-semibold tracking-wider text-amber-200">
        {professor.initials}
      </span>
    </div>
  );
};
