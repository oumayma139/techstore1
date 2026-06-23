import Link from "next/link";

export default function ProduitCard({ produit }) {
  return (
    <div className="bg-white rounded-xl shadow border border-slate-100 overflow-hidden flex flex-col justify-between transition-transform hover:-translate-y-1">

      <div className="h-48 overflow-hidden">
        <img
          src={produit.image}
          alt={produit.nom}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-600 bg-cyan-50 px-2 py-1 rounded">
            {produit.categorie}
          </span>

          <h3 className="text-lg font-bold text-slate-800 mt-2">
            {produit.nom}
          </h3>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-xl font-black text-slate-900">
            {produit.prix} DT
          </span>

          <Link
            href={`/produits/${produit.id}`}
            className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold px-4 py-2 rounded"
          >
            Détails
          </Link>
        </div>
      </div>
    </div>
  );
}