'use client';

import React, { useEffect, useState } from 'react';
import { Shield, ShieldAlert, ShieldCheck, Activity, Search, Bell, Settings, Terminal, Zap, Fingerprint } from 'lucide-react';
import axios from 'axios';
import { ActionCard } from './ActionCard';
import { motion, AnimatePresence } from 'framer-motion';

const API_BASE_URL = 'http://localhost:8000';

export default function Dashboard() {
  const [actions, setActions] = useState<any[]>([]);
  const [stats, setStats] = useState({ total: 0, blocked: 0, pending: 0 });
  const [loading, setLoading] = useState(true);

  const fetchActions = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/decisions`);
      const data = response.data;
      setActions(data);
      
      const blocked = data.filter((a: any) => a.decision === 'block').length;
      const pending = data.filter((a: any) => a.decision === 'approve').length;
      
      setStats({ total: data.length, blocked, pending });
      setLoading(false);
    } catch (error) {
      console.error('Error fetching actions:', error);
    }
  };

  useEffect(() => {
    fetchActions();
    const interval = setInterval(fetchActions, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleApprove = async (id: string) => {
    try {
      await axios.post(`${API_BASE_URL}/approve/${id}`);
      fetchActions();
    } catch (error) {
      console.error('Error approving action:', error);
    }
  };

  return (
    <div className="min-h-screen bg-background text-white/90 selection:bg-blue-500/30">
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto p-6 md:p-10">
        {/* Header */}
        <header className="flex flex-col md:flex-row items-center justify-between gap-6 mb-16">
          <div className="flex items-center gap-5">
            <div className="relative group">
              <div className="absolute inset-0 bg-blue-600 blur-xl opacity-20 group-hover:opacity-40 transition-opacity" />
              <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center shadow-2xl shadow-blue-600/20">
                <Shield size={32} className="text-white drop-shadow-md" />
              </div>
            </div>
            <div>
              <h1 className="text-3xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
                Guardian AI
              </h1>
              <div className="flex items-center gap-2 mt-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                <p className="text-sm text-white/40 font-bold uppercase tracking-[0.2em]">Safety Supervisory Layer</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10">
              <Search size={18} className="text-white/30" />
              <input 
                type="text" 
                placeholder="Search audit logs..." 
                className="bg-transparent border-none outline-none text-sm text-white/60 placeholder:text-white/20 w-48"
              />
            </div>
            <div className="flex items-center gap-2">
              <button className="p-3 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300">
                <Bell size={20} className="text-white/60" />
              </button>
              <button className="p-3 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300">
                <Settings size={20} className="text-white/60" />
              </button>
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {[
            { label: 'Total Interceptions', value: stats.total, icon: Activity, color: 'text-blue-400', bg: 'bg-blue-400/10' },
            { label: 'Threats Neutralized', value: stats.blocked, icon: ShieldAlert, color: 'text-rose-400', bg: 'bg-rose-400/10' },
            { label: 'Pending Verification', value: stats.pending, icon: Fingerprint, color: 'text-amber-400', bg: 'bg-amber-400/10' },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="relative overflow-hidden p-8 rounded-[2.5rem] bg-white/5 backdrop-blur-xl border border-white/10 group"
            >
              <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity">
                <stat.icon size={120} />
              </div>
              <div className="flex items-center gap-4 mb-6">
                <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color}`}>
                  <stat.icon size={24} />
                </div>
                <span className="text-sm font-bold text-white/30 uppercase tracking-widest">{stat.label}</span>
              </div>
              <div className="flex items-baseline gap-2">
                <div className="text-5xl font-black tracking-tighter">{stat.value}</div>
                <div className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                  <Zap size={12} fill="currentColor" />
                  +12%
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Live Stream */}
          <div className="lg:col-span-8 space-y-8">
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_12px_rgba(16,185,129,0.6)]" />
                <h2 className="text-xl font-black tracking-tight uppercase">Live Intercepts</h2>
              </div>
              <button className="px-4 py-2 rounded-lg text-xs font-black text-white/40 hover:text-white/80 transition-all hover:bg-white/5 uppercase tracking-widest">
                Export Data
              </button>
            </div>
            
            <div className="space-y-4">
              <AnimatePresence mode="popLayout">
                {actions.map((action, i) => (
                  <ActionCard key={action.id} action={action} />
                ))}
                {actions.length === 0 && !loading && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="py-20 flex flex-col items-center justify-center bg-white/5 backdrop-blur-xl border border-dashed border-white/10 rounded-[2.5rem]"
                  >
                    <Terminal size={48} className="text-white/10 mb-4" />
                    <p className="text-white/20 font-bold tracking-widest uppercase text-xs">Waiting for agent activity...</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Pending / Approval Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            <div className="px-2">
              <h2 className="text-xl font-black tracking-tight uppercase flex items-center gap-3">
                <Fingerprint size={24} className="text-amber-400" />
                Human-In-The-Loop
              </h2>
            </div>
            
            <div className="space-y-4">
              <AnimatePresence mode="popLayout">
                {actions.filter(a => a.decision === 'approve').map((action) => (
                  <motion.div 
                    key={action.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-6 rounded-3xl border border-amber-500/20 bg-gradient-to-br from-amber-500/10 to-amber-500/5 backdrop-blur-md relative overflow-hidden"
                  >
                    <div className="absolute top-0 left-0 w-1 h-full bg-amber-500" />
                    <div className="flex justify-between items-start mb-4">
                      <span className="px-2 py-1 rounded bg-amber-500/20 text-[10px] font-black text-amber-500 uppercase tracking-[0.2em]">Verification Needed</span>
                      <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest">{new Date(action.timestamp).toLocaleTimeString()}</span>
                    </div>
                    <h3 className="text-sm font-bold text-white/90 mb-2 leading-relaxed">
                      {action.reason}
                    </h3>
                    <div className="flex gap-3 mt-6">
                      <button 
                        onClick={() => handleApprove(action.id)}
                        className="flex-1 py-3 rounded-xl bg-amber-500 text-black text-[10px] font-black uppercase tracking-widest hover:bg-amber-400 transition-all shadow-lg shadow-amber-500/20 active:scale-95"
                      >
                        Authorize
                      </button>
                      <button className="flex-1 py-3 rounded-xl bg-white/5 backdrop-blur-xl border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 text-white/60 text-[10px] font-black uppercase tracking-widest active:scale-95">
                        Terminate
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {actions.filter(a => a.decision === 'approve').length === 0 && (
                <div className="p-10 text-center bg-white/5 backdrop-blur-xl border border-dashed border-white/10 rounded-3xl">
                  <ShieldCheck size={32} className="text-white/10 mx-auto mb-3" />
                  <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em]">All Systems Authorized</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
