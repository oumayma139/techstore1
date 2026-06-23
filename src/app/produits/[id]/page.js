
"use client";

import { useParams } from 'next/navigation';
import { produits } from '@/app/data/produits';
import Link from 'next/link';
import DetailsProduitCard from '@/components/DetailsProduitCard';

export default function DetailsProduitPage() {
  const { id } = useParams();
  
  // Recherche du produit correspondant à l'ID de l'URL
  const produit = produits.find(p => p.id === parseInt(id));

  // Si le produit n'existe pas dans la base de données
  if (!produit) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500 font-bold text-xl">Produit introuvable.</p>
        <Link href="/produits" className="text-cyan-600 hover:underline mt-4 inline-block">
          &larr; Retour à la liste des produits
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Bouton de retour */}
      <Link 
        href="/produits" 
        className="text-slate-600 hover:text-slate-900 font-medium inline-flex items-center gap-2 mb-6 transition-colors"
      >
        &larr; Retour aux produits
      </Link>
      
      {/* Appel du composant avec toutes les informations passées en prop */}
      <DetailsProduitCard produit={produit} />
    </div>
  );
}