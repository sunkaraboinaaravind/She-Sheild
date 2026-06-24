"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ShieldAlert, CheckCircle2, Loader2, MapPinOff } from "lucide-react";

export default function SOSButton() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSOS = () => {
    setStatus("loading");
    
    if (!navigator.geolocation) {
      setErrorMessage("Geolocation is not supported by your browser.");
      setStatus("error");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        
        try {
          // Simulate an API call to send the alert
          const res = await fetch("/api/alert", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ latitude, longitude }),
          });
          
          if (!res.ok) throw new Error("Failed to send alert");
          
          setStatus("success");

          // Try to open WhatsApp or native share if contact is set
          const contact = localStorage.getItem("emergencyContact");
          const mapsLink = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
          const message = `EMERGENCY! I need help. My live location is: ${mapsLink}`;
          
          if (contact) {
            // Remove any non-numeric characters except + for WhatsApp link
            const cleanPhone = contact.replace(/[^\d+]/g, '');
            window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`, "_blank");
          } else if (navigator.share) {
            navigator.share({
              title: "Emergency Location",
              text: "EMERGENCY! I need help. My live location is:",
              url: mapsLink
            }).catch(console.error);
          }
          
          // Reset after 5 seconds
          setTimeout(() => {
            setStatus("idle");
          }, 5000);
          
        } catch (error) {
          setErrorMessage("Failed to send the alert. Please try calling emergency services directly.");
          setStatus("error");
        }
      },
      (error) => {
        setErrorMessage("Unable to retrieve your location. Please ensure location services are enabled.");
        setStatus("error");
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-slate-900 border border-slate-800 rounded-3xl shadow-xl w-full max-w-md mx-auto">
      <h2 className="text-2xl font-bold font-heading mb-8 text-white">Emergency Assistance</h2>
      
      <div className="relative">
        {/* Pulse effect rings behind the button */}
        {status === "idle" && (
          <>
            <motion.div 
              className="absolute inset-0 rounded-full bg-red-500/20"
              animate={{ scale: [1, 1.2, 1.5], opacity: [0.5, 0.2, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
            />
            <motion.div 
              className="absolute inset-0 rounded-full bg-red-500/30"
              animate={{ scale: [1, 1.1, 1.3], opacity: [0.6, 0.3, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
            />
          </>
        )}

        <motion.button
          whileHover={status === "idle" ? { scale: 1.05 } : {}}
          whileTap={status === "idle" ? { scale: 0.95 } : {}}
          onClick={status === "idle" ? handleSOS : undefined}
          disabled={status !== "idle"}
          className={`relative z-10 w-48 h-48 rounded-full flex flex-col items-center justify-center transition-all ${
            status === "idle" 
              ? "bg-red-600 hover:bg-red-500 shadow-[0_0_50px_rgba(220,38,38,0.5)] cursor-pointer" 
              : status === "loading"
              ? "bg-slate-700 cursor-not-allowed"
              : status === "success"
              ? "bg-emerald-600 cursor-default"
              : "bg-red-900 cursor-pointer"
          }`}
        >
          {status === "idle" && (
            <>
              <ShieldAlert className="w-16 h-16 text-white mb-2" />
              <span className="text-3xl font-bold font-heading text-white tracking-widest">SOS</span>
            </>
          )}
          
          {status === "loading" && (
            <>
              <Loader2 className="w-12 h-12 text-white animate-spin mb-2" />
              <span className="text-lg font-medium text-white">Sending...</span>
            </>
          )}

          {status === "success" && (
            <>
              <CheckCircle2 className="w-16 h-16 text-white mb-2" />
              <span className="text-lg font-bold text-white text-center px-4">Alert Sent Successfully</span>
            </>
          )}

          {status === "error" && (
            <>
              <MapPinOff className="w-12 h-12 text-red-200 mb-2" />
              <span className="text-lg font-bold text-white">Failed</span>
            </>
          )}
        </motion.button>
      </div>

      {status === "error" && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 p-4 bg-red-950/50 border border-red-900 rounded-xl text-center"
        >
          <p className="text-red-200 text-sm">{errorMessage}</p>
          <button 
            onClick={() => setStatus("idle")}
            className="mt-3 px-4 py-2 bg-red-900 hover:bg-red-800 text-white text-sm rounded-lg transition-colors"
          >
            Try Again
          </button>
        </motion.div>
      )}
      
      {status === "idle" && (
        <p className="mt-8 text-slate-400 text-sm text-center max-w-xs">
          Pressing this button will immediately share your live location with your trusted contacts and local authorities.
        </p>
      )}
    </div>
  );
}
