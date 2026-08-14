import React from 'react';
import { Link } from 'react-router-dom';
import { AdminHeader } from '../../components/admin/AdminHeader';
import { usePackages } from '../../hooks/usePackages';
import { useBookings } from '../../hooks/useBookings';
import { useBlogs } from '../../hooks/useBlogs';
import { Package, CalendarCheck, BookOpen, MessageSquare, Plus, ArrowRight, TrendingUp } from 'lucide-react';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';

export const AdminDashboard: React.FC = () => {
  const { data: packages } = usePackages();
  const { data: bookings } = useBookings();
  const { data: blogs } = useBlogs();

  const pendingBookings = bookings?.filter((b) => b.status === 'pending') || [];

  return (
    <div className="flex-1 flex flex-col bg-slate-900 min-h-screen">
      <AdminHeader
        title="Dashboard Overview"
        subtitle="System statistics, active package management, and booking requests"
      />

      <div className="p-6 space-y-8 max-w-7xl mx-auto w-full">
        {/* Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="glass-card border border-slate-800 rounded-2xl p-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-slate-400">Total Packages</span>
              <div className="p-2.5 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400">
                <Package className="w-5 h-5" />
              </div>
            </div>
            <h3 className="text-3xl font-extrabold text-white">{packages?.length || 0}</h3>
            <p className="text-xs text-slate-500">Domestic & International Escapes</p>
          </div>

          <div className="glass-card border border-slate-800 rounded-2xl p-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-slate-400">Bookings Received</span>
              <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <CalendarCheck className="w-5 h-5" />
              </div>
            </div>
            <h3 className="text-3xl font-extrabold text-white">{bookings?.length || 0}</h3>
            <p className="text-xs text-amber-400 font-semibold">{pendingBookings.length} Pending Action</p>
          </div>

          <div className="glass-card border border-slate-800 rounded-2xl p-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-slate-400">Published Guides</span>
              <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                <BookOpen className="w-5 h-5" />
              </div>
            </div>
            <h3 className="text-3xl font-extrabold text-white">{blogs?.length || 0}</h3>
            <p className="text-xs text-slate-500">Travel Articles Live</p>
          </div>

          <div className="glass-card border border-slate-800 rounded-2xl p-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-slate-400">Monthly Growth</span>
              <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                <TrendingUp className="w-5 h-5" />
              </div>
            </div>
            <h3 className="text-3xl font-extrabold text-white">+34%</h3>
            <p className="text-xs text-emerald-400">Compared to last quarter</p>
          </div>
        </div>

        {/* Quick Management Rows */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Packages */}
          <div className="glass-card border border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Recent Tour Packages</h3>
              <Link to="/admin/packages">
                <Button variant="ghost" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                  Manage All
                </Button>
              </Link>
            </div>

            <div className="divide-y divide-slate-800/80">
              {packages?.slice(0, 4).map((pkg) => (
                <div key={pkg._id} className="py-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={pkg.images?.[0] || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=100&q=80'}
                      alt={pkg.title}
                      className="w-10 h-10 rounded-xl object-cover"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-white line-clamp-1">{pkg.title}</h4>
                      <p className="text-[11px] text-slate-400">{pkg.destination} • ${pkg.price}</p>
                    </div>
                  </div>
                  <Badge variant={pkg.category === 'international' ? 'teal' : 'amber'}>
                    {pkg.category}
                  </Badge>
                </div>
              ))}
            </div>
          </div>

          {/* Pending Booking Requests */}
          <div className="glass-card border border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Pending Booking Enquiries</h3>
              <Link to="/admin/bookings">
                <Button variant="ghost" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                  View Requests
                </Button>
              </Link>
            </div>

            <div className="divide-y divide-slate-800/80">
              {bookings?.slice(0, 4).map((bk) => (
                <div key={bk._id} className="py-3 flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-white">{bk.name}</h4>
                    <p className="text-[11px] text-slate-400">{bk.email} • {bk.numberOfTravelers} travelers</p>
                  </div>
                  <Badge variant={bk.status === 'confirmed' ? 'emerald' : bk.status === 'pending' ? 'amber' : 'rose'}>
                    {bk.status}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
