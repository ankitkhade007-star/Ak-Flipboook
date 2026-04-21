import React from "react";
import { Book } from "@/src/types";
import { motion } from "motion/react";
import { Play, Heart, BookOpen } from "lucide-react";

interface BookCardProps {
  book: Book;
  onRead: (book: Book) => void;
  key?: React.Key;
}

export default function BookCard({ book, onRead }: BookCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -10 }}
      className="group relative flex flex-col bg-black/20 border border-white/5 rounded-[2rem] overflow-hidden backdrop-blur-3xl transition-all hover:border-white/20 shadow-2xl"
    >
      {/* Cover Image Container */}
      <div className="relative aspect-[3/4.2] overflow-hidden m-2 rounded-[1.5rem]">
        <img
          src={book.coverUrl}
          alt={book.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Decorative mask for depth */}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
        
        {/* Overlay Action */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 scale-90 group-hover:scale-100">
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onRead(book)}
            className="px-8 py-3 bg-white text-black rounded-full font-black text-[10px] uppercase tracking-widest shadow-[0_20px_40px_rgba(0,0,0,0.4)] flex items-center gap-2"
          >
            <BookOpen className="h-4 w-4" />
            VIRTUAL READING
          </motion.button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col gap-1">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[9px] font-black tracking-[0.2em] text-brand-indigo uppercase">
            {book.category}
          </span>
          <Heart className="h-3.5 w-3.5 text-gray-700 hover:text-red-400 cursor-pointer transition-colors" />
        </div>
        <h3 className="font-bold text-white text-base leading-snug line-clamp-1 tracking-tight">
          {book.title}
        </h3>
        <p className="text-[10px] text-gray-500 uppercase tracking-widest font-black opacity-60">
          {book.author}
        </p>
      </div>
    </motion.div>
  );
}
