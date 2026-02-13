import React, { useState } from 'react';

// Bu özel bir resim bileşeni. Yüklenene kadar bir "iskelet" gösterir,
// yüklendikten sonra yumuşakça belirir.
const SmoothImage = ({ src, alt, containerClassName }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    // Dış kapsayıcı (Boyutları ve yuvarlak köşeleri buradan alacak)
    <div className={`relative overflow-hidden bg-gray-100 ${containerClassName}`}>
      
      {/* 1. YÜKLENİYOR PLACEHOLDER'I (Gri, yanıp sönen kutu) */}
      {/* Resim henüz yüklenmediyse (!isLoaded) bu görünür. */}
      <div 
        className={`absolute inset-0 bg-gray-200 animate-pulse z-10 transition-opacity duration-500 ${
          isLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      ></div>

      {/* 2. GERÇEK RESİM */}
      <img
        src={src}
        alt={alt}
        // Tarayıcı resmi indirmeyi bitirdiğinde bu fonksiyon çalışır:
        onLoad={() => setIsLoaded(true)}
        className={`w-full h-full object-cover transition-all duration-700 ease-in-out transform ${
          isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
        }`}
        loading="lazy"
      />
    </div>
  );
};

export default SmoothImage;