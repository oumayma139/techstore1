import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-4 bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl shadow-xl my-8">
      <h2 className="text-4xl md:text-5xl font-black mb-4">Bienvenue dans l'univers High-Tech</h2>
      <p className="text-lg text-slate-300 max-w-2xl mb-8">
        Explorez le futur avec nos sélections exclusives et performantes d'équipements technologiques de pointe.
      </p>
      <div className="flex gap-4">
        <Link href="/produits" className="bg-cyan-500 hover:bg-cyan-600 text-slate-900 font-bold px-6 py-3 rounded-lg shadow-md transition-all">
          Produits →
        </Link>
        <Link href="/inscription" className="bg-slate-700 hover:bg-slate-600 border border-slate-600 text-white font-bold px-6 py-3 rounded-lg shadow-md transition-all">
          S'inscrire →
        </Link>
      </div>
    </div>
  );
}