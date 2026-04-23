import React from 'react';

interface RiskBadgeProps {
  score: number;
}

export const RiskBadge: React.FC<RiskBadgeProps> = ({ score }) => {
  const getStyles = () => {
    if (score < 30) return {
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/20',
      label: 'Secure'
    };
    if (score < 70) return {
      color: 'text-amber-400',
      bg: 'bg-amber-400/10',
      border: 'border-amber-500/20',
      label: 'Caution'
    };
    return {
      color: 'text-rose-400',
      bg: 'bg-rose-500/10',
      border: 'border-rose-500/20',
      label: 'Critical'
    };
  };

  const styles = getStyles();

  return (
    <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border flex items-center gap-2 ${styles.bg} ${styles.color} ${styles.border}`}>
      <span className={`w-1 h-1 rounded-full bg-current`} />
      {styles.label}
      <span className="opacity-40">•</span>
      {score}%
    </div>
  );
};
