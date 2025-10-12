import React from "react";
import { motion } from "framer-motion";

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#050A0F] text-white flex flex-col items-center justify-center text-center px-6">
      <motion.img
        src="https://i.ibb.co/BtB3czH/bam-autosense-logo.png"
        alt="B@M AutoSense Logo"
        className="w-40 h-40 mb-6"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      />

      <motion.h1
        className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 1 }}
      >
        B@M Auto Sense
      </motion.h1>

      <p className="mt-4 text-gray-400 text-lg">
        AI Destekli Görüntü ve Ses Analiz Sistemi
      </p>

      <div className="mt-8 flex gap-4">
        <a
          href="/"
          className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-fuchsia-600 rounded-xl hover:opacity-80 transition"
        >
          🚀 Canlı Deneme
        </a>
        <a
          href="#features"
          className="px-6 py-3 border border-gray-600 rounded-xl hover:bg-gray-800 transition"
        >
          🔧 Özellikler
        </a>
      </div>

      <div id="features" className="mt-16 text-left max-w-md">
        <h2 className="text-2xl font-semibold mb-4">🚘 Özellikler</h2>
        <ul className="space-y-3 text-gray-300">
          <li>📸 Görüntü analizi ile araç marka, model ve yıl tahmini</li>
          <li>🎙️ Motor sesi analizi ile yakıt tipi ve ses temelli AI tahmini</li>
          <li>⚡ Gerçek zamanlı sonuçlar ve modern neon arayüz</li>
          <li>☁️ Vercel + Replit bulut entegrasyonu</li>
        </ul>
      </div>

      <footer className="mt-16 text-gray-500 text-sm">
        © 2025 B@MİR Online Store’s — AutoSense System
      </footer>
    </div>
  );
}
