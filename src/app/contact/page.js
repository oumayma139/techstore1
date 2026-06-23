"use client";
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const schemaContact = yup.object({
  name: yup.string().min(4, "Minimum 4 caractères").required("Le nom est obligatoire"),
  email: yup.string().email("Email invalide").required("L'email est obligatoire"),
  telephone: yup.string().matches(/^\d{8}$/, "Le téléphone doit contenir exactement 8 chiffres").required("Requis"),
  message: yup.string().max(30, "Maximum 30 caractères").required("Message requis"),
}).required();

export default function ContactPage() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(schemaContact)
  });

  const onSubmit = (data) => {
    alert("Message envoyé avec succès !");
    reset();
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-8">
      {/* Colonne 1: Formulaire */}
      <div className="bg-white p-6 rounded-xl shadow border border-slate-100">
        <h3 className="text-2xl font-bold mb-4">Envoyez-nous un message</h3>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Nom :</label>
            <input type="text" {...register("name")} className="w-full p-2 border rounded" />
            <p className="text-red-500 text-xs mt-1">{errors.name?.message}</p>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email :</label>
            <input type="text" {...register("email")} className="w-full p-2 border rounded" />
            <p className="text-red-500 text-xs mt-1">{errors.email?.message}</p>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Téléphone :</label>
            <input type="text" {...register("telephone")} className="w-full p-2 border rounded" />
            <p className="text-red-500 text-xs mt-1">{errors.telephone?.message}</p>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Message (max 30 chars) :</label>
            <textarea {...register("message")} className="w-full p-2 border rounded h-24" />
            <p className="text-red-500 text-xs mt-1">{errors.message?.message}</p>
          </div>
          <button type="submit" className="w-full bg-slate-900 text-white font-bold p-3 rounded hover:bg-slate-800">
            Envoyer
          </button>
        </form>
      </div>

      {/* Colonne 2: Infos fictives */}
      <div className="bg-slate-100 p-6 rounded-xl flex flex-col justify-center">
        <h3 className="text-2xl font-bold mb-4">Informations de contact</h3>
        <p className="text-slate-700 mb-2"><strong>Adresse :</strong> Avenue Habib Bourguiba, Tozeur, Tunisie</p>
        <p className="text-slate-700 mb-2"><strong>Téléphone :</strong> +216 76 123 456</p>
        <p className="text-slate-700 mb-2"><strong>Email :</strong> contact@techstore.tn</p>
      </div>
    </div>
  );
}