// src/app/inscription/page.js
import InscriptionForm from "@/components/InscriptionForm";

export default function InscriptionPage() {
  return (
    <div className="max-w-md mx-auto my-8">
      {/* Titre de la page */}
      <h2 className="text-3xl font-extrabold text-slate-900 mb-6 text-center">
        Créer un compte TechStore
      </h2>
      
      {/* Intégration du composant InscriptionForm */}
      <InscriptionForm />
    </div>
  );
}