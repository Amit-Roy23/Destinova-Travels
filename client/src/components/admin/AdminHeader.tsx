import React from 'react';
import { ShieldCheck, Bell } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface AdminHeaderProps {
  title: string;
  subtitle?: string;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({ title, subtitle }) => {
  const { admin } = useAuth();

  return (
    <header className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between">
      <div>
        <h1 className="text-xl font-bold text-white">{title}</h1>
        {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 hover:text-white relative">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-teal-400"></span>
        </button>

        <div className="flex items-center gap-2.5 pl-3 border-l border-slate-800">
          <div className="w-8 h-8 rounded-full bg-teal-500/20 border border-teal-500/40 text-teal-300 font-bold text-xs flex items-center justify-center">
            {admin?.name?.charAt(0) || 'A'}
          </div>
          <span className="text-xs font-semibold text-slate-200 hidden sm:inline">
            {admin?.name || 'Admin User'}
          </span>
        </div>
      </div>
    </header>
  );
};
