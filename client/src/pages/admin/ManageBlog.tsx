import React, { useState } from 'react';
import { AdminHeader } from '../../components/admin/AdminHeader';
import { useBlogs, useDeleteBlog } from '../../hooks/useBlogs';
import { BlogFormModal } from '../../components/admin/BlogFormModal';
import { BlogPost } from '../../types';
import { Button } from '../../components/common/Button';
import { Loader } from '../../components/common/Loader';
import { Plus, Trash2, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ManageBlog: React.FC = () => {
  const { data: blogs, isLoading } = useBlogs();
  const deleteBlogMutation = useDeleteBlog();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);

  const handleOpenCreate = () => {
    setEditingPost(null);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string, title: string) => {
    if (window.confirm(`Are you sure you want to delete post "${title}"?`)) {
      deleteBlogMutation.mutate(id);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-900 min-h-screen">
      <AdminHeader
        title="Manage Travel Blog"
        subtitle="Write, edit, and publish destination guides & travel tips"
      />

      <div className="p-6 space-y-6 max-w-7xl mx-auto w-full">
        <div className="flex justify-end">
          <Button
            variant="primary"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={handleOpenCreate}
          >
            Create New Article
          </Button>
        </div>

        <div className="glass-card border border-slate-800 rounded-2xl overflow-hidden">
          {isLoading ? (
            <Loader text="Loading blog posts..." />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-950/80 text-slate-400 uppercase font-semibold border-b border-slate-800">
                  <tr>
                    <th className="px-6 py-3.5">Article Title</th>
                    <th className="px-6 py-3.5">Author</th>
                    <th className="px-6 py-3.5">Published Date</th>
                    <th className="px-6 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 text-slate-300">
                  {blogs?.map((post) => (
                    <tr key={post._id} className="hover:bg-slate-800/30 transition-colors">
                      <td className="px-6 py-4 font-bold text-white">
                        <div className="flex items-center gap-3">
                          <img
                            src={post.coverImage}
                            alt={post.title}
                            className="w-10 h-10 rounded-lg object-cover"
                          />
                          <span className="line-clamp-1">{post.title}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-teal-300">{post.author}</td>
                      <td className="px-6 py-4 text-slate-400">
                        {new Date(post.publishedAt || post.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-right space-x-2">
                        <Link
                          to={`/blog/${post.slug}`}
                          target="_blank"
                          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 inline-block"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                        <button
                          onClick={() => handleDelete(post._id, post.title)}
                          className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500 hover:text-white transition-colors"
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

      <BlogFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialData={editingPost}
      />
    </div>
  );
};
