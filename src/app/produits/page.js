
"use client";

import { useState } from 'react';
import { produits } from '../data/produits';
import ProduitCard from '@/ProduitCard';

export default function ProduitsPage() {
  // 1. Déclaration de l'état pour stocker la recherche de l'utilisateur
  const [searchTerm, setSearchTerm] = useState('');

  // 2. Filtrage des produits en temps réel selon le nom ou la catégorie
  const filteredProduits = produits.filter(produit =>
    produit.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    produit.categorie.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto py-6">
      <h2 className="text-3xl font-extrabold text-slate-900 mb-6">
        Nos Produits Technologiques
      </h2>
      
      {/* 3. Zone de la barre de recherche (Question 4.3) */}
      <div className="mb-8 max-w-md">
        <label htmlFor="search" className="block text-sm font-medium text-slate-700 mb-2">
          Rechercher un équipement :
        </label>
        <input
          id="search"
          type="text"
          placeholder="Ex: Smartphone, Audio, ProBook..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)} // Met à jour l'état à chaque touche tapée
          className="w-full p-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent shadow-sm bg-white text-slate-900"
        />
      </div>

      {/* 4. Affichage de la grille de 3 colonnes (Question 3.3) */}
      {filteredProduits.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredProduits.map(produit => (
            <ProduitCard key={produit.id} produit={produit} />
          ))}
        </div>
      ) : (
        /* Message personnalisé si aucun produit ne correspond */
        <div className="text-center py-12 bg-white rounded-xl border border-slate-100 shadow-sm">
          <p className="text-slate-500 font-medium text-lg">
            Aucun produit ne correspond à votre recherche "{searchTerm}".
          </p>
        </div>
      )}
    </div>
  );
}