import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-8 px-6 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
      <div>
        <p>&copy; TechStore 2025. Tous droits réservés.</p>
      </div>
      <div className="flex space-x-6">
        <Link href="/contact" className="hover:text-white transition-colors">
          Contactez-nous
        </Link>
        <a href="#" className="hover:text-cyan-400 transition-colors">Facebook</a>
        <a href="#" className="hover:text-cyan-400 transition-colors">X (Twitter)</a>
        <a href="#" className="hover:text-cyan-400 transition-colors">LinkedIn</a>
      </div>
    </footer>
  );
}