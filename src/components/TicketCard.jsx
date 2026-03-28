import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, MessageSquare, AlertCircle } from 'lucide-react';

const TicketCard = ({ ticket }) => {
  const statusColor = {
    'Open': 'ticket-status-open',
    'In Progress': 'ticket-status-progress',
    'Resolved': 'ticket-status-resolved'
  }[ticket.status] || 'ticket-status-open';

  const priorityColor = {
    'Low': 'priority-low',
    'Medium': 'priority-medium',
    'High': 'priority-high'
  }[ticket.priority] || 'priority-low';

  const dateFormated = new Intl.DateTimeFormat('en-US', {
    month: 'short', day: 'numeric',
    hour: 'numeric', minute: 'numeric'
  }).format(new Date(ticket.createdAt));

  return (
    <Link 
      to={`/ticket/${ticket.id}`} 
      className="block glass-panel rounded-2xl p-6 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 group border-l-4 border-l-transparent hover:border-l-indigo-500"
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-slate-800 line-clamp-1 group-hover:text-indigo-600 transition-colors">
          {ticket.title}
        </h3>
        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${statusColor} ml-4 shrink-0`}>
          {ticket.status}
        </span>
      </div>
      
      <p className="text-slate-500 text-sm line-clamp-2 mb-6 min-h-[40px]">
        {ticket.description}
      </p>

      <div className="flex items-center justify-between text-sm text-slate-400 border-t border-slate-100 pt-4">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <AlertCircle className="w-4 h-4" />
            <span className={`px-2 py-0.5 rounded-md text-xs font-medium ${priorityColor}`}>
              {ticket.priority} Priority
            </span>
          </div>
          <div className="flex items-center space-x-1 text-xs">
            <Clock className="w-4 h-4" />
            <span>{dateFormated}</span>
          </div>
        </div>

        <div className="flex items-center space-x-1.5 bg-slate-50 px-3 py-1 rounded-full text-slate-500 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
          <MessageSquare className="w-4 h-4" />
          <span className="font-medium">{ticket.comments?.length || 0}</span>
        </div>
      </div>
    </Link>
  );
};

export default React.memo(TicketCard);
