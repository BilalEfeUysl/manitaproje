# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

## Caveman Mode (Token Tasarrufu)

Bu proje küçük ve tek dosyalı. Gereksiz açıklama yapma. Kodu oku, değişikliği yap, bitir. Onay sormadan önce kodu yaz. Uzun analiz yapma.

---

## Commands

```bash
npm run dev       # Geliştirme sunucusu başlat (localhost:5173)
npm run build     # Production build → dist/
npm run lint      # ESLint kontrolü
npm run preview   # Build önizlemesi
```

Test altyapısı yok.

## Architecture

Tek sayfa uygulama. `App.jsx` → `activeTab` state'i ile 4 bileşenden birini render eder.

```
src/
  App.jsx                  # Tab router + audio kontrolü + nav bar
  components/
    LoveCounter.jsx        # Gerçek zamanlı sayaç (startDate hardcoded, her saniye güncellenir)
    Timeline.jsx           # src/assets/memories/*.jpeg → tarih sıralı fotoğraf akışı
    SecretNote.jsx         # Şifreli mektup (CORRECT_PASSWORD hardcoded)
    Quiz.jsx               # Seçenek tabanlı chatbot (tüm içerik DATABASE objesinde)
```

**App.jsx:** 400×800px telefon çerçevesi içinde çalışır. `mainRef` scroll'u yönetir. `audioRef` `/music.mp3`'ü çalar.

**Timeline.jsx:** `import.meta.glob` ile `src/assets/memories/` klasöründeki tüm jpeg'leri toplar. Dosya adı formatı `YYYY-MM-DD.jpeg` veya `YYYY-MM-DD (N).jpeg` olmalı — görüntülenen tarih dosya adından türetilir.

**LoveCounter.jsx:** `startDate` `new Date(2022, 7, 3, 18, 0)` olarak hardcoded (3 Ağustos 2022). Değiştirilmesi gerekirse bu satırı güncelle.

**SecretNote.jsx:** `CORRECT_PASSWORD = "bh03072022"` hardcoded. Not içeriği `NOTE_CONTENT` değişkeninde HTML string olarak tutuluyor.

**Quiz.jsx:** `DATABASE` objesi tüm mesaj kategorilerini ve yanıt havuzlarını içeriyor. Yeni kategori eklemek için `introduction.options`'a bir seçenek ve `DATABASE`'e karşılık gelen bir nesne ekle.

## Styling

- Tailwind CSS v3 + PostCSS
- Fontlar: `Quicksand` (genel), `Great Vibes` (başlıklar/imza) — Google Fonts CDN'den `index.html`'de yükleniyor
- Renk paleti: `red-500` ana renk, `pink-*` aksanlar, beyaz arka plan
- `rolldown-vite` kullanılıyor (standart vite yerine) — paket adı farklı ama komutlar aynı

## Fotoğraf Ekleme

`src/assets/memories/` klasörüne `YYYY-MM-DD.jpeg` formatında dosya at. Birden fazla fotoğraf aynı tarihe aitse `YYYY-MM-DD (2).jpeg`, `YYYY-MM-DD (3).jpeg` şeklinde adlandır. Build sırasında otomatik dahil edilir.
