'use client';

import React, { useEffect, useState } from 'react';
import { Shield, ShieldAlert, ShieldCheck, Activity, Search, Bell, Settings } from 'lucide-react';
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
    const interval = setInterval(fetchActions, 5000); // Poll every 5s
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
    <div className="min-h-screen bg-[#070708] text-white/90 p-8">
      {/* Header */}
      <header className="flex items-center justify-between mb-12">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/20">
            <Shield size={28} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Guardian AI</h1>
            <p className="text-sm text-white/40 font-medium">Safety Supervisory Layer</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
            <Search size={16} className="text-white/40" />
            <span className="text-xs text-white/40">Search logs...</span>
          </div>
          <button className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
            <Bell size={18} />
          </button>
          <button className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
            <Settings size={18} />
          </button>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {[
          { label: 'Total Actions', value: stats.total, icon: Activity, color: 'text-blue-400' },
          { label: 'Blocked Threats', value: stats.blocked, icon: ShieldAlert, color: 'text-rose-400' },
          { label: 'Pending Approval', value: stats.pending, icon: ShieldCheck, color: 'text-amber-400' },
        ].map((stat, i) => (
          <div key={i} className="p-6 rounded-2xl border border-white/5 bg-white/5 backdrop-blur-xl">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-white/40">{stat.label}</span>
              <stat.icon size={20} className={stat.color} />
            </div>
            <div className="text-3xl font-bold">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Live Stream */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Live Actions Stream
            </h2>
            <button className="text-xs font-semibold text-white/40 hover:text-white/60 uppercase tracking-widest transition-colors">
              View All Logs
            </button>
          </div>
          
          <div className="flex flex-col gap-4">
            <AnimatePresence mode="popLayout">
              {actions.map((action) => (
                <ActionCard key={action.id} action={action} />
              ))}
              {actions.length === 0 && !loading && (
                <div className="p-12 text-center text-white/20 border border-dashed border-white/10 rounded-2xl">
                  No actions intercepted yet.
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Sidebar / Pending */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <h2 className="text-lg font-bold">Pending Approval</h2>
          <div className="flex flex-col gap-4">
            {actions.filter(a => a.decision === 'approve').map((action) => (
              <div key={action.id} className="p-4 rounded-xl border border-amber-500/10 bg-amber-500/5 group">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-bold text-amber-500 uppercase tracking-wider">Manual Review Needed</span>
                  <span className="text-xs text-white/20">{new Date(action.timestamp).toLocaleTimeString()}</span>
                </div>
                <p className="text-sm text-white/80 font-medium mb-3">{action.reason}</p>
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleApprove(action.id)}
                    className="flex-1 py-1.5 rounded-lg bg-amber-500 text-black text-xs font-bold hover:bg-amber-400 transition-colors"
                  >
                    Approve
                  </button>
                  <button className="flex-1 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white text-xs font-bold hover:bg-white/10 transition-colors">
                    Deny
                  </button>
                </div>
              </div>
            ))}
            {actions.filter(a => a.decision === 'approve').length === 0 && (
              <div className="p-8 text-center text-white/20 border border-dashed border-white/10 rounded-2xl">
                Clear for now.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
