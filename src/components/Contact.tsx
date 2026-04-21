import React from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function Contact() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <div className="glass rounded-3xl overflow-hidden shadow-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Info Side */}
          <div className="bg-brand-pink p-12 text-white">
            <h2 className="text-4xl font-display font-bold mb-4">Contact Us</h2>
            <p className="opacity-80 mb-12">Feel free to ask anything, we're here to help you enjoy your reading experience.</p>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <Mail className="h-6 w-6 mt-1" />
                <div>
                  <p className="font-bold">Email</p>
                  <p className="text-sm opacity-80">ankitkhade007@gmail.com</p>
                  <p className="text-sm opacity-80">danishsk0306@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Phone className="h-6 w-6 mt-1" />
                <div>
                  <p className="font-bold">Phone</p>
                  <p className="text-sm opacity-80">+91 84461 21384</p>
                  <p className="text-sm opacity-80">+91 70204 93585</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <MapPin className="h-6 w-6 mt-1" />
                <div>
                  <p className="font-bold">Address</p>
                  <p className="text-sm opacity-80">Shri Shivaji Polytechnic Institute,<br/>Parbhani, Maharashtra</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Clock className="h-6 w-6 mt-1" />
                <div>
                  <p className="font-bold">Working Hours</p>
                  <p className="text-sm opacity-80">24/7 Support Available</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="p-12 bg-white dark:bg-slate-900">
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-bold mb-2">Full Name</label>
                <input type="text" className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-xl p-3 focus:ring-2 focus:ring-brand-pink" placeholder="Enter your name" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Email Address</label>
                <input type="email" className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-xl p-3 focus:ring-2 focus:ring-brand-pink" placeholder="Enter your email" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Message</label>
                <textarea rows={4} className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-xl p-3 focus:ring-2 focus:ring-brand-pink" placeholder="Write your message..."></textarea>
              </div>
              <button type="submit" className="w-full bg-brand-pink text-white py-4 rounded-xl font-bold shadow-lg hover:shadow-brand-pink/20 transition-all">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
