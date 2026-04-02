import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Target, CheckSquare, PlusCircle, LogOut } from 'lucide-react';

const Sidebar = () => {
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Goals', path: '/edit-goals', icon: Target },
    { name: 'Tasks', path: '/today-tasks', icon: CheckSquare },
    { name: 'Create Goal', path: '/create-goal', icon: PlusCircle },
  ];

  return (
    <div className="w-64 min-h-screen bg-white/80 backdrop-blur-xl border-r border-slate-200 text-slate-600 flex flex-col pt-8 pb-6 px-4 shrink-0 shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-20 sticky top-0 h-screen">

      <div className="flex items-center gap-3 px-3 mb-10 group cursor-pointer" onClick={() => navigate('/dashboard')}>
        <div className="w-8 h-8 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-xl shrink-0 flex items-center justify-center shadow-md shadow-indigo-200/50 group-hover:scale-105 transition-transform duration-300">
          <Target className="text-white w-4 h-4" strokeWidth={2.5} />
        </div>
        <h1 className="text-xl font-bold text-slate-900 tracking-tight">
          GoalSync
        </h1>
      </div>

      <nav className="flex flex-col gap-1.5 flex-1">
        {navLinks.map((link) => (
          <NavLink 
            key={link.name}
            to={link.path}
            className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${isActive ? 'bg-indigo-50 text-indigo-700 shadow-sm shadow-indigo-100/50' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}
          >
            <link.icon className="w-4 h-4" strokeWidth={2} />
            {link.name}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto pt-4 border-t border-slate-200">
        <button 
          onClick={() => {
            localStorage.removeItem("user");
            navigate('/');
          }}
          className="flex items-center gap-3 w-full text-left px-3 py-2.5 text-sm font-medium text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all duration-300 group"
        >
          <LogOut className="w-4 h-4 group-hover:text-red-600 transition-colors" strokeWidth={2} />
          Log Out
        </button>
      </div>

    </div>
  );
};

export default Sidebar;
