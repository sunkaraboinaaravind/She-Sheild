"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ShieldAlert, MapPin, MessageSquareText, BellRing } from "lucide-react";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const features = [
    {
      icon: <ShieldAlert className="w-10 h-10 text-primary-400" />,
      title: "One-Tap SOS",
      description: "Trigger an immediate alert to your trusted contacts and local authorities with a single tap.",
    },
    {
      icon: <MapPin className="w-10 h-10 text-primary-400" />,
      title: "Live Location Tracking",
      description: "Instantly share your real-time GPS coordinates so help can find you quickly.",
    },
    {
      icon: <MessageSquareText className="w-10 h-10 text-primary-400" />,
      title: "AI Safety Assistant",
      description: "An intelligent chatbot that assesses your situation and can auto-trigger alerts if you stop responding.",
    },
    {
      icon: <BellRing className="w-10 h-10 text-primary-400" />,
      title: "Automated Check-ins",
      description: "Schedule regular check-ins when traveling alone. If missed, alerts are sent automatically.",
    },
  ];

  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background glow effects */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />
        
        <motion.div 
          className="relative z-10 text-center max-w-4xl px-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 border border-slate-800 text-primary-400 font-medium text-sm">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-primary-500"></span>
            </span>
            Empowering Women with AI
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold font-heading mb-6 leading-tight">
            Your Safety, <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-purple-600">Our Responsibility</span>
          </motion.h1>
          
          <motion.p variants={itemVariants} className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto text-balance">
            She Shield harnesses Generative AI to provide real-time protection, intelligent monitoring, and instant emergency response. 
            Because you deserve to feel safe, everywhere.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/dashboard" className="w-full sm:w-auto px-8 py-4 bg-primary-600 hover:bg-primary-500 text-white rounded-full font-semibold text-lg transition-all shadow-[0_0_40px_rgba(217,70,239,0.3)] hover:shadow-[0_0_60px_rgba(217,70,239,0.5)] transform hover:-translate-y-1">
              Get Started Now
            </Link>
            <Link href="#features" className="w-full sm:w-auto px-8 py-4 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white rounded-full font-semibold text-lg transition-all">
              Learn More
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="w-full py-24 bg-slate-950 relative border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4">Intelligent Protection</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Advanced technology designed specifically for your personal security and peace of mind.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="bg-slate-900/50 border border-slate-800 rounded-2xl p-8 hover:bg-slate-900 transition-colors group"
              >
                <div className="mb-6 p-4 bg-slate-950 rounded-xl inline-block border border-slate-800 group-hover:border-primary-500/50 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold font-heading mb-3">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
