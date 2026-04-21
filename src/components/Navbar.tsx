import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Search, Library, Phone, Info, Heart, User } from "lucide-react";
import { cn } from "@/src/lib/utils";

import { useAuth } from "@/src/context/AuthContext";

interface NavbarProps {
  onSearch: (query: string) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

export default function Navbar({ onSearch, isDarkMode, toggleDarkMode }: NavbarProps) {
  const location = useLocation();
  const { user, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearch(query);
  };

  const navLinks = [
    { name: "Home", path: "/", icon: Library },
    { name: "About Us", path: "/about", icon: Info },
    { name: "Contact", path: "/contact", icon: Phone },
    { name: "Favorites", path: "/favorites", icon: Heart },
  ];

  return (
    <>
      <nav className="h-20 flex items-center justify-between px-8 bg-black/30 backdrop-blur-xl border-b border-white/5 z-50 transition-all">
        <div className="flex items-center gap-4">
          {/* Logo with Icon */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-indigo rounded-xl flex items-center justify-center shadow-lg shadow-brand-indigo/20">
              <Library className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-white font-display">Flipbook</span>
          </Link>

          {/* Desktop Search */}
          <div className="hidden md:flex flex-1 max-w-md ml-12">
            <div className="relative w-full group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-brand-indigo transition-colors h-4 w-4" />
              <input
                type="text"
                placeholder="Search library..."
                value={searchQuery}
                onChange={handleSearchChange}
                className="w-full bg-white/5 border border-white/10 rounded-full py-2.5 pl-12 pr-6 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-indigo/50 focus:bg-white/10 transition-all placeholder:text-white/20"
              />
            </div>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-6">
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    "flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all hover:bg-white/5",
                    isActive ? "text-brand-indigo" : "text-gray-400 hover:text-white"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </div>

          <div className="h-8 w-px bg-white/10 hidden md:block" />
          
          {user ? (
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-end">
                <span className="text-sm font-semibold text-white tracking-tight">
                  {user.username || user.email.split('@')[0]}
                </span>
                <button onClick={logout} className="text-[10px] text-gray-500 font-bold uppercase tracking-widest hover:text-red-400 transition-colors">
                  Sign Out
                </button>
              </div>
              <Link to={user.isAdmin ? "/admin" : "#"} className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-indigo to-brand-purple p-0.5 border border-white/20 shadow-xl group">
                <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center group-hover:bg-slate-800 transition-colors">
                  <User className="h-5 w-5 text-white/80" />
                </div>
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link 
                to="/signup"
                className="hidden sm:block text-xs font-black uppercase tracking-widest text-gray-400 hover:text-white transition-colors px-4 py-2"
              >
                Sign Up
              </Link>
              <Link 
                to="/login"
                className="flex items-center gap-2 bg-white text-black hover:bg-gray-100 transition-all px-6 py-2.5 rounded-full text-xs font-black shadow-xl uppercase tracking-widest"
              >
                <User className="h-4 w-4" />
                <span>Sign In</span>
              </Link>
            </div>
          )}
        </div>
      </nav>
    </>
  );
}
