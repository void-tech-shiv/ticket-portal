import React, { useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTickets } from '../context/TicketContext';
import TicketCard from '../components/TicketCard';
import TicketForm from '../components/TicketForm';
import Navbar from '../components/Navbar';
import { LayoutGrid, PlusCircle } from 'lucide-react';

const UserDashboard = () => {
  const { user } = useAuth();
  const { tickets, loading, error } = useTickets();
  const [showForm, setShowForm] = useState(false);

  const userTickets = useMemo(() => {
    return tickets.filter(t => t.userId === user.id).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [tickets, user.id]);

  const openTicketsCount = userTickets.filter(t => t.status !== 'Resolved').length;

  return (
    <div className="min-h-screen bg-slate-50 relative">
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 rounded-b-[4rem] shadow-2xl"></div>
      
      <div className="max-w-6xl mx-auto pb-20 relative z-10">
        <Navbar />

        <div className="px-6 mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="text-white space-y-2">
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Your Helpdesk</h1>
              <p className="text-indigo-200 text-lg font-medium max-w-xl">
                Track your active requests and communicate directly with our support engineers.
              </p>
            </div>
            <div className="glass-panel !bg-white/10 !border-white/20 !backdrop-blur-xl rounded-2xl p-6 flex items-center space-x-6">
              <div>
                <p className="text-indigo-200 text-sm font-semibold mb-1 uppercase tracking-wider">Active</p>
                <p className="text-4xl font-black text-white">{openTicketsCount}</p>
              </div>
              <div className="w-px h-12 bg-white/20"></div>
              <div>
                <p className="text-indigo-200 text-sm font-semibold mb-1 uppercase tracking-wider">Total</p>
                <p className="text-4xl font-black text-white">{userTickets.length}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold flex items-center text-slate-800">
                <LayoutGrid className="w-6 h-6 mr-3 text-indigo-500" />
                Recent Tickets
              </h2>
            </div>
            
            {loading ? (
              <div className="glass-panel p-12 rounded-3xl flex justify-center border-dashed border-2">
                <div className="animate-spin rounded-full h-10 w-10 border-4 border-indigo-200 border-b-indigo-600"></div>
              </div>
            ) : error ? (
              <div className="glass-panel p-8 rounded-3xl text-rose-500 text-center font-medium bg-rose-50">
                {error}
              </div>
            ) : userTickets.length === 0 ? (
              <div className="glass-panel p-16 rounded-3xl text-center border-dashed border-2 border-slate-200 bg-white/50">
                <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <PlusCircle className="w-10 h-10 text-indigo-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-700 mb-2">No tickets yet</h3>
                <p className="text-slate-500 mb-8 max-w-sm mx-auto">Create a new ticket to get help from our premium support team.</p>
                <button 
                  onClick={() => setShowForm(true)}
                  className="px-6 py-3 bg-indigo-600 text-white text-sm font-bold rounded-xl shadow-lg shadow-indigo-200 hover:bg-indigo-500 hover:-translate-y-0.5 transition-all"
                >
                  Create Your First Ticket
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {userTickets.map(ticket => (
                  <TicketCard key={ticket.id} ticket={ticket} />
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-32">
              {showForm || userTickets.length > 0 ? (
                <TicketForm onSuccess={() => setShowForm(false)} />
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
