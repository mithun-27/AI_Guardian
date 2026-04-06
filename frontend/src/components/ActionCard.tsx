import React from 'react';
import { Shield, ShieldAlert, ShieldCheck, Mail, Database, ExternalLink, User } from 'lucide-react';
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
    if (action.decision === 'allow') return <ShieldCheck className="text-emerald-400" size={24} />;
    if (action.decision === 'approve') return <ShieldAlert className="text-amber-400" size={24} />;
    return <Shield className="text-rose-400" size={24} />;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 transition-colors"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-black/40 border border-white/10">
            {getIcon()}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-white/90">Agent: {action.agent_id}</span>
              <span className="text-xs text-white/40">•</span>
              <span className="text-xs text-white/40">{new Date(action.timestamp).toLocaleTimeString()}</span>
            </div>
            <p className="text-sm text-white/60 mt-1">{action.reason}</p>
          </div>
        </div>
        <RiskBadge score={action.risk_score} />
      </div>
      
      <div className="mt-4 flex gap-2">
        <div className="px-3 py-1.5 rounded-lg bg-black/40 border border-white/10 flex items-center gap-2">
          <Database size={14} className="text-white/40" />
          <span className="text-xs text-white/80">Action ID: {action.action_id.slice(0, 8)}</span>
        </div>
        <button className="ml-auto text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors underline-offset-4 hover:underline">
          View Trace
        </button>
      </div>
    </motion.div>
  );
};
