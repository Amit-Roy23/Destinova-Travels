import React from 'react';
import { NavLink } from 'react-router-dom';
import { Compass, LayoutDashboard, Package, CalendarCheck, BookOpen, LogOut, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const AdminSidebar: React.FC = () => {
  const { logout, admin } = useAuth();

  const navItems = [
    { name: 'Dashboard Overview', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Manage Packages', path: '/admin/packages', icon: Package },
    { name: 'Manage Bookings', path: '/admin/bookings', icon: CalendarCheck },
    { name: 'Manage Travel Blog', path: '/admin/blog', icon: BookOpen },
  ];

  return (
    <aside className="w-64 bg-slate-950 border-r border-slate-800 min-h-screen flex flex-col justify-between p-4">
      <div className="space-y-6">
        {/* Brand Header */}
        <div className="flex items-center gap-3 px-2 py-3 border-b border-slate-900">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-teal-500 to-emerald-400 flex items-center justify-center">
            <Compass className="w-5 h-5 text-slate-950" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-white">Destinova</h3>
            <span className="text-[10px] uppercase tracking-wider text-teal-400 font-bold">Admin Portal</span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-teal-500/10 text-teal-300 border border-teal-500/30 font-semibold'
                      : 'text-slate-400 hover:text-white hover:bg-slate-900'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Admin User Footer & Logout */}
      <div className="pt-4 border-t border-slate-900 space-y-3">
        <div className="px-3 py-2 rounded-xl bg-slate-900/60 border border-slate-800">
          <p className="text-xs font-bold text-white truncate">{admin?.name || 'Lead Administrator'}</p>
          <p className="text-[11px] text-slate-400 truncate">{admin?.email || 'admin@destinova.com'}</p>
        </div>

        <div className="flex items-center gap-2">
          <NavLink
            to="/"
            className="flex-1 px-3 py-2 text-xs font-medium text-slate-400 hover:text-white bg-slate-900 hover:bg-slate-800 rounded-xl flex items-center justify-center gap-1.5 transition-colors border border-slate-800"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Public Site</span>
          </NavLink>

          <button
            onClick={logout}
            className="p-2 text-rose-400 hover:text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 rounded-xl transition-colors border border-rose-500/20"
            title="Log Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};
