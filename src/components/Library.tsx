import React, { useState, useEffect } from "react";
import { Book } from "@/src/types";
import BookCard from "./BookCard";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/src/lib/utils";
import { categories, MOCK_BOOKS } from "@/src/constants";
import { Library as LibraryIcon, Loader2 } from "lucide-react";

interface LibraryProps {
  searchQuery: string;
}

export default function Library({ searchQuery }: LibraryProps) {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [dbBooks, setDbBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBooks = async () => {
      try {
        const res = await fetch("/api/books");
        const data = await res.json();
        setDbBooks(data);
      } catch (err) {
        console.error("Failed to load books from DB", err);
      } finally {
        setLoading(false);
      }
    };
    loadBooks();
  }, []);

  const allBooks = [...dbBooks, ...MOCK_BOOKS];

  const filteredBooks = allBooks.filter((book) => {
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          book.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || book.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleRead = (book: Book) => {
    navigate(`/read/${book.id}`);
  };

  return (
    <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-10">
      {/* Featured Banner */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative h-[300px] md:h-[450px] rounded-[3rem] overflow-hidden mb-16 shadow-[0_40px_80px_-15px_rgba(0,0,0,0.6)] border border-white/10 group"
      >
        <img 
          src="https://picsum.photos/seed/nightsky/1920/1080" 
          alt="Featured" 
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent md:bg-gradient-to-r flex flex-col justify-end md:justify-center p-8 md:p-20 text-white">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-2 mb-6">
              <span className="bg-brand-indigo/80 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border border-white/20">
                LATEST RELEASE
              </span>
              <div className="h-px w-12 bg-white/30 hidden md:block"></div>
            </div>
            <h2 className="text-5xl md:text-8xl font-black mb-6 tracking-tighter leading-[0.9]">
              It Ends <br/>With Us
            </h2>
            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-lg font-medium leading-relaxed italic opacity-80">
              "There is no such thing as bad people. We’re all just people who sometimes do bad things."
            </p>
            <motion.button 
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,1)" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/read/3")}
              className="bg-white text-black px-12 py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl transition-all"
            >
              Start Reading Now
            </motion.button>
          </motion.div>
        </div>
      </motion.div>

      {/* Category Tabs */}
      <div className="flex overflow-x-auto pb-4 mb-16 space-x-4 no-scrollbar scroll-smooth">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={cn(
              "px-8 py-3 rounded-2xl whitespace-nowrap font-black text-[10px] transition-all border uppercase tracking-[0.15em]",
              selectedCategory === category 
                ? "bg-white border-white text-black shadow-2xl shadow-white/5" 
                : "bg-white/5 text-gray-400 border-white/10 hover:bg-white/10 hover:text-white"
            )}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Book Grid */}
      {loading ? (
        <div className="py-20 flex justify-center">
          <Loader2 className="h-10 w-10 text-brand-indigo animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-10">
          <AnimatePresence mode="popLayout">
            {filteredBooks.length > 0 ? (
              filteredBooks.map((book) => (
                <BookCard key={book.id} book={book} onRead={handleRead} />
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                className="col-span-full py-40 text-center flex flex-col items-center gap-6"
              >
                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center border border-white/5 text-gray-600">
                  <LibraryIcon className="h-10 w-10" />
                </div>
                <p className="text-xl font-bold text-gray-500 uppercase tracking-widest text-sm">No artifacts found in this sector.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
