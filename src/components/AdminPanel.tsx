import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Upload, Trash2, Edit, X, Loader2, ArrowRight, ShieldCheck } from "lucide-react";
import { Book } from "@/src/types";
import { useAuth } from "@/src/context/AuthContext";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/src/lib/utils";

export default function AdminPanel() {
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  
  const [newBook, setNewBook] = useState<Partial<Book>>({
    title: "",
    author: "",
    category: "Fiction",
    description: "",
    coverUrl: "",
    backCoverUrl: "",
    pdfUrl: "",
  });

  useEffect(() => {
    if (!user || !user.isAdmin) {
      navigate("/");
      return;
    }
    fetchBooks();
  }, [user]);

  const fetchBooks = async () => {
    try {
      const res = await fetch("/api/books");
      const data = await res.json();
      setBooks(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddBook = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/books", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(newBook),
      });
      const data = await res.json();
      setBooks([data, ...books]);
      setIsAdding(false);
      setNewBook({ title: "", author: "", category: "Fiction", description: "", coverUrl: "", backCoverUrl: "", pdfUrl: "" });
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return null;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 relative h-full flex flex-col">
       <div className="absolute top-[-5%] left-[-5%] w-[30%] h-[30%] bg-brand-indigo/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 shrink-0">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-4xl font-black text-white tracking-tight">Admin Console</h1>
            <ShieldCheck className="h-6 w-6 text-brand-indigo" />
          </div>
          <p className="text-gray-500 font-medium tracking-wide">Orchestrate your digital library collection</p>
        </div>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsAdding(true)}
          className="flex items-center justify-center space-x-2 bg-white text-black px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl hover:bg-gray-100 transition-colors"
        >
          <Plus className="h-5 w-5" />
          <span>Upload Book</span>
        </motion.button>
      </div>

      <AnimatePresence>
        {isAdding && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAdding(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-slate-950 border border-white/10 rounded-[2.5rem] w-full max-w-2xl overflow-hidden shadow-2xl relative z-10"
            >
              <div className="p-8 border-b border-white/10 flex items-center justify-between bg-white/5">
                <div>
                  <h2 className="text-xl font-black text-white uppercase tracking-tight">New Collection Entry</h2>
                  <p className="text-xs text-gray-500 font-bold tracking-widest uppercase mt-1">Fill in the technical specifications</p>
                </div>
                <button onClick={() => setIsAdding(false)} className="p-3 hover:bg-white/10 rounded-full transition-colors text-gray-400">
                  <X className="h-6 w-6" />
                </button>
              </div>
              <form onSubmit={handleAddBook} className="p-8 space-y-6 max-h-[70vh] overflow-y-auto no-scrollbar">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Book Title</label>
                    <input 
                      required
                      type="text" 
                      value={newBook.title}
                      onChange={e => setNewBook({...newBook, title: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-indigo/50 transition-all font-medium"
                      placeholder="e.g. It Ends With Us"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Author Name</label>
                    <input 
                      required
                      type="text" 
                      value={newBook.author}
                      onChange={e => setNewBook({...newBook, author: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-indigo/50 transition-all font-medium"
                      placeholder="e.g. Colleen Hoover"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Category</label>
                  <select 
                    value={newBook.category}
                    onChange={e => setNewBook({...newBook, category: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:ring-2 focus:ring-brand-indigo/50 transition-all font-medium appearance-none"
                  >
                    <option className="bg-slate-900">Fiction</option>
                    <option className="bg-slate-900">Romance</option>
                    <option className="bg-slate-900">Poetry</option>
                    <option className="bg-slate-900">Self-Help</option>
                    <option className="bg-slate-900">Education</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">PDF File URL</label>
                  <div className="relative group">
                    <Upload className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 h-5 w-5" />
                    <input 
                      required
                      type="url" 
                      value={newBook.pdfUrl}
                      onChange={e => setNewBook({...newBook, pdfUrl: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-indigo/50 transition-all font-medium"
                      placeholder="https://example.com/book.pdf"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Front Cover Image URL</label>
                    <input 
                      required
                      type="url" 
                      value={newBook.coverUrl}
                      onChange={e => setNewBook({...newBook, coverUrl: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-indigo/50 transition-all font-medium"
                      placeholder="https://example.com/front.jpg"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Back Cover Image URL</label>
                    <input 
                      type="url" 
                      value={newBook.backCoverUrl}
                      onChange={e => setNewBook({...newBook, backCoverUrl: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-indigo/50 transition-all font-medium"
                      placeholder="https://example.com/back.jpg"
                    />
                  </div>
                </div>

                <button 
                  disabled={submitting}
                  type="submit"
                  className="w-full bg-brand-indigo text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-[0_15px_30px_-10px_rgba(79,70,229,0.5)] hover:bg-brand-indigo/90 transition-all flex items-center justify-center gap-2"
                >
                  {submitting ? <Loader2 className="h-5 w-5 animate-spin" /> : (
                    <>
                      Release Book
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="bg-black/20 backdrop-blur-md border border-white/5 rounded-[2rem] overflow-hidden flex-1 shadow-2xl">
        <div className="overflow-x-auto no-scrollbar h-full">
          <table className="w-full text-left border-collapse h-full">
            <thead className="sticky top-0 bg-black/40 backdrop-blur-xl z-10 border-b border-white/5">
              <tr>
                <th className="px-8 py-6 text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em] w-[40%]">Asset Specifications</th>
                <th className="px-8 py-6 text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em]">Genre</th>
                <th className="px-8 py-6 text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em]">Release Date</th>
                <th className="px-8 py-6 text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em] text-right">Operations</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
               {books.length === 0 ? (
                 <tr>
                   <td colSpan={4} className="px-8 py-20 text-center">
                      <div className="flex flex-col items-center gap-4">
                        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center border border-white/5">
                          <Plus className="h-8 w-8 text-gray-600" />
                        </div>
                        <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px]">Vault is currently empty</p>
                      </div>
                   </td>
                 </tr>
               ) : (
                 books.map(book => (
                   <tr key={book.id} className="hover:bg-white/[0.02] transition-colors group">
                      <td className="px-8 py-5">
                        <div className="flex items-center space-x-4">
                          <div className="relative shrink-0">
                            <img src={book.coverUrl} className="h-16 w-12 object-cover rounded-lg shadow-lg border border-white/10 group-hover:scale-105 transition-transform" />
                            {book.backCoverUrl && <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-brand-indigo rounded-full border-2 border-slate-900"></div>}
                          </div>
                          <div className="overflow-hidden">
                            <p className="font-bold text-white line-clamp-1 text-sm tracking-tight">{book.title}</p>
                            <p className="text-[10px] text-brand-indigo font-black uppercase tracking-widest opacity-60">{book.author}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                          {book.category}
                        </span>
                      </td>
                      <td className="px-8 py-5">
                        <div className="flex flex-col">
                          <span className="text-sm font-medium text-gray-400 tabular-nums">
                            {new Date(book.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                          </span>
                          <span className="text-[8px] font-black text-gray-600 uppercase tracking-widest">System Timestamp</span>
                        </div>
                      </td>
                      <td className="px-8 py-5 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <button className="w-10 h-10 bg-white/5 hover:bg-white/10 flex items-center justify-center rounded-xl transition-all border border-white/5 text-gray-400 hover:text-white">
                            <Edit className="h-4 w-4" />
                          </button>
                          <button className="w-10 h-10 bg-red-500/5 hover:bg-red-500/10 flex items-center justify-center rounded-xl transition-all border border-red-500/10 text-red-400/50 hover:text-red-400">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                   </tr>
                 ))
               )}
            </tbody>
          </table>
        </div>
      </div>
      
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}
