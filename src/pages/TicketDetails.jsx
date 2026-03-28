import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTickets } from '../context/TicketContext';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import CommentSection from '../components/CommentSection';
import { ArrowLeft, Flag, CheckCircle2, Circle, AlertCircle, Calendar } from 'lucide-react';

const TicketDetails = () => {
  const { id } = useParams();
  const { tickets, updateTicketStatus, loading, error } = useTickets();
  const { user } = useAuth();

  const ticket = useMemo(() => tickets.find(t => t.id === id), [tickets, id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
        <p className="text-slate-500 font-medium animate-pulse">Loading Ticket Record...</p>
      </div>
    );
  }

  if (error || !ticket) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="glass-panel p-10 rounded-3xl text-center max-w-md w-full">
          <AlertCircle className="w-16 h-16 text-rose-500 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Ticket Not Found</h2>
          <p className="text-slate-500 mb-8">{error || "The ticket you're looking for doesn't exist or you don't have access."}</p>
          <Link 
            to={user?.role === 'admin' ? '/admin' : '/dashboard'} 
            className="inline-flex items-center space-x-2 text-indigo-600 hover:text-indigo-700 font-bold"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Return to Dashboard</span>
          </Link>
        </div>
      </div>
    );
  }

  const handleStatusChange = async (e) => {
    try {
      await updateTicketStatus(ticket.id, e.target.value);
    } catch (err) {
      console.error(err);
    }
  };

  const statusColor = {
    'Open': 'text-blue-700 bg-blue-100 border-blue-200',
    'In Progress': 'text-amber-700 bg-amber-100 border-amber-200',
    'Resolved': 'text-emerald-700 bg-emerald-100 border-emerald-200'
  }[ticket.status];

  const priorityColor = {
    'Low': 'bg-slate-100 text-slate-800',
    'Medium': 'bg-orange-100 text-orange-800',
    'High': 'bg-rose-100 text-rose-800'
  }[ticket.priority];

  return (
    <div className="min-h-screen bg-slate-50 pb-20 relative z-0">
      <div className="max-w-5xl mx-auto px-4 md:px-6 pt-4">
        <Navbar />

        <div className="mb-6 flex items-center">
          <Link 
            to={user?.role === 'admin' ? '/admin' : '/dashboard'} 
            className="inline-flex items-center space-x-2 text-slate-500 hover:text-indigo-600 font-bold transition-colors group"
          >
            <div className="bg-white p-2 rounded-full shadow-sm group-hover:shadow border border-slate-100">
              <ArrowLeft className="w-5 h-5" />
            </div>
            <span>Back to Queue</span>
          </Link>
        </div>

        <div className="glass-panel p-6 md:p-10 rounded-[2.5rem] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
          
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-10">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider border ${statusColor}`}>
                  {ticket.status}
                </span>
                <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider ${priorityColor} flex items-center space-x-1.5`}>
                  <Flag className="w-3.5 h-3.5" />
                  <span>{ticket.priority} Priority</span>
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">
                {ticket.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-slate-500">
                <div className="flex items-center space-x-2 bg-slate-100 px-3 py-1.5 rounded-lg">
                  <span className="w-6 h-6 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 text-white flex items-center justify-center text-[10px] uppercase font-bold">
                    {ticket.userName.charAt(0)}
                  </span>
                  <span>{ticket.userName}</span>
                </div>
                <div className="flex items-center space-x-1.5 text-slate-400">
                  <Calendar className="w-4 h-4" />
                  <span>
                    {new Intl.DateTimeFormat('en-US', {
                      dateStyle: 'medium', timeStyle: 'short'
                    }).format(new Date(ticket.createdAt))}
                  </span>
                </div>
              </div>
            </div>

            {user?.role === 'admin' && (
              <div className="shrink-0 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Update Status
                </label>
                <div className="relative">
                  <select
                    value={ticket.status}
                    onChange={handleStatusChange}
                    className="w-full pl-4 pr-10 py-2.5 bg-white border border-slate-300 rounded-xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 text-slate-800 font-bold text-sm appearance-none min-w-[180px]"
                    disabled={loading}
                  >
                    <option value="Open">Open Issue</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" fillRule="evenodd" /></svg>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="prose prose-slate max-w-none mb-12">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center space-x-2">
              <span className="w-1 h-6 bg-indigo-500 rounded-full inline-block"></span>
              <span>Issue Description</span>
            </h3>
            <div className="bg-slate-50/50 p-6 md:p-8 rounded-2xl border border-slate-100 text-slate-600 font-medium leading-relaxed whitespace-pre-wrap">
              {ticket.description}
            </div>
          </div>
        </div>

        <CommentSection ticket={ticket} />
      </div>
    </div>
  );
};

export default TicketDetails;
