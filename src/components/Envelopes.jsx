import React, { useState } from 'react';

const envelopes = [
  { id: 1, label: "Özlediğinde", content: "Elini kalbine koy, ben oradayım.", color: "bg-red-100 text-red-600" },
  { id: 2, label: "Üzgünken", content: "Bu da geçecek, senin gülüşün her şeye değer.", color: "bg-blue-100 text-blue-600" },
  { id: 3, label: "Mutluyken", content: "Senin mutluluğun benim yaşam kaynağım!", color: "bg-yellow-100 text-yellow-600" },
  { id: 4, label: "Uyumadan", content: "Rüyalarında buluşmak üzere aşkım.", color: "bg-purple-100 text-purple-600" }
];

function Envelopes() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="h-full flex flex-col justify-center">
      <h2 className="text-xl text-center text-red-400 font-['Great_Vibes'] mb-6">Sana Notlarım Var...</h2>
      <div className="grid grid-cols-2 gap-4">
        {envelopes.map((env) => (
          <button
            key={env.id}
            onClick={() => setSelected(env)}
            className={`${env.color} p-6 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col items-center gap-2 aspect-square justify-center border-2 border-white`}
          >
            <span className="text-4xl">💌</span>
            <span className="text-sm font-bold font-['Quicksand']">{env.label}</span>
          </button>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 bg-black/60 z-[60] flex items-center justify-center p-6 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl p-6 w-full max-w-sm text-center shadow-2xl animate-pop-in relative">
            <button onClick={() => setSelected(null)} className="absolute top-4 right-4 text-gray-300 hover:text-gray-500">✕</button>
            <div className="text-5xl mb-4">🥰</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">{selected.label}</h3>
            <p className="text-gray-600 font-handwriting italic text-lg leading-relaxed">"{selected.content}"</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Envelopes;