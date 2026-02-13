import React, { useState, useEffect } from 'react';

function LoveCounter() {
  // --- TARİH AYARI ---
  // Burayı kendi tarihine göre düzenle (YIL, AY-1, GÜN, SAAT, DK)
  // Örn: Şubat ayı için 1 yazıyoruz.
  const startDate = new Date(2022, 7, 3, 18, 0); 

  // HESAPLAMA FONKSİYONU (Dışarı aldık ki hemen çalışsın)
  const calculateTime = () => {
    const now = new Date();
    
    let years = now.getFullYear() - startDate.getFullYear();
    let months = now.getMonth() - startDate.getMonth();
    let days = now.getDate() - startDate.getDate();
    let hours = now.getHours() - startDate.getHours();
    let minutes = now.getMinutes() - startDate.getMinutes();
    let seconds = now.getSeconds() - startDate.getSeconds();

    if (seconds < 0) { seconds += 60; minutes--; }
    if (minutes < 0) { minutes += 60; hours--; }
    if (hours < 0) { hours += 24; days--; }
    if (days < 0) {
      const previousMonth = new Date(now.getFullYear(), now.getMonth(), 0);
      days += previousMonth.getDate();
      months--;
    }
    if (months < 0) { months += 12; years--; }

    return { years, months, days, hours, minutes, seconds };
  };

  // BAŞLANGIÇ DEĞERİ: 0 yerine direkt fonksiyonu çalıştırıyoruz
  // Bu sayede sayfa açılır açılmaz gerçek değerler geliyor.
  const [timeElapsed, setTimeElapsed] = useState(() => calculateTime());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeElapsed(calculateTime());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="text-center space-y-4 mb-4 px-4 w-full">
      <h2 className="text-xl text-gray-700 font-['Great_Vibes']">Seninle geçen...</h2>
      
      {/* 1. KISIM: ANA ZAMAN (Büyük ve Net) */}
      <div className="flex justify-center items-center gap-2 sm:gap-4 py-4 border-y border-pink-100 bg-pink-50/50 rounded-xl w-full">
        
        {/* YIL */}
        <div className="flex flex-col min-w-[60px]">
          <span className="text-2xl sm:text-3xl font-bold text-red-500 font-['Quicksand']">
            {timeElapsed.years}
          </span>
          <span className="text-[10px] text-gray-400 uppercase tracking-widest">Yıl</span>
        </div>

        {/* Ayırıcı */}
        <span className="text-pink-300 text-xl">•</span>

        {/* AY */}
        <div className="flex flex-col min-w-[60px]">
          <span className="text-2xl sm:text-3xl font-bold text-red-500 font-['Quicksand']">
            {timeElapsed.months}
          </span>
          <span className="text-[10px] text-gray-400 uppercase tracking-widest">Ay</span>
        </div>

        {/* Ayırıcı */}
        <span className="text-pink-300 text-xl">•</span>

        {/* GÜN */}
        <div className="flex flex-col min-w-[60px]">
          <span className="text-2xl sm:text-3xl font-bold text-red-500 font-['Quicksand']">
            {timeElapsed.days}
          </span>
          <span className="text-[10px] text-gray-400 uppercase tracking-widest">Gün</span>
        </div>

      </div>

      {/* 2. KISIM: DETAY ZAMAN (Küçük ve Zarif) */}
      <div className="text-xs text-gray-400 font-mono tracking-wide tabular-nums">
        {timeElapsed.hours} saat, {timeElapsed.minutes} dakika, {timeElapsed.seconds} saniye
        <span className="animate-pulse ml-2">❤️</span>
      </div>

    </div>
  );
}

export default LoveCounter;