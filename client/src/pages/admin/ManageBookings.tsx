import React from 'react';
import { AdminHeader } from '../../components/admin/AdminHeader';
import { useBookings, useUpdateBookingStatus } from '../../hooks/useBookings';
import { Loader } from '../../components/common/Loader';
import { Badge } from '../../components/common/Badge';
import { CalendarCheck, Mail, Phone, User, CheckCircle2, XCircle } from 'lucide-react';

export const ManageBookings: React.FC = () => {
  const { data: bookings, isLoading } = useBookings();
  const updateStatusMutation = useUpdateBookingStatus();

  const handleStatusChange = (id: string, newStatus: string) => {
    updateStatusMutation.mutate({ id, status: newStatus });
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-900 min-h-screen">
      <AdminHeader
        title="Manage Tour Bookings"
        subtitle="Review visitor booking requests and update reservation status"
      />

      <div className="p-6 space-y-6 max-w-7xl mx-auto w-full">
        <div className="glass-card border border-slate-800 rounded-2xl overflow-hidden">
          {isLoading ? (
            <Loader text="Loading booking requests..." />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-950/80 text-slate-400 uppercase font-semibold border-b border-slate-800">
                  <tr>
                    <th className="px-6 py-3.5">Customer</th>
                    <th className="px-6 py-3.5">Tour Package</th>
                    <th className="px-6 py-3.5">Travelers & Date</th>
                    <th className="px-6 py-3.5">Notes</th>
                    <th className="px-6 py-3.5">Status</th>
                    <th className="px-6 py-3.5 text-right">Update Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 text-slate-300">
                  {bookings?.map((bk) => {
                    const pkgTitle = typeof bk.packageId === 'object' ? bk.packageId.title : 'Tour Escape';
                    return (
                      <tr key={bk._id} className="hover:bg-slate-800/30 transition-colors">
                        <td className="px-6 py-4 space-y-1">
                          <span className="font-bold text-white block">{bk.name}</span>
                          <span className="text-[11px] text-slate-400 flex items-center gap-1">
                            <Mail className="w-3 h-3 text-teal-400" />
                            {bk.email}
                          </span>
                          <span className="text-[11px] text-slate-400 flex items-center gap-1">
                            <Phone className="w-3 h-3 text-teal-400" />
                            {bk.phone}
                          </span>
                        </td>
                        <td className="px-6 py-4 font-semibold text-teal-300">{pkgTitle}</td>
                        <td className="px-6 py-4 space-y-0.5">
                          <span className="block font-bold text-white">{bk.numberOfTravelers} Travelers</span>
                          <span className="text-slate-400">{bk.travelDate}</span>
                        </td>
                        <td className="px-6 py-4 text-slate-400 max-w-xs truncate">
                          {bk.message || 'No special notes'}
                        </td>
                        <td className="px-6 py-4">
                          <Badge
                            variant={
                              bk.status === 'confirmed'
                                ? 'emerald'
                                : bk.status === 'pending'
                                ? 'amber'
                                : 'rose'
                            }
                          >
                            {bk.status}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 text-right space-x-2">
                          {bk.status !== 'confirmed' && (
                            <button
                              onClick={() => handleStatusChange(bk._id, 'confirmed')}
                              className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-white transition-colors"
                            >
                              Confirm
                            </button>
                          )}
                          {bk.status !== 'cancelled' && (
                            <button
                              onClick={() => handleStatusChange(bk._id, 'cancelled')}
                              className="px-2.5 py-1 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500 hover:text-white transition-colors"
                            >
                              Cancel
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
