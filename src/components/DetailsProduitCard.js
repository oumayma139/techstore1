// src/components/DetailsProduitCard.js

export default function DetailsProduitCard({ produit }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden max-w-4xl mx-auto my-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Section Image / Zone Média */}
        <div className="bg-slate-100 flex items-center justify-center min-h-[300px] p-6">
          <img 
            src={produit.image} 
            alt={produit.nom} 
            className="max-h-64 object-contain rounded-lg mix-blend-multiply"
            onError={(e) => {
              // Si l'image n'existe pas localement, affiche un texte propre
              e.target.style.display = 'none';
              e.target.insertAdjacentHTML('afterend', `<span className="text-slate-400 font-medium">[ Image : ${produit.nom} ]</span>`);
            }}
          />
        </div>

        {/* Section Informations du Produit */}
        <div className="p-8 flex flex-col justify-between">
          <div>
            {/* Catégorie */}
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-600 bg-cyan-50 px-3 py-1 rounded-full">
              {produit.categorie}
            </span>
            
            {/* Nom du produit */}
            <h2 className="text-3xl font-extrabold text-slate-800 mt-3">
              {produit.nom}
            </h2>
            
            {/* Description complète */}
            <p className="text-slate-600 mt-4 leading-relaxed">
              {produit.description}
            </p>
          </div>

          {/* Section Prix et Bouton d'Achat */}
          <div className="mt-8 pt-4 border-t border-slate-100">
            <div className="text-3xl font-black text-slate-900 mb-4">
              {produit.prix} DT
            </div>
            
            {/* Bouton Acheter avec l'alerte requise */}
            <button 
              onClick={() => alert("Commande confirmée")}
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-slate-900 font-bold py-3.5 px-6 rounded-xl shadow-md transition-all duration-200 text-center"
            >
              Acheter →
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}