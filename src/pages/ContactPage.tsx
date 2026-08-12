import React from 'react';
import { SiteSettings } from '../types';
import { MapPin, Phone, MessageCircle, Building2, ExternalLink, Clock, ShieldCheck } from 'lucide-react';
import { createWhatsAppUrl, generateGeneralInquiryWhatsAppMessage } from '../utils/whatsapp';

interface ContactPageProps {
  settings: SiteSettings;
}

export const ContactPage: React.FC<ContactPageProps> = ({ settings }) => {
  const waUrl = createWhatsAppUrl(
    settings.whatsappAdminNumber,
    generateGeneralInquiryWhatsAppMessage()
  );

  return (
    <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 text-center">
        <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
          Hubungi Kami
        </span>
        <h1 className="font-serif-display font-bold text-3xl sm:text-4xl text-white mt-3">
          KONTAK MILENIAL ROOM
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto mt-2">
          Kami siap melayani kebutuhan informasi dan konfirmasi penyewaan kamar apartemen Anda 24 Jam.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Left: Info Card */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-slate-800">
            <div className="w-12 h-12 rounded-2xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-serif-display font-bold text-2xl text-white">
                {settings.siteName || 'MILENIAL ROOM'}
              </h2>
              <p className="text-xs text-amber-400 font-medium">
                {settings.tagline || 'Sentul Tower Apartemen | Transit & Harian'}
              </p>
            </div>
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-slate-300">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-white block">Alamat Apartemen:</span>
                <p className="leading-relaxed text-slate-400 mt-0.5">
                  {settings.address || 'Sentul Tower Apartment, Jl. Babakan Madang, Kabupaten Bogor, Jawa Barat'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <span className="font-bold text-white block">Nomor WhatsApp Admin:</span>
                <span className="text-emerald-400 font-mono font-semibold">+ {settings.whatsappAdminNumber}</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-amber-400 shrink-0" />
              <div>
                <span className="font-bold text-white block">Jam Operasional Layanan:</span>
                <span className="text-slate-400">Setiap Hari 24 Jam (Layanan Check-in Fleksibel)</span>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 active:scale-95 transition-all"
            >
              <MessageCircle className="w-5 h-5 fill-slate-950/20" />
              <span>CHAT WHATSAPP</span>
            </a>
          </div>
        </div>

        {/* Right: Map Placeholder / Info */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4">
          <h3 className="font-serif-display font-bold text-xl text-white">Petunjuk Arah & Lokasi</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Sentul Tower Apartemen terletak di kawasan emas Sentul City. Berjarak kurang dari 5 menit dari pintu Tol Sentul Selatan / Sirkuit Sentul, AEON Mall Sentul, dan Pasar Ah Poong.
          </p>

          <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-slate-800 bg-slate-950">
            <img
              src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80"
              alt="Peta Lokasi Sentul Tower"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 text-center">
              <div className="space-y-2">
                <MapPin className="w-8 h-8 text-amber-400 mx-auto" />
                <p className="text-xs font-bold text-white">Google Maps Sentul Tower Apartemen</p>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(settings.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 text-slate-950 font-bold text-xs shadow-md"
                >
                  <span>Buka di Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
