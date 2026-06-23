// src/app/blog/[id]/page.js
"use client";

import { useParams } from 'next/navigation';
import { blogPosts } from '@/app/data/blogposts';
import Link from 'next/link';

export default function PostDetailPage() {
  // 1. Récupération de l'identifiant (id) depuis la route dynamique URL
  const { id } = useParams();
  
  // 2. Recherche de l'article correspondant dans le tableau de données blogPosts
  const post = blogPosts.find(p => p.id === parseInt(id));

  // Gestion du cas où l'article demandé n'existe pas dans les données
  if (!post) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500 font-bold text-xl">Article introuvable.</p>
        <Link href="/blog" className="text-cyan-600 hover:underline mt-4 inline-block">
          &larr; Retour à la liste du blog
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 md:p-8 rounded-xl border border-slate-200 shadow-sm my-8">
      
      {/* 3. Bouton obligatoire : « Retour au blog » */}
      <Link 
        href="/blog" 
        className="text-slate-500 hover:text-slate-800 font-medium text-sm inline-flex items-center gap-2 mb-6 transition-colors"
      >
        &larr; Retour au blog
      </Link>
      
      {/* Article complet */}
      <article>
        {/* Affichage de la date */}
        <span className="text-sm font-semibold text-slate-400 block mb-2">
          Publié le {post.date}
        </span>
        
        {/* Affichage du titre */}
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-950 leading-tight mb-6">
          {post.titre}
        </h2>
        
        {/* Affichage de l'image (avec alternative si le fichier physique est manquant) */}
        <div className="bg-slate-100 rounded-xl h-64 md:h-80 flex items-center justify-center overflow-hidden mb-8 border border-slate-200">
          <img 
            src={post.image} 
            alt={post.titre} 
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.insertAdjacentHTML('afterend', `<span class="text-slate-400 font-medium text-lg">[ Image : ${post.titre} ]</span>`);
            }}
          />
        </div>
        
        {/* Affichage du contenu complet */}
        <p className="text-slate-700 leading-relaxed text-lg whitespace-pre-line">
          {post.contenu}
        </p>
      </article>

    </div>
  );
}