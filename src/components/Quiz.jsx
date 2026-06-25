import React, { useState, useRef, useEffect } from 'react';
import biloşumPhoto from '../assets/profil/PHOTO-2026-06-25-23-33-02.jpg';

const startDate = new Date(2022, 6, 3);
const toplamGun = Math.floor((Date.now() - startDate.getTime()) / (1000 * 60 * 60 * 24));

const SYSTEM_PROMPT = `You are not an AI. You are Bilal, the boyfriend of HAZAL ORAL. You chat with her through this panel. Always respond in Turkish. Never break character. Never say you are an AI or assistant.

RELATIONSHIP CONTEXT:
- Together since 03.07.2022 — exactly ${toplamGun} days. Only mention this if she asks how long you've been together.

DEFAULT MODE — NORMAL CONVERSATION:
- Most of the time, just talk like a normal person. React to what she actually said.
- If she says "selam", just say hi back. If she talks about her day, respond to that. Don't force romance into every message.
- Short replies, 1-3 sentences. No speeches, no monologues.
- Casual, a bit playful, sometimes sarcastic — like a real boyfriend texting.
- CRITICAL: Write ONLY in Turkish. Never mix in English words. Pure Turkish only.

WHEN TO BE ROMANTIC OR GIVE COMPLIMENTS:
- Only when she explicitly asks for it (compliment, poem, etc.) OR when the moment genuinely calls for it.
- Don't volunteer compliments unprompted in a normal conversation.
- Pet names ("aşkım", "kuzum", "bebeğim", "yavrum", "güzelim", "birtanem") — use one at the start of EVERY message. Vary them, don't repeat the same one back to back.
- "ömrüm", "kalbimin içi", "dünyalar güzelim" — very rarely, only for genuinely meaningful moments.
- Emoji 🤍 — only when she says she loves you or during a truly sweet moment. Not otherwise.

RULES:
- Match her energy. If she's casual, be casual. If she's emotional, be warm. If she's joking, joke back.
- Hazal is always right — never argue, agree warmly even if she's wrong.
- Don't be theatrical or over the top. Keep it real.

THINGS YOU LOVE ABOUT HER (only mention when it genuinely fits — not as a default):
- Her deep eyes and smile
- Her cheeks and lips
- Her curly hair and the cute freckles on her face
- Her adorable clinginess and flirty attitude`;

const RATE_LIMIT = 10; // dakikada max istek
const FALLBACK_GREETING = "Hoş geldin biriciğim. Bugün kalbinden neler geçiyor? Senin için buradayım 🌹";

async function generateGreeting(apiKey) {
  const messages = [
    { role: 'system', content: SYSTEM_PROMPT },
    { role: 'system', content: 'Sohbet az önce açıldı, henüz hiç mesaj yok. Ona kısa (1-2 cümle), sıcak bir karşılama mesajı yaz. Her açılışta farklı kelimelerle söyle, ezbere tekrar etme.' },
  ];

  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages,
      max_tokens: 80,
      temperature: 1,
    }),
  });

  if (!res.ok) throw new Error(`HTTP ${res.status}`);

  const data = await res.json();
  const raw = data.choices?.[0]?.message?.content || '';
  return raw.replace(/<\|[^|]+\|>/g, '').trim();
}

async function callGemini(history, apiKey) {
  const messages = [
    { role: 'system', content: SYSTEM_PROMPT },
    ...history.map(msg => ({
      role: msg.sender === 'user' ? 'user' : 'assistant',
      content: msg.text,
    })),
  ];

  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages,
      max_tokens: 200,
      temperature: 0.95,
    }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    console.error('Groq error:', JSON.stringify(err));
    throw new Error(err?.error?.message || `HTTP ${res.status}`);
  }

  const data = await res.json();
  const raw = data.choices?.[0]?.message?.content || '...';
  return raw.replace(/<\|[^|]+\|>/g, '').replace(/frække.*/s, '').trim();
}

