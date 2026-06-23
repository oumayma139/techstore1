import "./globals.css";
import Header from "@/components/Header";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "TechStore - High-Tech & Innovation",
  description: "Découvrez les meilleurs produits technologiques au meilleur prix.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-slate-50 text-slate-900 min-h-screen flex flex-col justify-between">
        <div>
          <Header />
          <NavBar />
          <main className="max-w-7xl mx-auto p-6 w-full">
            {children}
          </main>
        </div>
        <Footer />
      </body>
    </html>
  );
}
