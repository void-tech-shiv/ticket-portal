import React, { useState, useMemo } from 'react';
import { useTickets } from '../context/TicketContext';
import TicketCard from '../components/TicketCard';
import Navbar from '../components/Navbar';
import { SlidersHorizontal, BarChart, Inbox, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

const AdminDashboard = () => {
  const { tickets, loading, error } = useTickets();
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterPriority, setFilterPriority] = useState('All');

  const filteredTickets = useMemo(() => {
    return tickets.filter(t => {
      const matchStatus = filterStatus === 'All' || t.status === filterStatus;
      const matchPriority = filterPriority === 'All' || t.priority === filterPriority;
      return matchStatus && matchPriority;
    }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [tickets, filterStatus, filterPriority]);

  const stats = useMemo(() => {
    return {
      total: tickets.length,
      open: tickets.filter(t => t.status === 'Open').length,
      progress: tickets.filter(t => t.status === 'In Progress').length,
      resolved: tickets.filter(t => t.status === 'Resolved').length,
    };
  }, [tickets]);

  return (
    <div className="min-h-screen bg-slate-50 relative">
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-br from-slate-900 to-indigo-900 rounded-b-[4rem] shadow-2xl"></div>
      
      <div className="max-w-7xl mx-auto pb-20 px-6 relative z-10">
        <Navbar />

        <div className="mb-12">
          <div className="text-white space-y-2 mb-10 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Admin Console</h1>
            <p className="text-slate-300 text-lg font-medium max-w-xl">
              Monitor network health and resolve client escalations efficiently.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8">
            {[ 
              { label: 'Total Tickets', val: stats.total, icon: <Inbox className="w-6 h-6 text-indigo-400" />, color: 'from-indigo-900/40 to-indigo-800/40 border-indigo-500/30' },
              { label: 'Open', val: stats.open, icon: <AlertCircle className="w-6 h-6 text-rose-400" />, color: 'from-rose-900/40 to-rose-800/40 border-rose-500/30' },
              { label: 'In Progress', val: stats.progress, icon: <Loader2 className="w-6 h-6 text-amber-400" />, color: 'from-amber-900/40 to-amber-800/40 border-amber-500/30' },
              { label: 'Resolved', val: stats.resolved, icon: <CheckCircle2 className="w-6 h-6 text-emerald-400" />, color: 'from-emerald-900/40 to-emerald-800/40 border-emerald-500/30' }
            ].map((stat, i) => (
              <div key={i} className={`glass-panel !bg-gradient-to-br ${stat.color} !backdrop-blur-xl border p-6 rounded-3xl flex flex-col justify-between h-36 relative overflow-hidden group`}>
                <div className="flex items-start justify-between z-10">
                  <span className="text-slate-300 font-bold uppercase tracking-wider text-xs">
                    {stat.label}
                  </span>
                  <div className="p-2 bg-white/10 rounded-xl backdrop-blur-md">
                    {stat.icon}
                  </div>
                </div>
                <div className="z-10 mt-auto">
                  <span className="text-4xl font-black text-white">{stat.val}</span>
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel rounded-3xl p-6 lg:p-8 mb-8 flex flex-col md:flex-row gap-6 items-center justify-between animate-in fade-in slide-in-from-bottom-8">
          <div className="flex items-center space-x-3 text-slate-800">
            <div className="bg-indigo-100 p-2.5 rounded-xl">
              <SlidersHorizontal className="w-6 h-6 text-indigo-600" />
            </div>
            <h2 className="text-2xl font-bold">Ticket Queue</h2>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <div className="flex items-center space-x-3 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2">
              <span className="text-sm font-semibold text-slate-500 uppercase tracking-widest">Status:</span>
              <select 
                value={filterStatus} 
                onChange={e => setFilterStatus(e.target.value)}
                className="bg-transparent border-none text-slate-800 font-bold text-sm focus:ring-0 cursor-pointer appearance-none min-w-[100px]"
              >
                <option value="All">All Statuses</option>
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>
            <div className="flex items-center space-x-3 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2">
              <span className="text-sm font-semibold text-slate-500 uppercase tracking-widest">Priority:</span>
              <select 
                value={filterPriority} 
                onChange={e => setFilterPriority(e.target.value)}
                className="bg-transparent border-none text-slate-800 font-bold text-sm focus:ring-0 cursor-pointer appearance-none min-w-[100px]"
              >
                <option value="All">All Priorities</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center p-20">
            <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
          </div>
        ) : error ? (
          <div className="p-8 text-center text-rose-500 bg-rose-50 rounded-2xl font-bold">{error}</div>
        ) : filteredTickets.length === 0 ? (
          <div className="text-center p-20 glass-panel rounded-3xl border-dashed border-2">
            <BarChart className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-700">No tickets found</h3>
            <p className="text-slate-500 mt-2">Adjust your filters or take a short break.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-10 fill-mode-both duration-500 delay-150">
            {filteredTickets.map(ticket => (
              <TicketCard key={ticket.id} ticket={ticket} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
