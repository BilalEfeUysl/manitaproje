import React, { useState, useRef, useEffect } from 'react';

function Quiz() {
  const BOT_NAME = "Aşk Asistanı 🤖";
  
  const DATABASE = {
    // --- ANA MENÜ ---
    introduction: {
      text: "Hoş geldin biriciğim. Bugün kalbinden neler geçiyor? Senin için buradayım, neyi paylaşmak istersin?",
      options: [
        { label: "Neden Ben? ❤️", action: "why_you", icon: "💎" },
        { label: "Bana İltifat Et ✨", action: "compliments", icon: "💅" },
        { label: "Moralim Bozuk 🥺", action: "support", icon: "🧸" },
        { label: "Gelecek Hayalleri 🏡", action: "future", icon: "✨" },
        { label: "Bir Söz/Şiir Oku 🖋️", action: "poetic", icon: "🌹" }
      ]
    },

    // --- GENİŞ CEVAP HAVUZLARI ---
    why_you: {
      responses: [
        "Seni seviyorum çünkü en kötü günümde bile sadece sesinle dünyamı aydınlatabiliyorsun.",
        "Seni seviyorum çünkü sen sadece sevgilim değil, en iyi dert ortağımsın.",
        "Seni seviyorum çünkü gülüşün, hayatın tüm karmaşasına değecek kadar güzel.",
        "Seni seviyorum çünkü seninle sessizce oturmak bile, başkalarıyla eğlenmekten daha huzurlu.",
        "Seni seviyorum çünkü her baktığımda kendimin en iyi halini senin gözlerinde görüyorum.",
        "Seni seviyorum çünkü kalbinin nezaketi bu dünyadaki her şeyden daha değerli.",
        "Seni seviyorum çünkü seninle geçen en sıradan anlar bile benim için birer anıya dönüşüyor.",
        "Seni seviyorum çünkü bana 'evdeyim' hissini veren tek yer senin yanın.",
        "Seni seviyorum çünkü seninleyken maske takmama gerek kalmıyor, olduğum gibi davranabiliyorum.",
        "Seni seviyorum çünkü dünyadaki tüm zorluklara karşı seninle bir takım olmak en büyük şansım."
      ],
      backLabel: "Başka bir neden? 🥰"
    },

    compliments: {
      responses: [
        "Bugün aynaya baktın mı bilmiyorum ama yine harika görünüyorsun. Gözlerin ışık saçıyor! ✨",
        "Zekana ve olaylara bakış açına hayranım. Sen sadece kalbi değil, ruhu da güzel birisin.",
        "Sesin, benim dünyamdaki en huzurlu melodi. Konuşurken seni saatlerce dinleyebilirim.",
        "Senin gibi birine sahip olduğum için dünyanın en şanslı insanı olduğumu biliyor musun?",
        "Gülüşün o kadar bulaşıcı ki, seni düşününce bile kendimi gülümserken buluyorum.",
        "Senin enerjin girdiğin her yeri aydınlatıyor, etrafındaki herkesi daha iyi biri yapıyorsun.",
        "Tarzın, duruşun ve zarafetin... Her halinle hayran bırakıyorsun beni.",
        "Dünyadaki en güzel manzara bile senin bir bakışının yerini tutamaz.",
        "Kalbinin güzelliği yüzüne o kadar yansımış ki, parlıyorsun adeta.",
        "Seninleyken zamanın nasıl geçtiğini anlamıyorum çünkü varlığın büyülü gibi."
      ],
      backLabel: "Bir tane daha! 😊"
    },

    support: {
      responses: [
        "Derin bir nefes al... Ben yanındayım. Ne olursa olsun, bu fırtınanın geçmesini beraber bekleyeceğiz.",
        "Bugün yorulmuş olabilirsin ama unutma ki sen tanıdığım en güçlü insansın. Başını omuzuma yasla.",
        "Herkes ve her şey seni üzmüş olabilir ama ben senin sığındığın liman olmaya devam edeceğim.",
        "Canın neye sıkkınsa anlatmak zorunda değilsin, sadece burada olduğumu bilmen yeterli.",
        "Unutma ki senin üzüntün benim üzüntüm, gel beraber dağıtalım bu bulutları.",
        "Bazen her şey üst üste gelir ama seninle aşamayacağımız hiçbir engel yok sevgilim.",
        "Kendine çok yüklenme, sen elinden gelenin en iyisini yaptın. Ben seninle gurur duyuyorum.",
        "Hadi her şeyi bir anlığına unutalım, ben buradayım ve senin için en iyisini istiyorum.",
        "Gözlerini kapat ve sadece sesimi/varlığımı hisset. Seni hiçbir şeyin incitmesine izin vermeyeceğim.",
        "Yarın yepyeni bir gün ve ben her adımında senin elini tutuyor olacağım."
      ],
      backLabel: "Huzur buldum... 🕊️"
    },

    future: {
      responses: [
        "İleride, pazar sabahları seninle aynı evde uyanıp beraber kahvaltı hazırladığımız günleri hayal ediyorum.",
        "Yaşlandığımızda bile el ele tutuşup 'ne güzel yollardan geçtik' diyeceğimizden eminim.",
        "Gelecekte bizi; kendi kurduğumuz dünyada, çok mutlu ve huzurlu bir şekilde görüyorum.",
        "Seninle görmek istediğim çok şehir, yürümek istediğim çok yol var sevgilim.",
        "Gelecek planlarımın tam merkezinde sen varsın, gerisi sadece detay.",
        "Buruş buruş olduğumuzda bile sana ilk günkü aşkla bakacağıma söz veriyorum.",
        "Çocuklarımıza bu siteyi gösterip aşkımızı anlatacağımız günler gelecek.",
        "Seninle yaşlanmak, hayattaki en büyük başarı hikayem olacak.",
        "Kuracağımız o sıcak yuvada sadece huzur ve senin gülüşlerin olacak.",
        "Hayatın tüm mevsimlerini seninle el ele geçirmek istiyorum."
      ],
      backLabel: "Amin! 🙏"
    },

    poetic: {
      responses: [
        "'Seni sevmek, gökyüzüne bakmak gibi... Uçsuz bucaksız ve her anı bir mucize.'",
        "'Dünyanın tüm çiçeklerini toplasam, senin tek bir gülüşünün kokusunu vermez.'",
        "'Sen benim hayatımdaki en güzel şiirsin; her dizesini ezbere bildiğim.'",
        "'Gözlerin diyorum, içine kainatı sığdırdığım tek boşluk.'",
        "'Seninle el ele olmak, cennetin yeryüzündeki izdüşümüdür.'",
        "'Bir bakışınla bin kış biter kalbimde, sen benim bitmeyen baharımsın.'",
        "'Seni düşünmek bir şarkıya başlamak gibi, hiç bitmesini istemiyorum.'",
        "'Kalbim seninle öyle dolu ki, başka hiçbir şeye yer kalmadı.'",
        "'Seninle geçen her an, ömrüme eklenen birer hediye.'",
        "'Aşkın, ruhuma dokunan en zarif nakış.'"
      ],
      backLabel: "Yine fısılda... 📖"
    }
  };

  const [messages, setMessages] = useState([
    { id: 1, text: DATABASE.introduction.text, sender: 'bot' }
  ]);
  const [currentOptions, setCurrentOptions] = useState(DATABASE.introduction.options);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleOptionClick = (option) => {
    addMessage(option.label, 'user');
    setCurrentOptions([]);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      
      if (option.action === 'reset') {
        addMessage("Seninle konuşmak harika. Başka ne yapmamı istersin sevgilim?", 'bot');
        setCurrentOptions(DATABASE.introduction.options);
      } 
      else if (DATABASE[option.action]) {
        const responses = DATABASE[option.action].responses;
        const randomMsg = responses[Math.floor(Math.random() * responses.length)];
        addMessage(randomMsg, 'bot');
        
        setTimeout(() => {
          setCurrentOptions([
            { label: DATABASE[option.action].backLabel || "Tekrar Söyle", action: option.action, icon: "🔄" },
            { label: "Ana Menüye Dön", action: 'reset', icon: "🏠" }
          ]);
        }, 800);
      }
    }, 1200);
  };

  const addMessage = (text, sender) => {
    setMessages(prev => [...prev, { id: Date.now(), text, sender }]);
  };

  return (
    <div className="w-full h-full flex flex-col relative bg-[#f9fafb] overflow-hidden">
      
      {/* ÜST PANEL */}
      <div className="shrink-0 p-4 flex items-center gap-3 bg-white border-b border-gray-100 z-20 shadow-sm">
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-pink-500 to-red-500 flex items-center justify-center text-white text-xl shadow-md border-2 border-white">
          🤖
        </div>
        <div>
          <h2 className="text-gray-800 font-bold text-[14px] leading-tight">{BOT_NAME}</h2>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.3)]"></span>
            <span className="text-[10px] text-green-600 font-bold uppercase tracking-wider">Çevrimiçi</span>
          </div>
        </div>
      </div>

      {/* MESAJ ALANI */}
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
                   {new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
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

      {/* MODERN HIZLI YANIT PANELİ */}
      <div className="shrink-0 p-4 pb-2 bg-white/60 backdrop-blur-md border-t border-gray-100">
        <div className="flex flex-wrap gap-2 justify-center max-h-[220px] overflow-y-auto custom-scrollbar pb-2">
          {currentOptions.map((opt, index) => (
            <button
              key={index}
              onClick={() => !isTyping && handleOptionClick(opt)}
              disabled={isTyping}
              className="flex items-center gap-2 px-4 py-2.5 bg-white border border-red-100 text-red-500 rounded-full text-[12px] font-bold shadow-sm active:scale-95 transition-all hover:bg-red-500 hover:text-white hover:border-red-500"
            >
              <span>{opt.icon}</span>
              <span>{opt.label}</span>
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}

export default Quiz;