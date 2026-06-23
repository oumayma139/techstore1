
"use client";

import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

// Définition du schéma de validation Yup avec toutes les contraintes demandées
const schemaInscription = yup.object({
  nom: yup
    .string()
    .min(5, "Le nom doit comporter au moins 5 caractères")
    .required("Le nom est obligatoire"),
  cin: yup
    .string()
    .matches(/^\d{8}$/, "Le CIN doit contenir exactement 8 chiffres")
    .required("Le CIN est obligatoire"),
  email: yup
    .string()
    .email("Veuillez saisir une adresse email valide")
    .required("L'email est obligatoire"),
  password: yup
    .string()
    .min(6, "Le mot de passe doit comporter au moins 6 caractères")
    .required("Le mot de passe est obligatoire"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password'), null], "La confirmation doit être identique au mot de passe")
    .required("La confirmation est obligatoire"),
  conditions: yup
    .boolean()
    .oneOf([true], "Vous devez obligatoirement accepter les conditions")
    .required()
}).required();

export default function InscriptionForm() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(schemaInscription)
  });

  const onSubmit = (data) => {
    // Message d'alerte lors de la validation
    alert("Inscription validée avec succès !");
    reset(); // Réinitialise le formulaire après validation
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        
        {/* Champ Nom */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Nom :</label>
          <input 
            type="text" 
            {...register("nom")} 
            className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-cyan-400 focus:outline-none" 
          />
          <p className="text-red-500 text-xs mt-1 font-medium">{errors.nom?.message}</p>
        </div>

        {/* Champ CIN */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">CIN :</label>
          <input 
            type="text" 
            {...register("cin")} 
            className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-cyan-400 focus:outline-none" 
          />
          <p className="text-red-500 text-xs mt-1 font-medium">{errors.cin?.message}</p>
        </div>

        {/* Champ Email */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Email :</label>
          <input 
            type="text" 
            {...register("email")} 
            className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-cyan-400 focus:outline-none" 
          />
          <p className="text-red-500 text-xs mt-1 font-medium">{errors.email?.message}</p>
        </div>

        {/* Champ Mot de passe */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Mot de passe :</label>
          <input 
            type="password" 
            {...register("password")} 
            className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-cyan-400 focus:outline-none" 
          />
          <p className="text-red-500 text-xs mt-1 font-medium">{errors.password?.message}</p>
        </div>

        {/* Champ Confirmation du mot de passe */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Confirmation du mot de passe :</label>
          <input 
            type="password" 
            {...register("confirmPassword")} 
            className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-cyan-400 focus:outline-none" 
          />
          <p className="text-red-500 text-xs mt-1 font-medium">{errors.confirmPassword?.message}</p>
        </div>

        {/* Case à cocher Conditions obligatoires */}
        <div className="pt-2">
          <div className="flex items-start gap-2">
            <input 
              type="checkbox" 
              id="conditions"
              {...register("conditions")} 
              className="mt-1 h-4 w-4 rounded border-slate-300 text-cyan-500 focus:ring-cyan-400" 
            />
            <label htmlFor="conditions" className="text-sm text-slate-600 select-none">
              J'accepte les conditions générales d'utilisation
            </label>
          </div>
          <p className="text-red-500 text-xs mt-1 font-medium">{errors.conditions?.message}</p>
        </div>

        {/* Bouton de soumission */}
        <button 
          type="submit" 
          className="w-full bg-cyan-500 text-slate-900 font-bold p-3 rounded-lg mt-4 hover:bg-cyan-600 transition-colors shadow-sm"
        >
          S'inscrire
        </button>
      </form>
    </div>
  );
}