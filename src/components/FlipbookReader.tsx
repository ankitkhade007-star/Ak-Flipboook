import React, { useState, useEffect, useRef, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { 
  ChevronLeft, ChevronRight, Volume2, ZoomIn, ZoomOut, 
  Play, Pause, ArrowLeft, Maximize2, Square, 
  Settings, Type, Palette, Sun, Moon, VolumeX,
  RotateCcw, SlidersHorizontal, MousePointer2
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { loadPdf, renderPage, getPageText } from "@/src/lib/pdfUtils";
import { cn } from "@/src/lib/utils";
import { MOCK_BOOKS } from "@/src/constants";
import * as Nav from "@/src/lib/navigation";
import { audioService } from "@/src/lib/audio";
import { getHighlightedSegments } from "@/src/lib/highlight";

type ReaderTheme = 'dark' | 'light' | 'sepia' | 'midnight';
type PageColor = 'cream' | 'white' | 'sepia' | 'gray';

export default function FlipbookReader() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState<any>(null);
  const [numPages, setNumPages] = useState(0);
  const [currentPageIndex, setCurrentPageIndex] = useState(0); 
  const [pageImages, setPageImages] = useState<string[]>([]);
  const [scale, setScale] = useState(0.8);
  const [readerBgColor, setReaderBgColor] = useState("#fce4ec");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentCharIndex, setCurrentCharIndex] = useState(-1);
  const [pageTexts, setPageTexts] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev' | null>(null);

  // Settings states
  const [showSettings, setShowSettings] = useState(false);
  const [readerTheme, setReaderTheme] = useState<ReaderTheme>('light');
  const [pageColor, setPageColor] = useState<PageColor>('cream');
  const [fontSize, setFontSize] = useState<'sm' | 'base' | 'lg' | 'xl'>('base');
  const [voiceRate, setVoiceRate] = useState(1.0);
  
  // Ref for the reader container
  const readerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function initPdf() {
      setIsLoading(true);
      try {
        const foundBook = MOCK_BOOKS.find(b => b.id === id);
        if (!foundBook) throw new Error("Book not found");
        setBook(foundBook);

        const loadedPdf = await loadPdf(foundBook.pdfUrl).catch(() => null);
        
        const images: string[] = [];
        const texts: string[] = [];

        // 1. Add Front Cover
        images.push(foundBook.coverUrl);
        texts.push(""); 

        // 2. Add PDF Pages or Mock Pages text
        if (loadedPdf) {
          for (let i = 1; i <= loadedPdf.numPages; i++) {
            const img = await renderPage(loadedPdf, i);
            const txt = await getPageText(loadedPdf, i);
            images.push(img);
            texts.push(txt);
          }
        } else if (foundBook.pagesText) {
          foundBook.pagesText.forEach((txt, idx) => {
            if (idx > 0 && idx < foundBook.pagesText!.length - 1) {
              images.push(`https://picsum.photos/seed/page${idx}/400/600?blur=10`);
              texts.push(txt);
            }
          });
        }

        // 3. Add Back Cover
        if (foundBook.backCoverUrl) {
          images.push(foundBook.backCoverUrl);
          texts.push("");
        }

        setPageImages(images);
        setPageTexts(texts);
        setNumPages(images.length);

        const savedPage = Nav.loadProgress(id!);
        if (savedPage) {
          setCurrentPageIndex(savedPage);
        }
      } catch (error) {
        console.error("Error loading book:", error);
      } finally {
        setIsLoading(false);
      }
    }
    initPdf();
  }, [id]);

  useEffect(() => {
    if (id && currentPageIndex >= 0) {
      Nav.saveProgress(id, currentPageIndex);
    }
  }, [id, currentPageIndex]);

  const handleNext = () => {
    if (currentPageIndex < numPages - 1 && !isFlipping) {
      setFlipDirection('next');
      setIsFlipping(true);
      stopSpeech();
      setTimeout(() => {
        setCurrentPageIndex(prev => prev + 1);
        setIsFlipping(false);
        setFlipDirection(null);
      }, 600);
    }
  };

  const handlePrev = () => {
    if (currentPageIndex > 0 && !isFlipping) {
      setFlipDirection('prev');
      setIsFlipping(true);
      stopSpeech();
      setTimeout(() => {
        setCurrentPageIndex(prev => prev - 1);
        setIsFlipping(false);
        setFlipDirection(null);
      }, 600);
    }
  };

  const toggleSpeech = () => {
    if (isSpeaking) {
      if (isPaused) {
        audioService.resume();
        setIsPaused(false);
      } else {
        audioService.pause();
        setIsPaused(true);
      }
    } else {
      const text = pageTexts[currentPageIndex];
      if (!text || text.length < 5) return;

      setIsSpeaking(true);
      setIsPaused(false);
      
      audioService.speak(text, {
        rate: voiceRate,
        onBoundary: (event) => {
          if (event.name === 'word') {
            setCurrentCharIndex(event.charIndex);
          }
        },
        onEnd: () => {
          setIsSpeaking(false);
          setCurrentCharIndex(-1);
        }
      });
    }
  };

  const stopSpeech = () => {
    audioService.stop();
    setIsSpeaking(false);
    setIsPaused(false);
    setCurrentCharIndex(-1);
  };

  const highlightedText = useMemo(() => {
    if (!isSpeaking || currentCharIndex === -1) return null;
    return getHighlightedSegments(pageTexts[currentPageIndex], currentCharIndex);
  }, [isSpeaking, currentCharIndex, currentPageIndex, pageTexts]);

  const getPageBgColor = () => {
    switch (pageColor) {
      case 'cream': return '#fdfbf7';
      case 'sepia': return '#f4ecd8';
      case 'white': return '#ffffff';
      case 'gray': return '#e5e7eb';
      default: return '#fdfbf7';
    }
  };

  const getReaderBg = () => {
    switch (readerTheme) {
      case 'dark': return 'bg-[#0A0B10]';
      case 'midnight': return 'bg-[#020617]';
      case 'sepia': return 'bg-[#2d241e]';
      case 'light': return 'bg-[#f8fafc]';
      default: return 'bg-[#0A0B10]';
    }
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-[#0A0B10] flex items-center justify-center">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="w-12 h-12 border-4 border-brand-indigo border-t-transparent rounded-full"
        />
      </div>
    );
  }

  const isCover = currentPageIndex === 0 || currentPageIndex === numPages - 1;

  return (
    <div ref={readerRef} className="fixed inset-0 flex flex-col z-[100] overflow-hidden" style={{ backgroundColor: readerBgColor }}>
      {/* Top Header - Back Button */}
      <nav className="h-16 flex items-center px-8 bg-transparent shrink-0 z-50">
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => { stopSpeech(); navigate("/"); }}
          className="w-11 h-11 flex items-center justify-center bg-white rounded-full shadow-lg text-[#ad1457] hover:bg-gray-50 transition-colors border border-[#d81b60]/20"
        >
          <ArrowLeft className="h-5 w-5" />
        </motion.button>
      </nav>

      <main className="flex-1 relative flex items-center justify-center p-4 md:p-8 overflow-hidden">
        <motion.div animate={{ scale }} className="relative flex items-center justify-center h-full w-full">
          <div className="relative transform-style-3d perspective-[2000px]">
            <AnimatePresence mode="wait">
              <motion.div 
                key={currentPageIndex}
                className="flex items-center relative gap-0"
                initial={{ opacity: 0, x: flipDirection === 'next' ? 20 : -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: flipDirection === 'next' ? -20 : 20 }}
                transition={{ duration: 0.3 }}
              >
                {!isCover && (
                  <motion.div 
                    className="w-[300px] md:w-[480px] h-[450px] md:h-[680px] shadow-2xl rounded-l-lg overflow-hidden relative origin-right z-10"
                    style={{ backgroundColor: '#ffffff' }}
                    initial={isFlipping && flipDirection === 'prev' ? { rotateY: 90, x: -50 } : { rotateY: 0, x: 0 }}
                    animate={{ rotateY: 0, x: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  >
                    <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-black/5 to-transparent pointer-events-none"></div>
                    <div className="absolute top-0 bottom-0 left-0 w-4 bg-gradient-to-r from-black/[0.02] to-transparent"></div>
                    
                    <div className="w-full h-full p-12 md:p-20 flex flex-col items-center justify-center text-center">
                      <div className="flex-1 flex items-center justify-center text-[#4a0072] font-serif leading-relaxed text-xl italic whitespace-pre-wrap">
                        {pageTexts[currentPageIndex - 1]}
                      </div>
                      {pageImages[currentPageIndex - 1] && !pageTexts[currentPageIndex - 1] && (
                        <img src={pageImages[currentPageIndex - 1]} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                      )}
                    </div>
                  </motion.div>
                )}

                <motion.div 
                  className={cn(
                    "w-[300px] md:w-[480px] h-[450px] md:h-[680px] shadow-2xl overflow-hidden relative origin-left z-20",
                    isCover ? "rounded-lg" : "rounded-r-lg"
                  )}
                  style={{ backgroundColor: '#ffffff' }}
                  initial={isFlipping && flipDirection === 'next' ? { rotateY: -90, x: 50 } : { rotateY: 0, x: 0 }}
                  animate={{ rotateY: 0, x: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                >
                  {!isCover && <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-black/5 to-transparent pointer-events-none"></div>}
                  <div className="absolute top-0 bottom-0 right-0 w-4 bg-gradient-to-l from-black/[0.02] to-transparent"></div>
                  
                  <div className="w-full h-full p-12 md:p-20 flex flex-col items-center justify-center text-center">
                    {highlightedText ? (
                      <div className="flex-1 flex items-center justify-center text-[#4a0072] font-serif leading-relaxed text-xl italic">
                        <span className="block">
                          {highlightedText.before}
                          <span className="bg-[#d81b60]/20 rounded px-1 transition-all duration-200 border-b-2 border-[#d81b60]">{highlightedText.highlight}</span>
                          {highlightedText.after}
                        </span>
                      </div>
                    ) : (
                      <div className="flex-1 flex items-center justify-center text-[#4a0072] font-serif leading-relaxed text-xl italic whitespace-pre-wrap">
                        {pageTexts[currentPageIndex]}
                      </div>
                    )}
                    {pageImages[currentPageIndex] && !pageTexts[currentPageIndex] && (
                      <img src={pageImages[currentPageIndex]} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                    )}
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Hover Click Regions */}
        <div onClick={handlePrev} className="absolute inset-y-0 left-0 w-[10%] cursor-pointer z-40"></div>
        <div onClick={handleNext} className="absolute inset-y-0 right-0 w-[10%] cursor-pointer z-40"></div>
      </main>

      {/* Styled Controls matching the provided Berry/Pink theme */}
      <footer className="h-24 px-12 flex items-center justify-between bg-[#ad1457] relative z-50">
        <div className="flex items-center gap-4">
          <div className="relative group">
            <button 
              className="w-12 h-12 flex items-center justify-center bg-white rounded-full shadow-md text-[#ad1457] hover:bg-gray-50 transition-all border border-transparent"
            >
              <Palette className="h-6 w-6" />
              <input 
                type="color" 
                value={readerBgColor} 
                onChange={(e) => setReaderBgColor(e.target.value)}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
            </button>
          </div>
          
          <button 
            onClick={toggleSpeech}
            className="w-12 h-12 flex items-center justify-center bg-white rounded-full shadow-md text-[#ad1457] hover:bg-gray-50 transition-all border border-transparent"
          >
            {isSpeaking && !isPaused ? <Pause className="h-6 w-6" /> : <Volume2 className="h-6 w-6" />}
          </button>

          <button 
            onClick={stopSpeech}
            className="w-12 h-12 flex items-center justify-center bg-white rounded-full shadow-md text-[#ad1457] hover:bg-gray-50 transition-all border border-transparent"
          >
            <VolumeX className="h-6 w-6" />
          </button>
        </div>

        <div className="flex-1 max-w-xl flex items-center gap-6 mx-8">
          <div className="flex-1 relative h-6 flex items-center">
             <input 
              type="range" min="0" max={numPages - 1} value={currentPageIndex}
              onChange={e => {setCurrentPageIndex(parseInt(e.target.value)); stopSpeech();}}
              className="w-full h-1.5 bg-[#d81b60] rounded-full appearance-none cursor-pointer accent-white border border-white/20"
              style={{ accentColor: 'white' }}
            />
          </div>
          <span className="text-sm font-bold text-white whitespace-nowrap tracking-wide">
            Page — ({currentPageIndex + 1} / {numPages})
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex bg-white rounded-[1rem] shadow-md overflow-hidden border border-gray-100 p-1 gap-1">
            <button 
              onClick={handlePrev} disabled={currentPageIndex === 0}
              className="p-3 hover:bg-gray-50 text-[#ad1457] rounded-lg disabled:opacity-30 transition-colors"
            >
              <ChevronLeft className="h-7 w-7" />
            </button>
            <button 
              onClick={handleNext} disabled={currentPageIndex === numPages - 1}
              className="p-3 hover:bg-gray-50 text-[#ad1457] rounded-lg disabled:opacity-30 transition-colors"
            >
              <ChevronRight className="h-7 w-7" />
            </button>
          </div>

          <button 
            onClick={() => setScale(s => Math.min(1.5, s + 0.1))}
            className="w-12 h-12 flex items-center justify-center bg-white rounded-full shadow-md text-[#ad1457] hover:bg-gray-50 transition-all border border-transparent"
          >
            <ZoomIn className="h-6 w-6" />
          </button>

          <button 
            onClick={() => setScale(s => Math.max(0.4, s - 0.1))}
            className="w-12 h-12 flex items-center justify-center bg-white rounded-full shadow-md text-[#ad1457] hover:bg-gray-50 transition-all border border-transparent"
          >
            <ZoomOut className="h-6 w-6" />
          </button>
        </div>
      </footer>

      {/* Settings Modal (Simplified) */}
      <AnimatePresence>
        {showSettings && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-28 left-12 w-64 bg-white shadow-2xl rounded-3xl p-6 z-[100] border border-gray-100"
          >
            <div className="space-y-6">
              <section>
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3 block">Voice Speed</span>
                <div className="flex items-center gap-4">
                  <input 
                    type="range" min="0.5" max="2" step="0.1" 
                    value={voiceRate} onChange={e => {setVoiceRate(parseFloat(e.target.value)); stopSpeech();}}
                    className="flex-1 accent-[#d81b60]"
                  />
                  <span className="text-xs font-black text-gray-700 tabular-nums">{voiceRate.toFixed(1)}x</span>
                </div>
              </section>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .transform-style-3d { transform-style: preserve-3d; }
        input[type='range']::-webkit-slider-thumb {
          -webkit-appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: white;
          border: 3px solid #ad1457;
          cursor: pointer;
          box-shadow: 0 2px 5px rgba(0,0,0,0.2);
          transition: transform 0.1s ease;
        }
        input[type='range']::-webkit-slider-thumb:hover {
          transform: scale(1.1);
        }
      `}</style>
    </div>
  );
}
