import React, { useState } from 'react';

// Basit bir hash fonksiyonu (djb2). Şifreyi kod içinde düz metin olarak tutmamak için kullanılır.
function hashString(str) {
  let hash = 5381;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 33) ^ str.charCodeAt(i);
  }
  return (hash >>> 0).toString(16);
}

function SecretNote() {
  const CORRECT_PASSWORD_HASH = "4505a5c9";
  const NOTE_TITLE = "Sevgilim...";
  const NOTE_CONTENT = `
    Seninle geçirdiğim her an, hayatımın en değerli hazinesi.
    <br/><br/>
    Bazen kelimeler yetersiz kalıyor ama bilmeni isterim ki; sen benim sadece sevgilim değil, en yakın arkadaşım, sırdaşım ve yol arkadaşımsın.
    <br/><br/>
    Bu siteyi, anılarımızın sonsuza kadar yaşaması için yaptım. Belki kodlardan ibaret ama her satırında seni düşünerek yazdım.
    <br/><br/>
    İyi ki varsın, iyi ki benimlesin. Seni çok seviyorum. ❤️
  `;

  const [password, setPassword] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [error, setError] = useState(false);

  const handleUnlock = (e) => {
    e.preventDefault();
    if (hashString(password.trim()) === CORRECT_PASSWORD_HASH) {
      setIsUnlocked(true);
      setError(false);
    } else {
      setError(true);
      setPassword("");
      setTimeout(() => setError(false), 500);
    }
  };

  return (
    // DÜZELTİLDİ: justify-center ile birlikte h-full kullanarak tam merkezleme sağladık.
    // pt-4 ve pb-4 ile Header/Navbar dengesini koruduk.
    <div className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden px-6">
      
      {!isUnlocked ? (
        // KİLİT EKRANI (Daha belirgin ve ortalanmış)
        <div className="relative z-10 w-full max-w-sm animate-fade-in">
          <div className="bg-white/80 backdrop-blur-xl border border-white/60 p-8 rounded-3xl shadow-2xl text-center relative">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-pink-200">
              <span className="text-4xl">🔐</span>
            </div>
            <h2 className="text-3xl font-['Great_Vibes'] text-gray-800 mb-2 drop-shadow-sm">Sana Özel</h2>
            <p className="text-xs text-gray-500 mb-8 font-bold tracking-widest uppercase">Lütfen şifreyi gir</p>

            <form onSubmit={handleUnlock} className="space-y-4">
              <div className={`relative transition-transform duration-200 ${error ? 'animate-shake' : ''}`}>
                <input 
                  type="password"
                  placeholder="• • • • • • • •"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-4 rounded-2xl border-2 border-pink-200 bg-white focus:outline-none focus:border-pink-500 text-center text-gray-800 tracking-[0.5em] placeholder:tracking-normal transition-all font-bold shadow-inner placeholder:text-gray-300"
                />
              </div>
              <button 
                type="submit"
                className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white p-4 rounded-2xl font-bold shadow-lg shadow-pink-500/30 active:scale-95 transition-transform hover:shadow-pink-500/50"
              >
                Mektubu Aç 💌
              </button>
            </form>

            {error && (
               <p className="text-xs text-red-500 font-bold mt-4 animate-fade-in bg-red-50 py-2 px-4 rounded-full inline-block border border-red-100">
                 Yanlış şifre sevgilim 😔
               </p>
            )}
          </div>
        </div>
      ) : (
        // AÇIK MEKTUP EKRANI
        <div className="relative z-10 w-full h-full overflow-y-auto animate-fade-in custom-scrollbar pt-6 pb-10">
          <div className="bg-[#fffdf7] p-8 rounded-2xl shadow-2xl border border-orange-50 relative min-h-[500px] mx-auto max-w-md mt-4">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-32 h-8 bg-pink-100/90 rotate-1 shadow-sm border border-white/50"></div>
            <h2 className="text-4xl font-['Great_Vibes'] text-rose-500 mb-8 text-center mt-4 drop-shadow-sm">
              {NOTE_TITLE}
            </h2>
            <div 
              className="text-gray-800 font-['Quicksand'] text-sm leading-8 tracking-wide text-justify font-medium"
              dangerouslySetInnerHTML={{ __html: NOTE_CONTENT }}
            />
            <div className="mt-16 text-right border-t border-gray-200 pt-4">
              <span className="font-['Great_Vibes'] text-2xl text-gray-500 block mb-1">Sonsuza dek...</span>
              <span className="font-bold text-gray-700 text-sm tracking-widest uppercase">B & H</span>
            </div>
          </div>
          <button 
            onClick={() => setIsUnlocked(false)}
            className="mt-6 mb-8 text-xs text-white/80 w-full text-center hover:text-white transition-colors flex items-center justify-center gap-2 bg-black/20 py-2 rounded-full backdrop-blur-sm mx-auto max-w-[150px]"
          >
            <span>🔒</span> Tekrar Kilitle
          </button>
        </div>
      )}
      
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.3s ease-in-out;
        }
      `}</style>
    </div>
  );
}
export default SecretNote;