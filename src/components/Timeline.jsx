import React, { useState } from 'react';

// --------------------------------------------------------
// SABİT FOTOĞRAF BİLEŞENİ (Yanıp Sönme Yapmaz)
// --------------------------------------------------------
const PhotoItem = ({ src }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    // min-h-[250px] ve bg-gray-200 değerlerini sadece resim yüklenene kadar aktif tutuyoruz
    <div className={`w-full overflow-hidden rounded-xl border border-gray-100 relative transition-all duration-500 ${
      !isLoaded ? 'bg-gray-200 min-h-[250px]' : 'bg-transparent'
    }`}>
      
      {/* Gerçek Resim */}
      <img
        src={src}
        alt="Memory"
        loading="lazy"
        onLoad={() => setIsLoaded(true)}
        // Resim yüklendiğinde opacity 0'dan 100'e çıkar
        // object-cover yerine h-auto block kullanarak resmin kendi oranını korumasını sağlıyoruz
        className={`w-full h-auto block transition-opacity duration-1000 ease-in-out ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};
// --------------------------------------------------------
// ANA TIMELINE
// --------------------------------------------------------
const imagesObj = import.meta.glob('../assets/memories/*.{jpg,jpeg,png,webp}', { eager: true });

const memories = Object.keys(imagesObj).map((path) => {
  const fileName = path.split('/').pop();
  const datePart = fileName.substring(0, 10);
  const displayDate = datePart.split('-').reverse().join('.');

  return {
    id: path,
    rawName: fileName, 
    displayDate: displayDate, 
    image: imagesObj[path].default
  };
}).sort((a, b) => {
  return a.rawName.localeCompare(b.rawName); 
});

function Timeline() {
  if (memories.length === 0) {
    return (
      <div className="text-center text-gray-400 py-10">
        <p>Henüz fotoğraf yok.</p>
        <p className="text-xs">İsimleri YIL-AY-GÜN.jpg yapıp klasöre atın.</p>
      </div>
    );
  }

  return (
    <div className="relative px-4 pb-12 mt-6">
      
      {/* Dikey Çizgi */}
      <div className="absolute left-5 top-2 bottom-0 w-0.5 bg-gray-200"></div>

      <div className="space-y-10">
        {memories.map((item) => (
          <div key={item.id} className="relative pl-12 group">
            
            {/* Kalp İkonu */}
            <div className="absolute left-1 top-0 w-8 h-8 bg-pink-500 rounded-full border-4 border-white flex items-center justify-center z-20 shadow-md">
              <span className="text-[10px] text-white pt-[1px]">❤️</span>
            </div>

            {/* Yatay Çizgi */}
            <div className="absolute left-8 top-4 w-4 h-0.5 bg-gray-300 z-0"></div>

            {/* İçerik */}
            <div className="flex flex-col">
              
              {/* Tarih */}
              <div className="h-8 flex items-center mb-1">
                <span className="text-xs font-bold text-gray-400 font-['Quicksand'] tracking-widest pl-2">
                  {item.displayDate}
                </span>
              </div>

              {/* FOTOĞRAF (Basit Bileşen) */}
              <PhotoItem src={item.image} />

            </div>
          </div>
        ))}
      </div>

      {/* Alt Süs */}
      <div className="relative pl-12 pt-8 pb-4">
         <div className="absolute left-3 top-0 h-full w-0.5 bg-gradient-to-b from-gray-200 to-transparent"></div>
         <div className="flex flex-col items-center justify-center gap-2 p-6 bg-pink-50 rounded-2xl border border-pink-100 text-center">
            <span className="text-3xl text-pink-400">∞</span>
            <p className="text-sm font-['Great_Vibes'] text-gray-600 text-xl">
              Ve hikayemiz sonsuza dek devam edecek...
            </p>
         </div>
      </div>
      
    </div>
  );
}

export default Timeline;