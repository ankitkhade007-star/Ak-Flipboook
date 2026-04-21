import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Library from "./components/Library";
import FlipbookReader from "./components/FlipbookReader";
import AdminPanel from "./components/AdminPanel";
import Contact from "./components/Contact";
import About from "./components/About";
import { AuthProvider } from "./context/AuthContext";

import Login from "./components/Login";
import Signup from "./components/Signup";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(true);

  return (
    <AuthProvider>
      <Router>
        <div className="fixed inset-0 bg-[#0A0B10] text-gray-200 font-sans overflow-hidden select-none">
          {/* Immersive Background Blobs */}
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-indigo/10 rounded-full blur-[120px] pointer-events-none"></div>

          <div className="relative h-full flex flex-col transition-all duration-300">
            <Routes>
              <Route path="/read/:id" element={<FlipbookReader />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="*" element={
                <>
                  <Navbar 
                    onSearch={setSearchQuery} 
                    isDarkMode={true}
                    toggleDarkMode={() => {}} 
                  />
                  <main className="flex-1 overflow-auto no-scrollbar">
                    <Routes>
                      <Route path="/" element={<Library searchQuery={searchQuery} />} />
                      <Route path="/admin" element={<AdminPanel />} />
                      <Route path="/contact" element={<Contact />} />
                      <Route path="/about" element={<About />} />
                      <Route path="*" element={<Library searchQuery={searchQuery} />} />
                    </Routes>
                  </main>
                </>
              } />
            </Routes>
          </div>
        </div>
      </Router>
    </AuthProvider>
  );
}
