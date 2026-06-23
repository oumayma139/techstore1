export default function Header() {
  return (
    <header className="bg-slate-900 text-white py-6 border-b border-slate-800 text-center relative">
      <h1 className="text-3xl font-extrabold tracking-wider" style={{ fontFamily: 'Poppins, sans-serif' }}>
        TechStore
      </h1>
      <p className="text-xs text-cyan-400 mt-1 italic">L'innovation au bout des doigts</p>
    </header>
  );
}