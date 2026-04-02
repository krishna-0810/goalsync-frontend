import React from 'react';

export const Button = ({ children, variant = 'primary', size = 'md', className = '', ...props }) => {
  const variants = {
    primary: 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700 shadow-md shadow-indigo-200/50 border-0',
    secondary: 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:text-indigo-600 shadow-sm',
    danger: 'bg-white text-red-500 border border-slate-200 hover:border-red-500 hover:text-red-600 shadow-sm',
    ghost: 'text-slate-600 hover:text-indigo-600 hover:bg-indigo-50/50'
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base'
  };

  return (
    <button 
      className={`inline-flex items-center justify-center font-semibold transition-all duration-300 ease-out rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export const Card = ({ children, className = '', hoverEffect = false, ...props }) => {
  return (
    <div 
      className={`bg-white/80 backdrop-blur-md border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-2xl p-6 ${hoverEffect ? 'hover:shadow-lg hover:shadow-indigo-100/50 hover:-translate-y-0.5 transition-all duration-300' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export const Input = ({ icon: Icon, label, error, className = '', containerClassName = '', rightElement, ...props }) => {
  return (
    <div className={`space-y-1.5 ${containerClassName}`}>
      {label && <label className="block text-sm font-medium text-slate-700">{label}</label>}
      <div className="relative group">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-500 transition-colors">
            <Icon className="h-4 w-4" strokeWidth={2} />
          </div>
        )}
        <input
          className={`w-full bg-slate-50 border ${error ? 'border-red-300 focus:border-red-500 focus:ring-red-500/20' : 'border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/20 focus:bg-white'} text-slate-900 text-sm rounded-xl py-2.5 ${Icon ? 'pl-10' : 'pl-3.5'} ${rightElement ? 'pr-10' : 'pr-3.5'} focus:outline-none focus:ring-4 transition-all duration-300 placeholder:text-slate-400 disabled:bg-slate-100 disabled:text-slate-400 ${className}`}
          {...props}
        />
        {rightElement && (
          <div className="absolute inset-y-0 right-0 pr-2 flex items-center">
            {rightElement}
          </div>
        )}
      </div>
      {error && <p className="text-sm font-medium text-red-500">{error}</p>}
    </div>
  );
};
