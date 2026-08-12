import React from 'react';
import { MessageCircle } from 'lucide-react';
import { createWhatsAppUrl, generateGeneralInquiryWhatsAppMessage } from '../utils/whatsapp';

interface FloatingWhatsAppProps {
  whatsappNumber: string;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ whatsappNumber }) => {
  const waUrl = createWhatsAppUrl(
    whatsappNumber,
    generateGeneralInquiryWhatsAppMessage()
  );

  return (
    <div className="fixed bottom-5 right-5 z-40 group flex flex-col items-end">
      {/* Tooltip */}
      <div className="mb-2 hidden sm:block opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
        <div className="bg-slate-900 border border-slate-700 text-slate-100 text-xs font-semibold px-3 py-1.5 rounded-lg shadow-xl whitespace-nowrap flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>Chat Admin WhatsApp (Respon Cepat)</span>
        </div>
      </div>

      {/* Button */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat WhatsApp Milenial Room"
        className="relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-tr from-emerald-600 via-emerald-500 to-green-400 text-white shadow-xl shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:scale-105 active:scale-95 transition-all duration-300 group focus:outline-none"
      >
        {/* Glowing pulse ring */}
        <span className="absolute inset-0 rounded-full bg-emerald-400 opacity-40 animate-ping pointer-events-none" />

        {/* Online Status Dot */}
        <span className="absolute top-1 right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-slate-950 z-10" />

        <MessageCircle className="w-8 h-8 sm:w-9 sm:h-9 fill-white text-emerald-600 relative z-10" />
      </a>
    </div>
  );
};
