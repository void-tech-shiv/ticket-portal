import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTickets } from '../context/TicketContext';
import { Loader2, PlusCircle, AlertTriangle } from 'lucide-react';

const TicketForm = ({ onSuccess }) => {
  const { user } = useAuth();
  const { addTicket } = useTickets();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'Low'
  });

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.description.trim()) {
      setError('Title and description are required.');
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      await addTicket({
        title: formData.title.trim(),
        description: formData.description.trim(),
        priority: formData.priority,
        userId: user.id,
        userName: user.name
      });
      setFormData({ title: '', description: '', priority: 'Low' });
      if (onSuccess) onSuccess();
    } catch (err) {
      setError('Failed to create ticket. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-panel p-8 rounded-3xl animate-in fade-in slide-in-from-bottom-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="bg-indigo-100 p-2 rounded-xl">
          <PlusCircle className="w-6 h-6 text-indigo-600" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800">Create New Ticket</h2>
      </div>

      {error && (
        <div className="mb-6 p-4 rounded-xl bg-orange-50 border border-orange-200 flex items-start space-x-3 text-orange-800">
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label htmlFor="title" className="block text-sm font-semibold text-slate-700">Subject / Title</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g. Cannot process payment on checkout"
            className="w-full px-5 py-3 rounded-2xl bg-white border border-slate-200 focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all text-slate-800 text-sm font-medium placeholder-slate-400"
            disabled={loading}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="priority" className="block text-sm font-semibold text-slate-700">Priority Level</label>
          <div className="relative">
            <select
              id="priority"
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="w-full px-5 py-3 rounded-2xl bg-white border border-slate-200 focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all text-slate-800 text-sm font-medium appearance-none"
              disabled={loading}
            >
              <option value="Low">Low - Minor Issue</option>
              <option value="Medium">Medium - Workflow Disrupted</option>
              <option value="High">High - System Unavailable</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-5 text-slate-500">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" fillRule="evenodd" />
              </svg>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="description" className="block text-sm font-semibold text-slate-700">Detailed Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Please provide steps to reproduce the issue..."
            rows={5}
            className="w-full px-5 py-3 rounded-2xl bg-white border border-slate-200 focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all text-slate-800 text-sm font-medium placeholder-slate-400 resize-none"
            disabled={loading}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full group relative flex justify-center py-3.5 px-4 border border-transparent text-sm font-bold rounded-2xl text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 focus:outline-none focus:ring-4 focus:ring-indigo-200 shadow-xl shadow-indigo-200/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
        >
          {loading ? (
            <div className="flex items-center space-x-2">
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Submitting...</span>
            </div>
          ) : (
            'Submit Ticket'
          )}
        </button>
      </form>
    </div>
  );
};

export default TicketForm;
