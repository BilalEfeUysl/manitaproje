import React, { useState, useRef, useEffect } from 'react';
import LoveCounter from './components/LoveCounter';
import Timeline from './components/Timeline';
import Quiz from './components/Quiz';
import SecretNote from './components/SecretNote';

function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [isAtTop, setIsAtTop] = useState(true);
  const [isAtBottom, setIsAtBottom] = useState(false);

  const audioRef = useRef(null);
  const mainRef = useRef(null); 

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play().catch(e => console.log("Müzik hatası:", e));
        setIsPlaying(true);
      }
    }
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
    }
  }, []);

  const handleScroll = (e) => {
    const { scrollTop, scrollHeight, clientHeight } = e.target;
    setIsAtTop(scrollTop <= 10);
    setIsAtBottom(scrollTop + clientHeight >= scrollHeight - 10);
  };

  useEffect(() => {
    if (mainRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = mainRef.current;
      setIsAtTop(scrollTop <= 10);
      setIsAtBottom(scrollTop + clientHeight >= scrollHeight - 10);
    }
  }, [activeTab]);

  const scrollToTop = () => {
    if (mainRef.current) {
      mainRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const scrollToBottom = () => {
    if (mainRef.current) {
      mainRef.current.scrollTo({ top: mainRef.current.scrollHeight, behavior: 'smooth' });
    }
  };

  const NavButton = ({ tab, icon }) => (
    <button 
      onClick={() => {
        if (activeTab !== tab) {
           setActiveTab(tab);
           if(mainRef.current) mainRef.current.scrollTo({ top: 0, behavior: 'auto' });
        }
      }}
      className={`relative flex items-center justify-center w-11 h-11 transition-all duration-500 ease-out
        ${activeTab === tab ? 'text-red-500' : 'text-gray-300'}`}
    >
      {activeTab === tab && (
        <div className="absolute inset-0 bg-red-50 rounded-xl animate-pulse opacity-70"></div>
      )}
      <div className={`relative z-10 w-6 h-6 transition-transform duration-300 
        ${activeTab === tab ? 'scale-105' : 'scale-100'}`}>
        {icon}
      </div>
    </button>
  );

  return (
    <div className="w-full h-[100dvh] bg-white md:bg-gray-200 flex items-center justify-center font-['Quicksand'] overflow-hidden">
      
      <audio ref={audioRef} src="/music.mp3" loop />

      <div className="w-full h-full md:w-[400px] md:h-[800px] md:rounded-3xl md:border-4 md:border-white md:shadow-2xl overflow-hidden relative flex flex-col bg-white">
        
        <div className="relative z-10 h-full flex flex-col">
          
          {/* HEADER */}
          <header className="bg-white/90 backdrop-blur-lg border-b border-pink-50 text-gray-800 p-4 sticky top-0 z-50 flex items-center justify-between px-6 h-16 shrink-0 relative">
            <div className="w-10"></div> 
            <h1 className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 text-3xl font-bold text-red-500 font-['Great_Vibes'] drop-shadow-sm">
              B & H
            </h1>
            <button 
              onClick={toggleMusic} 
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-all border border-pink-100 shadow-sm
                ${isPlaying ? 'bg-pink-100 text-red-500 animate-spin-slow' : 'bg-gray-50 text-gray-400'}`}
            >
              🎵
            </button>
          </header>

          <main 
            ref={mainRef}
            onScroll={handleScroll}
            className="flex-1 overflow-y-auto relative scroll-smooth bg-gradient-to-b from-white to-pink-50/30"
          >
            {activeTab === 'home' && (
              <div className="tab-transition relative h-full flex flex-col items-center justify-center overflow-hidden pb-10">
                 <div 
                    className="absolute inset-0 bg-cover bg-center z-0 scale-110 blur-sm brightness-[0.85]"
                    style={{ backgroundImage: "url('/kapak.jpg')" }} 
                 ></div>
                 <div className="absolute z-0 w-80 h-80 bg-red-500 rounded-full blur-[100px] opacity-30 animate-pulse"></div>
                 <div className="relative z-10 w-full px-6 text-center space-y-8">
                    <div className="space-y-2">
                       <p className="text-white/90 text-sm tracking-widest uppercase font-bold drop-shadow-md">Beraber geçen</p>
                       <h2 className="text-5xl text-white font-['Great_Vibes'] drop-shadow-lg">Her Saniye...</h2>
                    </div>
                    <div className="bg-white/90 backdrop-blur-sm p-6 rounded-3xl shadow-2xl border border-white/50">
                       <LoveCounter />
                    </div>
                 </div>
              </div>
            )}

            {activeTab === 'timeline' && (
              <div className="tab-transition pt-6 pb-28">
                <h3 className="text-center text-red-400 font-['Great_Vibes'] text-4xl mb-8 drop-shadow-sm">
                  Seninle Geçen Zaman
                </h3>
                <Timeline />
              </div>
            )}

            {activeTab === 'envelopes' && (
              <div className="tab-transition h-full w-full">
                <SecretNote />
              </div>
            )}

            {activeTab === 'quiz' && (
              <div className="tab-transition h-full w-full overflow-hidden">
                <Quiz />
              </div>
            )}

            <div className="fixed bottom-[calc(63px+env(safe-area-inset-bottom))] right-6 z-50 w-12 h-[6.5rem]">
              <button
                onClick={scrollToTop}
                className={`absolute top-0 right-0 w-12 h-12 flex items-center justify-center bg-white/65 backdrop-blur-sm border border-pink-100/65 text-pink-500 rounded-full shadow-md transition-all duration-500
                  ${isAtTop ? 'opacity-0 pointer-events-none' : 'opacity-100'} ${isAtBottom ? 'translate-y-14' : 'translate-y-0'}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" /></svg>
              </button>

              <button
                onClick={scrollToBottom}
                className={`absolute bottom-0 right-0 w-12 h-12 flex items-center justify-center bg-white/65 backdrop-blur-sm border border-pink-100/65 text-pink-500 rounded-full shadow-md transition-all duration-500
                  ${isAtBottom ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3.5 h-3.5"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
              </button>
            </div>
          </main>

          <nav className="shrink-0 bg-white/95 backdrop-blur-lg border-t border-pink-50 flex justify-evenly items-center h-[calc(55px+env(safe-area-inset-bottom))] pt-2 pb-[env(safe-area-inset-bottom)] shadow-[0_-5px_20px_rgba(0,0,0,0.03)] z-40 rounded-t-[2rem]">
            <NavButton tab="home" icon={<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M11.47 3.84a.75.75 0 0 1 1.06 0l8.635 8.635a.75.75 0 1 1-1.06 1.06l-.312-.312v6.793a2.25 2.25 0 0 1-2.25 2.25H15.75a2.25 2.25 0 0 1-2.25-2.25v-3.75a.75.75 0 0 0-.75-.75h-1.5a.75.75 0 0 0-.75.75v3.75a2.25 2.25 0 0 1-2.25 2.25H6.375a2.25 2.25 0 0 1-2.25-2.25V13.223l-.312.312a.75.75 0 1 1-1.06-1.06L11.47 3.84Z" /></svg>} />
            <NavButton tab="timeline" icon={<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" /></svg>} />
            <NavButton tab="envelopes" icon={<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" /><path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" /></svg>} />
            <NavButton tab="quiz" icon={<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M3 4.875C3 3.84 3.84 3 4.875 3h14.25c1.035 0 1.875.84 1.875 1.875v11.25c0 1.035-.84 1.875-1.875 1.875h-4.494l-4.12 3.528a.75.75 0 0 1-1.136-.59V18H4.875A1.875 1.875 0 0 1 3 16.125V4.875ZM12 7a.75.75 0 0 1 .75.75v.5h.5a.75.75 0 0 1 0 1.5h-.5v.5a.75.75 0 0 1-1.5 0v-.5h-.5a.75.75 0 0 1 0-1.5h.5v-.5A.75.75 0 0 1 12 7Zm-3 5a.75.75 0 0 1 .75.75v.5h.5a.75.75 0 0 1 0 1.5h-.5v.5a.75.75 0 0 1-1.5 0v-.5h-.5a.75.75 0 0 1 0-1.5h.5v-.5A.75.75 0 0 1 9 12Zm7 0a.75.75 0 0 1 .75.75v.5h.5a.75.75 0 0 1 0 1.5h-.5v.5a.75.75 0 0 1-1.5 0v-.5h-.5a.75.75 0 0 1 0-1.5h.5v-.5A.75.75 0 0 1 16 12Z" clipRule="evenodd" /></svg>} />
          </nav>

        </div>
      </div>
    </div>
  );
}

export default App;