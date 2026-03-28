import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, LayoutDashboard, Ticket } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <nav className="glass-panel sticky top-0 z-50 px-6 py-4 flex items-center justify-between mb-8">
      <div className="flex items-center space-x-2">
        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
          <Ticket className="text-white w-5 h-5" />
        </div>
        <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-700">
          Nexus Support
        </span>
      </div>

      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-4 bg-slate-100/50 py-1 px-4 rounded-full border border-slate-200/50">
          <span className="text-sm font-medium text-slate-700">
            {user.name}
          </span>
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 uppercase tracking-wider">
            {user.role}
          </span>
        </div>
        
        <Link 
          to={user.role === 'admin' ? '/admin' : '/dashboard'} 
          className="flex items-center space-x-1 text-slate-600 hover:text-indigo-600 transition-colors duration-200"
        >
          <LayoutDashboard className="w-4 h-4" />
          <span className="text-sm font-medium">Dashboard</span>
        </Link>

        <button 
          onClick={handleLogout}
          className="flex items-center space-x-1 text-rose-500 hover:text-rose-600 bg-rose-50 hover:bg-rose-100 px-3 py-1.5 rounded-lg transition-all duration-200"
        >
          <LogOut className="w-4 h-4" />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>
    </nav>
  );
};

export default React.memo(Navbar);
