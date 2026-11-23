"use client";

import { useState } from "react";
import { QrCode, PhoneCall, Copy, Check, MessageCircle, FileText } from "lucide-react";

interface DigitalQrCardProps {
  imageSrc?: string;
  size?: "normal" | "large";
}

export default function DigitalQrCard({ imageSrc = "/Qr.jpg" }: DigitalQrCardProps) {
  const [copied, setCopied] = useState(false);
  const upiId = "bom250701315428@mahb";

  const handleCopyUpi = () => {
    try {
      navigator.clipboard.writeText(upiId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.error("Clipboard copy failed", e);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-4 sm:p-6 border-2 border-gold-600 shadow-xl space-y-4 text-center relative overflow-hidden w-full">
      {/* Header */}
      <div className="navy-header -mx-4 sm:-mx-6 -mt-4 sm:-mt-6 p-4 text-white flex items-center justify-between border-b-2 border-gold-600 shadow-sm">
        <div className="flex items-center gap-2 font-black text-sm sm:text-base">
          <QrCode className="w-5 h-5 text-gold-400 shrink-0" />
          <span>Niyaz e Hussain Payment QR Code</span>
        </div>
        <span className="px-2.5 py-1 bg-gold-600 text-white rounded-full text-[10px] font-black uppercase tracking-wider shadow shrink-0">
          Payment QR
        </span>
      </div>

      <p className="font-bold text-xs sm:text-sm text-gold-800 leading-snug">
        Aa QR code si aap Niyaz e Hussain ma raqam ada kari sako cho.
      </p>

      {/* Full Width Front Display of Uploaded QR Photo */}
      <div className="p-3 sm:p-5 bg-white rounded-3xl border-2 border-navy-950 shadow-xl w-full">
        <img
          src={imageSrc}
          alt="Niyaz e Hussain Payment QR Code"
          className="w-full h-auto max-h-[650px] object-contain mx-auto rounded-2xl"
        />
      </div>

      {/* Prominent Copyable UPI ID Box */}
      <div className="p-3.5 sm:p-4 rounded-2xl bg-amber-50 border-2 border-gold-500 flex flex-wrap items-center justify-between gap-3 shadow-md">
        <div className="text-left space-y-0.5">
          <span className="text-[10px] sm:text-xs font-black uppercase tracking-wider text-amber-900 block">
            Direct Bank UPI ID:
          </span>
          <span className="font-mono font-black text-sm sm:text-base text-navy-950 select-all tracking-tight">
            {upiId}
          </span>
        </div>

        <button
          onClick={handleCopyUpi}
          type="button"
          className={`w-full sm:w-auto px-4 py-2.5 rounded-xl text-xs font-black transition flex items-center justify-center gap-1.5 shadow border ${
            copied
              ? "bg-emerald-600 text-white border-emerald-500"
              : "bg-gold-600 hover:bg-gold-700 text-white border-gold-400 active:scale-95"
          }`}
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-white shrink-0" />
              <span>UPI ID Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 text-white shrink-0" />
              <span>Copy UPI ID</span>
            </>
          )}
        </button>
      </div>

      {/* Organized Payment Guidelines & Contact */}
      <div className="space-y-2.5 text-left text-xs">
        {/* Step 1: Cash Envelope / Cover */}
        <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-cream-100/90 border border-cream-300">
          <div className="p-1.5 rounded-xl bg-gold-200 text-gold-900 shrink-0 mt-0.5">
            <FileText className="w-4 h-4 text-navy-900" />
          </div>
          <div>
            <span className="font-black text-navy-950 text-xs sm:text-sm block">Cash Cover / Envelope</span>
            <p className="text-slate-700 font-semibold text-[11px] sm:text-xs leading-relaxed mt-0.5">
              Cover per Aapnu <strong>NAME</strong> ane <strong>ITS number</strong> zaroor likhwu.
            </p>
          </div>
        </div>

        {/* Step 2: WhatsApp Screenshot & Assistance */}
        <div className="p-3.5 rounded-2xl bg-cream-100/90 border border-cream-300 space-y-3">
          <div className="flex items-start gap-2.5">
            <div className="p-1.5 rounded-xl bg-emerald-100 text-emerald-800 shrink-0 mt-0.5">
              <MessageCircle className="w-4 h-4 text-emerald-700" />
            </div>
            <div className="flex-1 min-w-0">
              <span className="font-black text-navy-950 text-xs sm:text-sm block">Payment Screenshot & Assistance</span>
              <p className="text-slate-700 font-semibold text-[11px] sm:text-xs leading-relaxed mt-0.5">
                Payment kidha baad payment nu screenshot aa number par WhatsApp karye:
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-white border border-cream-300 shadow-sm space-y-3">
            <div className="space-y-0.5">
              <div className="flex items-center justify-between">
                <span className="font-black text-navy-950 text-sm">Hozefa Bhai Timbawala</span>
                <span className="text-[11px] font-bold text-slate-500">Jamaat Member</span>
              </div>
              <p className="text-xs font-semibold text-slate-600">
                Contact: <strong className="font-mono font-black text-navy-950">+91 98235 63647</strong>
              </p>
            </div>

            {/* Stacked Vertical Action Buttons */}
            <div className="flex flex-col gap-2 pt-1">
              <a
                href="https://wa.me/919823563647?text=Afzalus%20Salaam%2C%20here%20is%20my%20Niyaz%20payment%20screenshot"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-11 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition active:scale-[0.98]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>Send Screenshot on WhatsApp</span>
              </a>
              <a
                href="tel:+919823563647"
                className="w-full h-10 px-4 rounded-xl bg-cream-100 hover:bg-cream-200 text-navy-950 font-bold text-xs flex items-center justify-center gap-2 border border-cream-300 transition active:scale-[0.98]"
              >
                <PhoneCall className="w-4 h-4 text-navy-900 shrink-0" />
                <span>Call +91 98235 63647</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
