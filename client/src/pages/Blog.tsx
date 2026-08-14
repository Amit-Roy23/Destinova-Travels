import React from 'react';
import { SEOHead } from '../components/common/SEOHead';
import { useBlogs } from '../hooks/useBlogs';
import { BlogCard } from '../components/blog/BlogCard';
import { Loader } from '../components/common/Loader';
import { BookOpen } from 'lucide-react';

export const Blog: React.FC = () => {
  const { data: blogs, isLoading } = useBlogs();

  return (
    <div className="pt-28 pb-20 bg-slate-950 min-h-screen">
      <SEOHead
        title="Travel Blog & Insider Guides - Destinova Travels"
        description="Read expert travel guides, packing tips, destination insights, and hidden gem recommendations from Destinova's global travel authors."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-semibold">
            <BookOpen className="w-3.5 h-3.5 text-teal-400" />
            <span>Travel Insights & Stories</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white">Destinova Journal</h1>
          <p className="text-slate-400 text-sm">
            Expert articles, destination highlights, and secret packing guides written by seasoned wanderers.
          </p>
        </div>

        {isLoading ? (
          <Loader text="Loading travel stories..." />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs?.map((post) => (
              <BlogCard key={post._id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
