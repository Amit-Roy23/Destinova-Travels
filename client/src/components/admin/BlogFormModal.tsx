import React, { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { BlogPost } from '../../types';
import { useCreateBlog } from '../../hooks/useBlogs';

interface BlogFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: BlogPost | null;
}

export const BlogFormModal: React.FC<BlogFormModalProps> = ({
  isOpen,
  onClose,
  initialData,
}) => {
  const createBlogMutation = useCreateBlog();

  const [title, setTitle] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [author, setAuthor] = useState('Destinova Team');
  const [tagsText, setTagsText] = useState('Travel Tips, Guide');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setCoverImage(initialData.coverImage);
      setAuthor(initialData.author);
      setTagsText(initialData.tags?.join(', ') || '');
      setContent(initialData.content);
    } else {
      setTitle('');
      setCoverImage('https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1000&q=80');
      setAuthor('Destinova Editorial');
      setTagsText('Travel Tips, Adventure');
      setContent('');
    }
  }, [initialData, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const tags = tagsText.split(',').map((t) => t.trim()).filter(Boolean);

    createBlogMutation.mutate(
      { title, coverImage, author, tags, content },
      { onSuccess: () => onClose() }
    );
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit Blog Post' : 'Write New Travel Guide'}
      maxWidth="xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">Article Title *</label>
          <input
            type="text"
            required
            placeholder="e.g. 10 Hidden Gems in Bali You Must Visit"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Author Name</label>
            <input
              type="text"
              required
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Tags (Comma-separated)</label>
            <input
              type="text"
              value={tagsText}
              onChange={(e) => setTagsText(e.target.value)}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">Cover Image URL *</label>
          <input
            type="url"
            required
            placeholder="https://images.unsplash.com/..."
            value={coverImage}
            onChange={(e) => setCoverImage(e.target.value)}
            className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-teal-500 font-mono"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">Article Content (Markdown supported) *</label>
          <textarea
            rows={8}
            required
            placeholder="Write full article markdown content..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500 font-mono leading-relaxed"
          />
        </div>

        <div className="pt-3 flex justify-end gap-3 border-t border-slate-800">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" isLoading={createBlogMutation.isPending}>
            Publish Post
          </Button>
        </div>
      </form>
    </Modal>
  );
};
