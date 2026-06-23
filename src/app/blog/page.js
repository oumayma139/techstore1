// src/app/blog/page.js
import { blogPosts } from '../data/blogposts';
import BlogPostCard from '@/components/BlogPostCard';

export default function BlogPage() {
  return (
    <div className="container mx-auto py-6">
      <div className="mb-8">
        <h2 className="text-3xl font-extrabold text-slate-900">
          Le Blog TechStore
        </h2>
        <p className="text-slate-500 mt-1">
          Suivez toute l'actualité et les innovations du monde High-Tech.
        </p>
      </div>

      {/* La grille d'articles corrigée */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {blogPosts.map((post) => (
          <BlogPostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}