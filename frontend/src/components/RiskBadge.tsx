import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface RiskBadgeProps {
  score: number;
}

export const RiskBadge: React.FC<RiskBadgeProps> = ({ score }) => {
  const getColors = () => {
    if (score < 30) return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
    if (score < 70) return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
    return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
  };

  const getLabel = () => {
    if (score < 30) return 'Low Risk';
    if (score < 70) return 'Medium Risk';
    return 'High Risk';
  };

  return (
    <div className={cn(
      "px-2.5 py-0.5 rounded-full text-xs font-semibold border",
      getColors()
    )}>
      {getLabel()} ({score})
    </div>
  );
};
