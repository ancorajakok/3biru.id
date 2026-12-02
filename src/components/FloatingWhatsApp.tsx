"use client";

import React, { useState, useEffect } from "react";
import { MessageCircle, X, Send } from "lucide-react";

export default function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasPopped, setHasPopped] = useState(false);

  useEffect(() => {
    // Show subtle notification badge after 4 seconds
    const timer = setTimeout(() => {
      setHasPopped(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  const whatsappUrl =
    "https://wa.me/6288276784058?text=Halo%203Biru%20Digital%20Studio%2C%20saya%20ingin%20tanya-tanya%20seputar%20pembuatan%20website%20bisnis";

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      {/* Floating Card Popup if opened */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-88 bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden animate-in slide-in-from-bottom-3 duration-150">
          {/* Header Card */}
          <div className="bg-[#070F1E] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#0047FF] text-white flex items-center justify-center font-bold">
                <MessageCircle className="w-5 h-5" />
              </div>

              <div>
                <div className="font-bold text-xs font-sans">Konsultasi 3Biru Digital</div>
                <div className="text-[11px] text-emerald-400 flex items-center gap-1 font-mono">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse" />
                  <span>Online (Respon Cepat)</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white p-1 rounded-full transition-colors"
              aria-label="Tutup Chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body Message */}
          <div className="p-4 bg-slate-50 space-y-2.5 text-xs text-slate-800">
            <div className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-1.5 shadow-sm">
              <p className="font-bold text-[#070F1E]">
                Halo Pemilik Bisnis! 👋
              </p>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Ada yang bisa kami bantu seputar pembuatan website bisnis, katalog produk, atau integrasi order WhatsApp otomatis?
              </p>
              <p className="text-[11px] text-slate-400 text-right pt-1 font-mono">
                Konsultasi gratis 100%
              </p>
            </div>
          </div>

          {/* Quick Action Button */}
          <div className="p-3.5 bg-white border-t border-slate-100">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#0047FF] hover:bg-[#0038D1] text-white py-2.5 px-4 text-xs font-bold rounded-xl transition-all shadow-sm font-mono"
            >
              <Send className="w-3.5 h-3.5" />
              <span>MULAI CHAT VIA WHATSAPP</span>
            </a>
          </div>
        </div>
      )}

      {/* Persistent Floating Circle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative group p-3.5 bg-[#0047FF] hover:bg-[#0038D1] text-white rounded-full shadow-lg transition-all active:scale-95"
        aria-label="Buka Chat WhatsApp"
      >
        <MessageCircle className="w-6 h-6 text-white" />

        {/* Online Indicator Badge */}
        <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white" />

        {/* Tooltip on Hover */}
        {!isOpen && (
          <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 hidden sm:block whitespace-nowrap bg-[#070F1E] text-white px-3 py-1.5 text-xs rounded-lg shadow-md pointer-events-none font-mono">
            Chat WhatsApp
          </span>
        )}
      </button>
    </div>
  );
}
