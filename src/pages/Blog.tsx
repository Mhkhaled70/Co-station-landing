/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search, ChevronRight } from 'lucide-react';
import { PlaceholderImage } from '../components/PlaceholderImage';
import { BLOG_POSTS } from '../data/mockData';
import { cn } from '../lib/utils';

export const Blog: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Productivity', 'Community', 'Startup Tips', 'CoStation News'];

  const filteredPosts = BLOG_POSTS.filter(post => 
    activeCategory === 'All' || post.category === activeCategory
  );

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <section className="bg-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4 uppercase tracking-tighter">CoStation Blog</h1>
          <p className="text-slate-600 max-w-2xl">Insightful updates, productivity tips, and startup stories from Dhaka's vibrant coworking ecosystem.</p>
        </div>
      </section>

      {/* Categories */}
      <div className="sticky top-[84px] z-30 bg-white border-y border-slate-100 py-4 px-4 overflow-x-auto">
        <div className="max-w-7xl mx-auto flex items-center space-x-2">
           {categories.map(cat => (
             <button
               key={cat}
               onClick={() => setActiveCategory(cat)}
               className={cn(
                 "px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all",
                 activeCategory === cat 
                  ? "bg-teal-600 text-white shadow-md" 
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
               )}
             >
               {cat}
             </button>
           ))}
        </div>
      </div>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <motion.article 
              layout
              key={post.id}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all"
            >
              <Link to={`/blog/${post.slug}`}>
                <PlaceholderImage src={post.imageUrl} text={post.title} className="aspect-video w-full" />
              </Link>
              <div className="p-8">
                <div className="flex items-center space-x-2 text-xs font-bold text-teal-600 uppercase tracking-widest mb-4">
                  <span>{post.category}</span>
                  <span className="w-1 h-1 bg-slate-300 rounded-full" />
                  <span className="text-slate-400">{post.date}</span>
                </div>
                <h2 className="text-xl font-bold text-slate-900 mb-4 hover:text-teal-600 transition-colors">
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p className="text-slate-600 text-sm mb-6 line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>
                <Link 
                  to={`/blog/${post.slug}`} 
                  className="inline-flex items-center text-sm font-black text-slate-900 group"
                >
                  Read More <ChevronRight className="ml-1 group-hover:translate-x-1 transition-transform" size={16} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
};
