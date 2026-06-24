"use client";

import { motion } from "framer-motion";
import SOSButton from "@/components/SOSButton";
import Chatbot from "@/components/Chatbot";
import SettingsModal from "@/components/SettingsModal";
import { ShieldCheck, UserCircle, Map, Settings } from "lucide-react";
import { useState } from "react";

export default function Dashboard() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)] bg-slate-950">
      
      {/* Dashboard Header */}
      <header className="bg-slate-900 border-b border-slate-800 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary-600/20 border border-primary-500/30 flex items-center justify-center">
              <UserCircle className="w-8 h-8 text-primary-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold font-heading text-white">Welcome back, Sarah</h1>
              <p className="text-slate-400 text-sm flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                System Active & Protecting
              </p>
            </div>
          </div>
          
          <div className="flex gap-3">
            <button className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 transition-colors">
              <Map className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setIsSettingsOpen(true)}
              className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 transition-colors"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-6"
          >
            {/* Quick Status Card */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold font-heading mb-2">Location Sharing</h3>
              <div className="flex items-center justify-between">
                <p className="text-slate-400 text-sm">Emergency contacts will receive your location when SOS is triggered.</p>
                <div className="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-bold rounded-full border border-emerald-500/20">
                  Ready
                </div>
              </div>
            </div>

            {/* SOS Trigger */}
            <SOSButton />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-full h-full flex flex-col"
          >
            {/* Chatbot Interface */}
            <Chatbot />
          </motion.div>
        </div>
      </main>

    </div>
  );
}
