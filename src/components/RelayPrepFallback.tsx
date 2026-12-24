"use client";

import {
  MessageCircle,
  Clock,
  ArrowRight,
  CheckCircle2,
  Radio,
} from "lucide-react";

export default function RelayPrepFallback() {
  return (
    <div className="max-w-2xl mx-auto">
      <section className="bg-white rounded-3xl border-2 border-gold-600 shadow-2xl overflow-hidden">
        {/* Top Navy & Gold Header */}
        <div className="navy-header px-5 py-5 sm:px-8 sm:py-6 text-white text-center relative overflow-hidden border-b-2 border-gold-600">
          <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-gold-500/10 blur-2xl pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-amber-400/10 blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center gap-2.5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-black bg-white/10 text-amber-200 border border-gold-500/50">
              <img
                src="/logo.jpg"
                alt="Anjuman E Najmi Khopoli"
                className="w-4 h-4 rounded-full object-cover border border-gold-400"
              />
              <span>Anjuman E Najmi Khopoli</span>
            </span>

            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/20 border border-amber-400/60 text-amber-200 text-[11px] font-black uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse shrink-0" />
              <span>Preparations Underway</span>
            </div>
          </div>
        </div>

        {/* Unified Infographic + Message Body */}
        <div className="p-5 sm:p-8 space-y-6 text-center">
          {/* Suitable Single-Scene Infographic */}
          <div className="rounded-2xl overflow-hidden border border-cream-300 bg-cream-50 shadow-sm">
            <img
              src="/prep-infographic.jpg?v=2"
              alt="Khopoli Relay Centre preparations underway — finalizing venue and event details, updates via WhatsApp"
              className="w-full h-auto object-cover"
            />
          </div>

          {/* Single Unified Message */}
          <div className="space-y-3">
            <h1 className="text-xl sm:text-2xl font-black text-navy-950 tracking-tight leading-snug">
              Relay Centre Not Confirmed Yet
            </h1>
            <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed max-w-lg mx-auto">
              Preparations are currently underway as we finalize the venue and
              event details. We will inform all Mumineen via{" "}
              <strong className="text-emerald-700 font-extrabold">
                WhatsApp
              </strong>{" "}
              as soon as everything is confirmed.
            </p>
          </div>

          {/* Compact Key Info Strip */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-bold">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 text-amber-900 border border-amber-300">
              <Clock className="w-3.5 h-3.5 text-amber-700 shrink-0" />
              <span>Preparations Underway</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cream-100 text-navy-900 border border-cream-300">
              <Radio className="w-3.5 h-3.5 text-gold-600 shrink-0" />
              <span>Finalizing Details</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-900 border border-emerald-200">
              <MessageCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Updates via WhatsApp</span>
            </span>
          </div>

          {/* WhatsApp Action Buttons */}
          <div className="pt-2 border-t border-cream-200 space-y-3">
            <div className="flex flex-col sm:flex-row gap-2.5">
              <a
                href="https://chat.whatsapp.com/Ip8Eic5EwiW896g96RnqaC"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm transition flex items-center justify-center gap-2 shadow-md active:scale-[0.99]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>Join Official WhatsApp Group</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>

              <a
                href="https://wa.me/919403825153?text=Assalamu%20Alaikum,%20I%20have%20a%20query%20regarding%20Khopoli%20Relay%20Centre"
                target="_blank"
                rel="noopener noreferrer"
                className="sm:w-auto py-3 px-4 rounded-xl bg-cream-100 hover:bg-cream-200 text-navy-950 font-bold text-xs sm:text-sm border border-cream-300 transition flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Contact Support</span>
              </a>
            </div>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Thank you for your patience and cooperation.</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
