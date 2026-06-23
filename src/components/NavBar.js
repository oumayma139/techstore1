import Link from 'next/link';

export default function NavBar() {
  const links = [
    { name: "Accueil", path: "/" },
    { name: "Produits", path: "/produits" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" }
  ];

  return (
    <nav className="bg-slate-800 text-white px-6 py-4 flex items-center justify-between sticky top-0 z-50 shadow-md">
      {/* Logo fictif */}
      <div className="font-bold text-xl text-cyan-400 tracking-tight">
        TS<span className="text-white">.</span>
      </div>
      
      {/* Menu Liens */}
      <ul className="flex space-x-6 font-medium">
        {links.map((link) => (
          <li key={link.path}>
            <Link href={link.path} className="hover:text-cyan-400 transition-colors duration-200">
              {link.name}
            </Link>
          </li>
        ))}
      </ul>

      {/* Bouton Inscription */}
      <Link href="/inscription" className="bg-cyan-500 hover:bg-cyan-600 text-slate-900 font-semibold px-4 py-2 rounded transition-all duration-200">
        Inscription
      </Link>
    </nav>
  );
}