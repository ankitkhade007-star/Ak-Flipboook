import React from "react";
import { motion } from "framer-motion";
import { Book, Heart, Users, Sparkles, GraduationCap, Globe } from "lucide-react";

export default function About() {
  const stats = [
    { label: "Active Readers", value: "50K+", icon: Users },
    { label: "Books Online", value: "10K+", icon: Book },
    { label: "Daily Readers", value: "5K+", icon: Sparkles },
    { label: "Countries", value: "120+", icon: Globe },
  ];

  const features = [
    {
      title: "Interactive Experience",
      description: "Experience books like never before with our smooth 3D flip animations and high-fidelity rendering.",
      icon: Sparkles,
      color: "text-brand-indigo"
    },
    {
      title: "Audio Narration",
      description: "Let our smart AI narrate your favorite stories with natural voices and synchronized highlighting.",
      icon: Users, // Used as a placeholder for sound/audio in a way
      color: "text-pink-500"
    },
    {
      title: "Customizable Reader",
      description: "Personalize your background, font sizes, and narration speed to fit your unique reading style.",
      icon: Heart,
      color: "text-red-400"
    },
    {
      title: "Learning Friendly",
      description: "Perfect for students. Highlighting and easy navigation make it an ideal study companion.",
      icon: GraduationCap,
      color: "text-blue-400"
    }
  ];

  return (
    <div className="min-h-screen py-20 px-8 max-w-7xl mx-auto scroll-smooth">
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-32"
      >
        <span className="text-brand-indigo font-black uppercase tracking-[0.3em] text-xs mb-4 block">About Flipbook</span>
        <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter leading-tight">
          Revolutionizing the way<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-indigo via-brand-purple to-pink-500">
            you read stories.
          </span>
        </h1>
        <p className="text-gray-400 text-xl max-w-2xl mx-auto leading-relaxed font-medium">
          Flipbook combines the charm of physical reading with the power of modern AI technology to create an immersive, accessible experience for everyone.
        </p>
      </motion.section>

      {/* Stats Grid */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-40">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 text-center hover:bg-white/[0.08] transition-all group"
            >
              <div className="w-12 h-12 bg-brand-indigo/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Icon className="w-6 h-6 text-brand-indigo" />
              </div>
              <div className="text-3xl font-black text-white mb-1">{stat.value}</div>
              <div className="text-xs font-bold text-gray-500 uppercase tracking-widest">{stat.label}</div>
            </motion.div>
          );
        })}
      </section>

      {/* Our Mission */}
      <div className="grid lg:grid-cols-2 gap-20 items-center mb-40">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-black text-white mb-8 tracking-tight">Our Mission</h2>
          <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
            <p>
              Founded in 2024, Flipbook began with a simple question: "How can we make digital reading feel more like home?" We missed the tactile feel of turning pages but loved the convenience of digital libraries.
            </p>
            <p>
              Today, we serve a global community of readers. Whether you're a student studying for finals, a child discovering their first fairy tale, or an adult escaping into a thriller, Flipbook is designed to make your journey unforgettable.
            </p>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative aspect-video rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl group"
        >
          <img 
            src="https://picsum.photos/seed/reading/1200/800" 
            alt="Reading Experience" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-12">
            <div className="text-white">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-5 h-5 text-brand-indigo" />
                <span className="font-bold text-sm tracking-widest uppercase">The Future of Reading</span>
              </div>
              <p className="text-white/60 italic">"Design is not just what it looks like, it's how it works."</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Feature Grid */}
      <section className="mb-40">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-black text-white mb-4 tracking-tight">What makes us special?</h2>
          <p className="text-gray-500 font-medium">Four pillars of our innovation</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-white/5 border border-white/10 p-8 rounded-[2rem] hover:border-brand-indigo/50 transition-all shadow-xl hover:shadow-brand-indigo/5"
              >
                <div className={`w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-6 ${feature.color}`}>
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-white font-bold text-xl mb-3 tracking-tight">{feature.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Join Section */}
      <motion.section 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="bg-gradient-to-r from-brand-indigo to-brand-purple rounded-[3.5rem] p-12 md:p-20 text-center relative overflow-hidden group shadow-2xl"
      >
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none"></div>
        <div className="relative z-10">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">Ready to start reading?</h2>
          <p className="text-white/80 text-xl mb-10 max-w-xl mx-auto font-medium">
            Join thousands of readers and discover your next favorite book today.
          </p>
          <button className="bg-white text-black px-10 py-4 rounded-full font-black uppercase tracking-widest text-sm hover:scale-105 active:scale-95 transition-all shadow-xl">
            Get Started Free
          </button>
        </div>
      </motion.section>

      {/* Simple Footer Link back */}
      <footer className="mt-40 text-center py-20 border-t border-white/5">
        <p className="text-gray-600 text-xs font-black uppercase tracking-[0.5em] mb-4">Flipbook Platform</p>
        <p className="text-gray-500 text-sm">© 2024 All rights reserved. Built with passion for readers.</p>
      </footer>
    </div>
  );
}
