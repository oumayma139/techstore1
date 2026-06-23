// src/components/BlogPostCard.js
"use client"; // <-- ASSUREZ-VOUS QUE CETTE LIGNE EST BIEN ICI

import Link from 'next/link';

export default function BlogPostCard({ post }) {
  return (
    <div className="bg-white rounded-xl shadow border border-slate-200 overflow-hidden flex flex-col justify-between">
      <div className="h-48 w-full bg-slate-100 flex items-center justify-center overflow-hidden">
        <img 
          src={post.image} 
          alt={post.titre} 
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.style.display = 'none';
          }}
        />
      </div>
      <div className="p-5 flex-1">
        <h3 className="text-lg font-bold text-slate-800">{post.titre}</h3>
        <p className="text-sm text-slate-600 mt-2">{post.extrait}</p>
        <Link href={`/blog/${post.id}`} className="text-cyan-600 font-bold text-sm block mt-4">
          Lire plus &rarr;
        </Link>
      </div>
    </div>
  );
}