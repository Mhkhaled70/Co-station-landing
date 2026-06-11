/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, Share2, Facebook, Twitter, Linkedin, Calendar, User } from 'lucide-react';
import { BLOG_POSTS } from '../data/mockData';
import { PlaceholderImage } from '../components/PlaceholderImage';

export const BlogPostDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find(p => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
          <Link to="/blog" className="text-teal-600 font-bold underline">Back to Blog</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pb-20">
      <div className="max-w-4xl mx-auto px-4 pt-12">
        <Link to="/blog" className="inline-flex items-center text-sm font-bold text-slate-400 hover:text-teal-600 transition-colors mb-8">
          <ChevronLeft size={16} className="mr-1" /> Back to Blog
        </Link>
        
        <div className="flex items-center space-x-3 text-xs font-bold text-teal-600 uppercase tracking-widest mb-6">
          <span>{post.category}</span>
        </div>
        
        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 mb-8 tracking-tighter leading-tight">
          {post.title}
        </h1>

        <div className="flex items-center justify-between py-6 border-y border-slate-100 mb-10">
          <div className="flex items-center space-x-6">
            <div className="flex items-center text-slate-500 text-sm">
              <User size={16} className="mr-2" /> {post.author}
            </div>
            <div className="flex items-center text-slate-500 text-sm">
              <Calendar size={16} className="mr-2" /> {post.date}
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-xs font-bold text-slate-400 uppercase mr-2 flex items-center">
              <Share2 size={14} className="mr-1" /> Share
            </span>
            <button className="text-slate-400 hover:text-teal-600 transition-colors"><Facebook size={18} /></button>
            <button className="text-slate-400 hover:text-teal-600 transition-colors"><Twitter size={18} /></button>
            <button className="text-slate-400 hover:text-teal-600 transition-colors"><Linkedin size={18} /></button>
          </div>
        </div>

        <PlaceholderImage src={post.imageUrl} text={post.title} className="aspect-[21/9] w-full rounded-3xl mb-12" />

        <div className="prose prose-lg prose-teal max-w-none text-slate-700 leading-relaxed font-serif">
          <p className="text-xl font-medium text-slate-900 mb-8 leading-relaxed">
            {post.excerpt}
          </p>
          <div className="space-y-6">
            <p>{post.content}</p>
            <p>Coworking in Dhaka is evolving rapidly. As the Mirpur Metro station becomes a central hub for commuters, CoStation is leading the charge by offering world-class infrastructure right at the exit of the station. This eliminates the "last mile" transport hurdle and allows professionals to jump straight into work.</p>
            <h3 className="text-2xl font-bold text-slate-900 pt-6">The Future of Productivity</h3>
            <p>Our members consistently report saving 1-2 hours of commute time every single day. That's time reclaimed for family, health, or growing their business. We believe that by decentralizing work and placing hubs near transit, we can make Dhaka a more liveable and productive city for everyone.</p>
          </div>
        </div>

        {/* Related */}
        <div className="mt-24 pt-12 border-t border-slate-100">
           <h3 className="text-2xl font-bold text-slate-900 mb-8">Related Articles</h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {BLOG_POSTS.filter(p => p.id !== post.id).slice(0, 2).map(p => (
                <Link key={p.id} to={`/blog/${p.slug}`} className="group">
                  <PlaceholderImage src={p.imageUrl} text={p.title} className="aspect-video w-full rounded-2xl mb-4 group-hover:shadow-md transition-shadow" />
                  <h4 className="font-bold text-slate-900 group-hover:text-teal-600 transition-colors">{p.title}</h4>
                </Link>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};
