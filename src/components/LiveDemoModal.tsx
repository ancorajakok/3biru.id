"use client";

import React, { useState } from "react";
import {
  X,
  ExternalLink,
  MessageCircle,
  Smartphone,
  Laptop,
  CheckCircle,
  MapPin,
  Globe,
  RefreshCw,
} from "lucide-react";

export interface ProjectData {
  id: string;
  title: string;
  category:
    | "kuliner"
    | "klinik"
    | "fnb"
    | "bangunan"
    | "perhotelan"
    | "otomotif"
    | "retail"
    | "jasa"
    | "travel"
    | "properti"
    | "beauty"
    | "florist"
    | "kreatif"
    | "produksi"
    | "petshop"
    | "olahraga"
    | "event"
    | "edukasi"
    | "interior"
    | "legal";
  categoryLabel: string;
  tagline: string;
  description: string;
  badge: string;
  url: string;
  liveUrl: string;
  stats: string;
  features: string[];
  client: string;
  location: string;
  whatsappMessage: string;
}

interface LiveDemoModalProps {
  project: ProjectData | null;
  onClose: () => void;
}

export default function LiveDemoModal({ project, onClose }: LiveDemoModalProps) {
  const [deviceView, setDeviceView] = useState<"desktop" | "mobile">("desktop");
  const [iframeKey, setIframeKey] = useState(0);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 md:p-6 animate-in fade-in duration-150">
      <div className="bg-white w-full max-w-6xl rounded-2xl border border-slate-200 shadow-2xl flex flex-col max-h-[94vh] overflow-hidden">
        
        {/* Modal Top Bar - Clean Browser Window Style */}
        <div className="bg-[#0B1528] text-white px-4 sm:px-6 py-3 flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <span className="flex gap-1.5 items-center">
              <span className="w-3 h-3 rounded-full bg-rose-500 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
            </span>

            {/* Live URL Pill */}
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-slate-200 bg-slate-800/90 hover:bg-[#0052FF] hover:text-white px-3 py-1 rounded-full border border-slate-700 flex items-center gap-1.5 transition-colors font-mono"
              title="Buka Website di Tab Baru"
            >
              <Globe className="w-3.5 h-3.5 text-blue-400" />
              <span className="truncate max-w-[200px] sm:max-w-[320px]">{project.url}</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>

            <span className="hidden md:inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#0052FF] text-white">
              {project.badge}
            </span>
          </div>

          {/* Controls: Device switcher, Refresh, Tab Baru, Close */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Desktop / Mobile Switcher */}
            <div className="hidden sm:flex items-center bg-slate-800 rounded-lg border border-slate-700 p-0.5">
              <button
                onClick={() => setDeviceView("desktop")}
                className={`p-1.5 px-2.5 text-xs font-semibold rounded-md flex items-center gap-1.5 transition-colors ${
                  deviceView === "desktop"
                    ? "bg-[#0052FF] text-white"
                    : "text-slate-400 hover:text-white"
                }`}
                title="Tampilan Desktop"
              >
                <Laptop className="w-3.5 h-3.5" />
                <span>Desktop</span>
              </button>
              <button
                onClick={() => setDeviceView("mobile")}
                className={`p-1.5 px-2.5 text-xs font-semibold rounded-md flex items-center gap-1.5 transition-colors ${
                  deviceView === "mobile"
                    ? "bg-[#0052FF] text-white"
                    : "text-slate-400 hover:text-white"
                }`}
                title="Tampilan HP / Mobile"
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Mobile</span>
              </button>
            </div>

            {/* Refresh Frame */}
            <button
              onClick={() => setIframeKey((k) => k + 1)}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
              title="Muat Ulang Tampilan"
            >
              <RefreshCw className="w-4 h-4" />
            </button>

            {/* Open in New Tab Button */}
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center gap-1.5 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-white px-3 py-1.5 rounded-lg border border-slate-700 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Buka di Tab Baru</span>
            </a>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-rose-600 rounded-lg transition-colors ml-1"
              aria-label="Tutup Pratinjau"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Info Sub-header */}
        <div className="bg-slate-50 px-4 sm:px-6 py-2.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-[#0052FF]">
              {project.categoryLabel}
            </span>
            <span className="text-slate-300">•</span>
            <span className="font-bold text-slate-900">{project.title}</span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-600 flex items-center gap-1 text-[11px]">
              <MapPin className="w-3.5 h-3.5 text-rose-500" />
              <span>{project.location}</span>
            </span>
          </div>

          <div className="text-[11px] font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>{project.stats}</span>
          </div>
        </div>

        {/* Iframe Screen Container */}
        <div className="flex-1 bg-slate-900/90 p-2 sm:p-4 flex items-center justify-center overflow-auto min-h-[460px]">
          <div
            className={`transition-all duration-300 bg-white shadow-xl overflow-hidden ${
              deviceView === "mobile"
                ? "w-[390px] h-[720px] max-h-[78vh] rounded-[28px] border-4 border-slate-800 shadow-2xl"
                : "w-full h-full min-h-[520px] rounded-lg border border-slate-700"
            }`}
          >
            <iframe
              key={iframeKey}
              src={project.liveUrl}
              title={`Live Preview - ${project.title}`}
              className="w-full h-full border-0 bg-white"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            />
          </div>
        </div>

        {/* Modal Bottom Action Bar */}
        <div className="bg-white px-4 sm:px-6 py-3 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <p className="text-xs text-slate-600">
            Ingin membuat website fungsional seperti <strong>{project.title}</strong> untuk bisnis Anda?
          </p>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <a
              href={`https://wa.me/6288276784058?text=${encodeURIComponent(
                project.whatsappMessage
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-[#0052FF] hover:bg-[#0042D1] text-white px-4 py-2 rounded-lg text-xs font-semibold shadow-xs transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Tanya Pembuatan Website Serupa</span>
            </a>

            <button
              onClick={onClose}
              className="px-3.5 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors border border-slate-200"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
