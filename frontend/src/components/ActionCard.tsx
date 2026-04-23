import React from 'react';
import { Shield, ShieldAlert, ShieldCheck, Mail, Database, ExternalLink, User, Clock, Terminal, Cpu } from 'lucide-react';
import { RiskBadge } from './RiskBadge';
import { motion } from 'framer-motion';

interface ActionCardProps {
  action: {
    id: string;
    agent_id: string;
    action_id: string;
    risk_score: number;
    decision: string;
    reason: string;
    timestamp: string;
  };
}

export const ActionCard: React.FC<ActionCardProps> = ({ action }) => {
  const getIcon = () => {
    if (action.decision === 'allow') return <ShieldCheck className="text-emerald-400" size={20} />;
    if (action.decision === 'approve') return <ShieldAlert className="text-amber-400" size={20} />;
    return <Shield className="text-rose-400" size={20} />;
  };

  const getStatusColor = () => {
    if (action.decision === 'allow') return 'border-emerald-500/20 bg-emerald-500/5';
    if (action.decision === 'approve') return 'border-amber-500/20 bg-amber-500/5';
    return 'border-rose-500/20 bg-rose-500/5';
  };

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className={`group relative p-5 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 ${getStatusColor()}`}
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="relative">
            <div className={`absolute inset-0 blur-lg opacity-20 ${action.decision === 'allow' ? 'bg-emerald-500' : action.decision === 'approve' ? 'bg-amber-500' : 'bg-rose-500'}`} />
            <div className="relative p-3.5 rounded-2xl bg-black/40 border border-white/10 shadow-inner">
              {getIcon()}
            </div>
          </div>
          
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-white/5 border border-white/5">
                <Cpu size={12} className="text-blue-400" />
                <span className="text-[10px] font-black text-white/80 uppercase tracking-widest">{action.agent_id}</span>
              </div>
              <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest flex items-center gap-1">
                <Clock size={10} />
                {new Date(action.timestamp).toLocaleTimeString()}
              </span>
            </div>
            <h3 className="text-sm font-bold text-white/90 leading-snug tracking-tight">
              {action.reason}
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-4 ml-auto md:ml-0">
          <div className="flex flex-col items-end gap-1">
            <span className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em]">Risk Assessment</span>
            <RiskBadge score={action.risk_score} />
          </div>
        </div>
      </div>
      
      <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-white/40 group-hover:text-white/60 transition-colors">
            <Terminal size={12} />
            <span className="text-[10px] font-mono font-medium tracking-wider">0x{action.action_id.slice(0, 8).toUpperCase()}</span>
          </div>
        </div>
        
        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-[10px] font-black text-blue-400 uppercase tracking-widest transition-all hover:gap-2 active:scale-95">
          Inspect Trace
          <ExternalLink size={12} />
        </button>
      </div>
    </motion.div>
  );
};
