import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useBlogBySlug } from '../hooks/useBlogs';
import { SEOHead } from '../components/common/SEOHead';
import { Loader } from '../components/common/Loader';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Calendar, User, ArrowLeft, Share2 } from 'lucide-react';

export const BlogDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: blog, isLoading } = useBlogBySlug(slug || '');

  if (isLoading) {
    return <Loader fullScreen text="Loading article content..." />;
  }

  if (!blog) {
    return (
      <div className="pt-32 pb-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-white">Article Not Found</h2>
        <Link to="/blog">
          <Button variant="primary">Return to Travel Journal</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-20 bg-slate-950 min-h-screen">
      <SEOHead title={`${blog.title} - Destinova Travel Journal`} description={blog.title} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-400 hover:text-teal-300 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Articles</span>
        </Link>

        {/* Title & Metadata */}
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {blog.tags?.map((tag, i) => (
              <Badge key={i} variant="teal">{tag}</Badge>
            ))}
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
            {blog.title}
          </h1>

          <div className="flex items-center gap-6 text-xs text-slate-400 pt-2 border-b border-slate-800 pb-4">
            <span className="flex items-center gap-1.5">
              <User className="w-4 h-4 text-teal-400" />
              {blog.author}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-teal-400" />
              {new Date(blog.publishedAt || blog.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>

        {/* Hero Cover Image */}
        <div className="h-[350px] sm:h-[450px] rounded-3xl overflow-hidden glass-card p-2 border border-slate-800">
          <img
            src={blog.coverImage}
            alt={blog.title}
            className="w-full h-full object-cover rounded-2xl"
          />
        </div>

        {/* Article Body */}
        <div className="glass-card border border-slate-800 rounded-3xl p-6 sm:p-10 text-slate-300 text-sm leading-relaxed space-y-6">
          {blog.content.split('\n\n').map((paragraph, idx) => {
            if (paragraph.startsWith('### ')) {
              return (
                <h3 key={idx} className="text-xl font-bold text-white pt-4">
                  {paragraph.replace('### ', '')}
                </h3>
              );
            }
            return <p key={idx}>{paragraph}</p>;
          })}
        </div>
      </div>
    </div>
  );
};
