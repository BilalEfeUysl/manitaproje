import React from 'react';

function Welcome({ onStart }) {
  return (
    // Arka plan: Beyazdan pembeye hafif geçiş
    <div className="flex flex-col items-center justify-center h-full text-center space-y-8 p-6 bg-gradient-to-b from-white via-pink-50 to-pink-100 animate-fade-in relative z-20">
      
      {/* Kalp Animasyonu */}
      <div className="relative">
        <div className="text-8xl animate-bounce drop-shadow-md">
          🎁
        </div>
        <div className="absolute -top-4 -right-4 text-4xl animate-pulse delay-75 text-red-500">
          ❤️
        </div>
        <div className="absolute -bottom-2 -left-4 text-3xl animate-pulse delay-150 text-pink-500">
          ❤️
        </div>
      </div>

      <div className="space-y-2">
        {/* Yazılar artık Koyu Gri ve Kırmızı */}
        <h1 className="text-4xl font-bold text-red-500 font-['Great_Vibes']">
          Sana Özel...
        </h1>
        <p className="text-gray-600 text-lg font-medium">
          Küçük bir sürprizim var.
        </p>
      </div>

      {/* Buton: Kırmızı/Pembe Gradyan */}
      <button 
        onClick={onStart}
        className="group relative px-8 py-4 bg-gradient-to-r from-red-400 to-pink-500 text-white font-bold rounded-full shadow-lg shadow-pink-200 overflow-hidden transition-transform transform active:scale-95 hover:scale-105"
      >
        <span className="relative z-10 flex items-center gap-2">
          Paketi Aç <span className="text-xl">✨</span>
        </span>
      </button>

      <p className="text-xs text-gray-400 absolute bottom-8">
        (Sesini açmayı unutma 🎵)
      </p>
    </div>
  );
}

export default Welcome;