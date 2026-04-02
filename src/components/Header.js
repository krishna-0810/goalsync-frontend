import React from "react";
import { Bell, Search, User } from "lucide-react";

const Header = () => {
  return (
    <header className="h-[72px] bg-white/80 backdrop-blur-xl border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-40 transition-all duration-300">

      {/* Left - Context */}
      <div className="flex items-center gap-3 slide-up">
        <div className="text-sm font-semibold text-slate-800">Dashboard</div>
        <div className="text-slate-300">/</div>
        <div className="text-sm text-slate-500 font-medium">Overview</div>
      </div>

      {/* Right - Actions */}
      <div className="flex items-center gap-5">

        {/* Search */}
        <div className="relative w-64 hidden md:block">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" strokeWidth={2} />
          <input
            type="text"
            placeholder="Search..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:bg-white transition-all duration-300 text-slate-800 placeholder:text-slate-400"
          />
        </div>

        {/* Notification */}
        <button className="relative p-2 text-slate-500 hover:text-indigo-600 rounded-xl hover:bg-indigo-50 transition-all duration-300 border border-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500/50">
          <Bell className="w-5 h-5" strokeWidth={2} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        {/* Profile */}
        <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 cursor-pointer ring-2 ring-transparent hover:ring-indigo-200 shadow-sm shadow-indigo-100 transition-all duration-300 flex items-center justify-center text-white">
          <User className="w-4 h-4" strokeWidth={2} />
        </div>

      </div>
    </header>
  );
};

export default Header;
