import React from 'react';
import { Building2, MessageCircle, MapPin, Phone, Shield, ExternalLink, Heart, FileCode } from 'lucide-react';
import { SiteSettings } from '../types';
import { createWhatsAppUrl, generateGeneralInquiryWhatsAppMessage } from '../utils/whatsapp';

interface FooterProps {
  settings: SiteSettings;
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ settings, onNavigate }) => {
  const waUrl = createWhatsAppUrl(
    settings.whatsappAdminNumber,
    generateGeneralInquiryWhatsAppMessage()
  );

  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 pt-12 pb-8 text-slate-400 text-sm relative overflow-hidden">
      {/* Decorative accent blur */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-slate-900 border border-amber-400/40 p-1 shadow-lg shadow-amber-500/10 flex items-center justify-center overflow-hidden shrink-0">
                <img
                  src={settings.logoUrl || '/logo.jpg'}
                  alt={settings.siteName || 'Milenial Room'}
                  className="w-full h-full object-cover rounded-lg"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h3 className="font-serif-display font-bold text-lg text-white">
                  {settings.siteName || 'MILENIAL ROOM'}
                </h3>
                <p className="text-xs text-amber-400 font-medium">
                  {settings.tagline || 'Sentul Tower Apartemen | Transit & Harian'}
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Layanan penyewaan kamar apartemen modern, bersih, dan privat di Sentul Tower untuk kebutuhan transit jam-jaman maupun harian dengan harga terjangkau.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-xs font-medium hover:bg-emerald-500/25 transition-colors"
              >
                <MessageCircle className="w-4 h-4 fill-emerald-500/20" />
                <span>Chat Admin WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Nav Menu */}
          <div>
            <h4 className="font-semibold text-white text-xs uppercase tracking-wider mb-4 pb-1 border-b border-slate-800">
              Navigasi Halaman
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  onClick={() => onNavigate('/')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Home / Beranda
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/kamar')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Pilihan Kamar (Studio, 1BR, 2BR)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/harga')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Daftar Harga Transit & Harian
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/fasilitas')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Fasilitas Apartemen & Kamar
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/cara-booking')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Cara Booking WhatsApp
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/kontak')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Kontak & Lokasi
                </button>
              </li>
              <li>
                <a
                  href="/blogger-theme.xml"
                  download="milenial-room-blogger-theme.xml"
                  className="text-amber-400 hover:text-amber-300 transition-colors flex items-center gap-1 font-semibold text-xs"
                >
                  <FileCode className="w-3.5 h-3.5" />
                  <span>Tema Blogger XML</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Room Categories */}
          <div>
            <h4 className="font-semibold text-white text-xs uppercase tracking-wider mb-4 pb-1 border-b border-slate-800">
              Tipe Kamar Apartemen
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  onClick={() => onNavigate('/kamar/studio')}
                  className="flex items-center justify-between text-slate-300 hover:text-amber-300 w-full text-left"
                >
                  <span>Kamar Studio (24 m²)</span>
                  <span className="text-[10px] bg-slate-800 text-amber-300 px-1.5 py-0.5 rounded">
                    Mulai 150rb
                  </span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/kamar/1-bedroom')}
                  className="flex items-center justify-between text-slate-300 hover:text-amber-300 w-full text-left"
                >
                  <span>Kamar 1 Bedroom (36 m²)</span>
                  <span className="text-[10px] bg-slate-800 text-amber-300 px-1.5 py-0.5 rounded">
                    Mulai 180rb
                  </span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/kamar/2-bedroom')}
                  className="flex items-center justify-between text-slate-300 hover:text-amber-300 w-full text-left"
                >
                  <span>Kamar 2 Bedroom (48 m²)</span>
                  <span className="text-[10px] bg-slate-800 text-amber-300 px-1.5 py-0.5 rounded">
                    Mulai 250rb
                  </span>
                </button>
              </li>
              <li className="pt-2">
                <button
                  onClick={() => onNavigate('/admin')}
                  className="inline-flex items-center gap-1.5 text-slate-400 hover:text-amber-400 text-xs font-mono"
                >
                  <Shield className="w-3.5 h-3.5" />
                  <span>Akses Dashboard Admin</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Location */}
          <div>
            <h4 className="font-semibold text-white text-xs uppercase tracking-wider mb-4 pb-1 border-b border-slate-800">
              Lokasi & Kontak
            </h4>
            <div className="space-y-3 text-xs">
              <div className="flex gap-2.5 text-slate-300">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  {settings.address || 'Sentul Tower Apartment, Babakan Madang, Kabupaten Bogor'}
                </p>
              </div>
              <div className="flex items-center gap-2.5 text-slate-300">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>WA: +{settings.whatsappAdminNumber}</span>
              </div>
              <div className="pt-2">
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(settings.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-amber-300 hover:underline"
                >
                  <span>Buka Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© 2026 Milenial Room - Sentul Tower Apartemen. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <span className="text-slate-400 font-medium">Bisa Booking Transit & Harian 24 Jam</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
