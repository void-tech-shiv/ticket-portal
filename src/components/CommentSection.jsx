import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTickets } from '../context/TicketContext';
import { Loader2, Send } from 'lucide-react';

const CommentSection = ({ ticket }) => {
  const { user } = useAuth();
  const { addComment } = useTickets();
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    setLoading(true);
    try {
      await addComment(ticket.id, user, message.trim());
      setMessage('');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-panel p-8 rounded-3xl mt-8">
      <h3 className="text-xl font-bold text-slate-800 mb-6">Conversation ({ticket.comments?.length || 0})</h3>
      
      <div className="space-y-6 mb-8 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
        {!ticket.comments || ticket.comments.length === 0 ? (
          <div className="text-center py-10 text-slate-400 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200">
            <p className="font-medium">No messages yet.</p>
            <p className="text-sm">Be the first to leave a comment.</p>
          </div>
        ) : (
          ticket.comments.map(comment => {
            const isMe = comment.userId === user.id;
            const isAdmin = comment.userRole === 'admin';
            return (
              <div 
                key={comment.id} 
                className={`flex gap-4 p-4 rounded-2xl ${
                  isMe ? 'bg-indigo-50/50 border border-indigo-100 ml-8' : 
                  isAdmin ? 'bg-amber-50/50 border border-amber-100 mr-8' : 
                  'bg-white border border-slate-100 mr-8 shadow-sm'
                }`}
              >
                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className={`font-semibold ${isAdmin ? 'text-amber-700' : 'text-slate-800'}`}>
                        {comment.userName}
                      </span>
                      {isAdmin && (
                        <span className="text-[10px] uppercase tracking-wider bg-amber-200 text-amber-800 px-2 py-0.5 rounded-full font-bold">
                          Admin
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-medium text-slate-400 flex items-center space-x-1">
                      {new Intl.DateTimeFormat('en-US', {
                        month: 'short', day: 'numeric',
                        hour: 'numeric', minute: 'numeric'
                      }).format(new Date(comment.createdAt))}
                    </span>
                  </div>
                  <p className="text-slate-600 text-sm whitespace-pre-wrap leading-relaxed">
                    {comment.message}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex gap-4">
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message here..."
          rows={3}
          className="flex-1 px-5 py-3 rounded-2xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all text-slate-800 text-sm font-medium placeholder-slate-400 resize-none"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !message.trim()}
          className="h-12 w-12 shrink-0 self-end flex items-center justify-center rounded-2xl bg-indigo-600 text-white hover:bg-indigo-500 focus:ring-4 focus:ring-indigo-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-xl shadow-indigo-200 transition-all duration-300 group"
        >
          {loading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <Send className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          )}
        </button>
      </form>
    </div>
  );
};

export default React.memo(CommentSection);
