// 🚀 RAYAN PROD — VERSION FINALE PROPRE (VERCEL READY)
// ⚠️ Ce fichier = src/App.jsx
// Projet Vite requis (voir en bas pour structure)

import React, { useState } from "react";
import { motion } from "framer-motion";

const formations = [
  {
    title: "Montage Vidéo Débutant",
    price: "49€",
    desc: "Apprends les bases du montage vidéo professionnel.",
  },
  {
    title: "Audio Pro",
    price: "79€",
    desc: "Mixage et mastering pour un son professionnel.",
  },
  {
    title: "Création de contenu",
    price: "99€",
    desc: "YouTube, TikTok et Instagram comme un pro.",
  },
];

export default function App() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-slate-800 text-white">

      {/* HEADER */}
      <header className="flex justify-between items-center px-6 py-5 max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold">Rayan Prod</h1>
      </header>

      {/* HERO */}
      <section className="text-center py-24 px-6">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold"
        >
          Apprends l’audiovisuel comme un pro
        </motion.h1>
        <p className="mt-6 text-slate-300">
          Forme-toi aux métiers de la vidéo, du son et du contenu digital.
        </p>
      </section>

      {/* FORMATIONS */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-6">
        {formations.map((f, i) => (
          <div
            key={i}
            onClick={() => setSelected(f)}
            className="cursor-pointer bg-slate-900 border border-slate-700 rounded-xl p-6 hover:scale-[1.02] transition"
          >
            <h2 className="text-xl font-bold">{f.title}</h2>
            <p className="text-slate-400 mt-2">{f.desc}</p>
            <p className="mt-4 font-bold text-lg">{f.price}</p>
            <button className="mt-4 w-full bg-white text-black py-2 rounded">
              Voir
            </button>
          </div>
        ))}
      </section>

      {/* MODAL */}
      {selected && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-6">
          <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 max-w-md w-full">
            <h2 className="text-xl font-bold">{selected.title}</h2>
            <p className="mt-2 text-slate-300">{selected.desc}</p>
            <p className="mt-4 font-bold">Prix : {selected.price}</p>

            <button
              onClick={() => setSelected(null)}
              className="mt-6 w-full bg-white text-black py-2 rounded"
            >
              Fermer
            </button>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="text-center py-10 text-slate-500 text-sm">
        © {new Date().getFullYear()} Rayan Prod — Tous droits réservés.
      </footer>
    </div>
  );
}

/*
====================================================
⚠️ IMPORTANT (OBLIGATOIRE POUR VERCEL)
====================================================

Tu dois avoir ce projet :

rayan-prod/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    └── App.jsx  ← CE FICHIER

Build command : npm run build
Output : dist
Framework : Vite
====================================================
*/