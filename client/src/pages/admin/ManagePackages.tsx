import React, { useState } from 'react';
import { AdminHeader } from '../../components/admin/AdminHeader';
import { usePackages, useDeletePackage } from '../../hooks/usePackages';
import { PackageFormModal } from '../../components/admin/PackageFormModal';
import { TourPackage } from '../../types';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Loader } from '../../components/common/Loader';
import { Plus, Edit2, Trash2, Search, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ManagePackages: React.FC = () => {
  const { data: packages, isLoading } = usePackages();
  const deletePackageMutation = useDeletePackage();

  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPackage, setEditingPackage] = useState<TourPackage | null>(null);

  const filteredPackages = packages?.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.destination.toLowerCase().includes(search.toLowerCase())
  );

  const handleOpenCreate = () => {
    setEditingPackage(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (pkg: TourPackage) => {
    setEditingPackage(pkg);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string, title: string) => {
    if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
      deletePackageMutation.mutate(id);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-900 min-h-screen">
      <AdminHeader
        title="Manage Tour Packages"
        subtitle="Add, edit, or remove domestic & international tour packages"
      />

      <div className="p-6 space-y-6 max-w-7xl mx-auto w-full">
        {/* Actions Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search packages..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-teal-500"
            />
          </div>

          <Button
            variant="primary"
            size="md"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={handleOpenCreate}
          >
            Add New Package
          </Button>
        </div>

        {/* Packages Table */}
        <div className="glass-card border border-slate-800 rounded-2xl overflow-hidden">
          {isLoading ? (
            <Loader text="Loading tour package list..." />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-950/80 text-slate-400 uppercase font-semibold border-b border-slate-800">
                  <tr>
                    <th className="px-6 py-3.5">Tour Title</th>
                    <th className="px-6 py-3.5">Destination</th>
                    <th className="px-6 py-3.5">Category</th>
                    <th className="px-6 py-3.5">Duration</th>
                    <th className="px-6 py-3.5">Price ($)</th>
                    <th className="px-6 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 text-slate-300">
                  {filteredPackages?.map((pkg) => (
                    <tr key={pkg._id} className="hover:bg-slate-800/30 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={pkg.images?.[0] || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=100&q=80'}
                            alt={pkg.title}
                            className="w-10 h-10 rounded-lg object-cover"
                          />
                          <div>
                            <span className="font-bold text-white block">{pkg.title}</span>
                            {pkg.featured && <span className="text-[10px] text-teal-400 font-semibold">Featured</span>}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-medium">{pkg.destination}</td>
                      <td className="px-6 py-4">
                        <Badge variant={pkg.category === 'international' ? 'teal' : 'amber'}>
                          {pkg.category}
                        </Badge>
                      </td>
                      <td className="px-6 py-4">{pkg.duration.days}D / {pkg.duration.nights}N</td>
                      <td className="px-6 py-4 font-bold text-teal-300">
                        ${pkg.discountPrice || pkg.price}
                      </td>
                      <td className="px-6 py-4 text-right space-x-2">
                        <Link
                          to={`/packages/${pkg.slug}`}
                          target="_blank"
                          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 inline-block"
                          title="View on site"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                        <button
                          onClick={() => handleOpenEdit(pkg)}
                          className="p-1.5 rounded-lg bg-teal-500/10 text-teal-300 hover:bg-teal-500 hover:text-white transition-colors"
                          title="Edit"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(pkg._id, pkg.title)}
                          className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500 hover:text-white transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <PackageFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialData={editingPackage}
      />
    </div>
  );
};