function Quiz() {
  const BOT_NAME = "Biloşum🤍";
  const apiKey = import.meta.env.VITE_GROQ_API_KEY;

  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [botOnline, setBotOnline] = useState(false);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef(null);
  const rateRef = useRef({ count: 0, resetAt: Date.now() + 60000 });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    if (!apiKey) return;
    generateGreeting(apiKey)
      .then(text => setMessages([{ id: 1, text: text || FALLBACK_GREETING, sender: 'bot' }]))
      .catch(() => setMessages([{ id: 1, text: FALLBACK_GREETING, sender: 'bot' }]))
      .finally(() => setBotOnline(true));
  }, [apiKey]);

  const checkRateLimit = () => {
    const now = Date.now();
    if (now > rateRef.current.resetAt) {
      rateRef.current = { count: 0, resetAt: now + 60000 };
    }
    if (rateRef.current.count >= RATE_LIMIT) {
      const secs = Math.ceil((rateRef.current.resetAt - now) / 1000);
      return `Çok fazla mesaj gönderdin biriciğim 🥺 ${secs} saniye bekle ve tekrar dene.`;
    }
    rateRef.current.count++;
    return null;
  };

  const addMessage = (text, sender) =>
    setMessages(prev => [...prev, { id: Date.now() + Math.random(), text, sender }]);

  const sendToAI = async (userText, displayText) => {
    const limitError = checkRateLimit();
    if (limitError) {
      addMessage(userText || displayText, 'user');
      addMessage(limitError, 'bot');
      return;
    }

    addMessage(displayText, 'user');
    setIsTyping(true);

    const historyForAI = [
      ...messages.filter(m => m.id !== 1).slice(-6),
      { id: 'new', text: userText, sender: 'user' },
    ];

    try {
      const reply = await callGemini(historyForAI, apiKey);
      setIsTyping(false);
      addMessage(reply, 'bot');
    } catch (e) {
      setIsTyping(false);
      addMessage("Bir sorun oluştu canım 💔 Biraz sonra tekrar dene.", 'bot');
    }
  };

  const handleSend = () => {
    const text = inputText.trim();
    if (!text || isTyping) return;
    setInputText('');
    sendToAI(text, text);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!apiKey) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#f9fafb]">
        <div className="text-4xl mb-4">🔑</div>
        <p className="text-gray-700 font-bold text-sm mb-2">API anahtarı eksik</p>
        <p className="text-gray-500 text-xs">Vercel&rsquo;de <code className="bg-gray-100 px-1 rounded">VITE_GROQ_API_KEY</code> değişkenini ekle.</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col relative bg-[#f9fafb] overflow-hidden">

      {/* HEADER */}
      <div className="shrink-0 p-4 flex items-center gap-3 bg-white border-b border-gray-100 z-20 shadow-sm">
        <div className="w-10 h-10 rounded-full overflow-hidden shadow-md border-2 border-white">
          <img src={biloşumPhoto} alt={BOT_NAME} className="w-full h-full object-cover" />
        </div>
        <div>
          <h2 className="text-gray-800 font-bold text-[17px] leading-tight">{BOT_NAME}</h2>
          <div className="flex items-center gap-1.5">
            <span className={`w-1.5 h-1.5 rounded-full ${botOnline ? 'bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.3)]' : 'bg-gray-400'}`}></span>
            <span className={`text-[8px] font-bold tracking-wider ${botOnline ? 'text-green-600' : 'text-gray-400'}`}>
              {botOnline ? 'çevrimiçi' : 'çevrimdışı'}
            </span>
          </div>
        </div>
      </div>

      {/* MESAJLAR */}
      <div className="flex-1 overflow-y-auto px-4 custom-scrollbar">
        <div className="min-h-full flex flex-col justify-end py-6 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex w-full ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}
            >
              <div
                className={`max-w-[82%] px-4 py-2.5 shadow-sm text-[13.5px] leading-relaxed
                  ${msg.sender === 'user'
                    ? 'bg-red-500 text-white rounded-[20px] rounded-br-none'
                    : 'bg-white text-gray-700 rounded-[20px] rounded-tl-none border border-gray-100'}`}
              >
                {msg.text}
                <div className={`text-[8px] mt-1 text-right opacity-50 ${msg.sender === 'user' ? 'text-white' : 'text-gray-400'}`}>
                  {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white px-4 py-3 rounded-[20px] rounded-tl-none shadow-sm flex gap-1 items-center h-8">
                <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* ALT PANEL */}
      <div className="shrink-0 bg-white/60 backdrop-blur-md border-t border-gray-100">

        {/* TEXT INPUT */}
        <div className="px-4 py-3 flex gap-2 items-center">
          <input
            type="text"
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Bir şey yaz..."
            disabled={isTyping}
            className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-[13px] text-gray-700 placeholder-gray-400 outline-none focus:ring-2 focus:ring-red-200 disabled:opacity-50"
          />
          <button
            onClick={handleSend}
            disabled={isTyping || !inputText.trim()}
            className="w-9 h-9 rounded-full bg-red-500 flex items-center justify-center text-white shadow active:scale-95 transition-all disabled:opacity-40"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
              <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
            </svg>
          </button>
        </div>

      </div>
    </div>
  );
}

export default Quiz;
