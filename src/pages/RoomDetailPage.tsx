import React, { useState } from 'react';
import { 
  Users, Maximize2, Bed, Bath, Wifi, Wind, Tv, Flame, MessageCircle, 
  CalendarCheck, CheckCircle2, ShieldCheck, AlertCircle, Sparkles, 
  Utensils, Car, Waves, ArrowLeft, Image as ImageIcon, Info
} from 'lucide-react';
import { Room, SiteSettings } from '../types';
import { formatIDR, createWhatsAppUrl } from '../utils/whatsapp';
import { RoomGalleryModal } from '../components/RoomGalleryModal';

interface RoomDetailPageProps {
  room: Room;
  settings: SiteSettings;
  onBack: () => void;
  onOpenBooking: (room: Room) => void;
}

export const RoomDetailPage: React.FC<RoomDetailPageProps> = ({
  room,
  settings,
  onBack,
  onOpenBooking,
}) => {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const isAvailable = room.status === 'AVAILABLE';

  const waInquiryMsg = `Halo Milenial Room, saya ingin menanyakan ketersediaan kamar ${room.name} (Unit: ${room.unitNumber}) di Sentul Tower.`;
  const waUrl = createWhatsAppUrl(settings.whatsappAdminNumber, waInquiryMsg);

  // Icon mapping helper
  const getFacilityIcon = (facilityName: string) => {
    const lower = facilityName.toLowerCase();
    if (lower.includes('wifi') || lower.includes('internet')) return <Wifi className="w-4 h-4 text-amber-400" />;
    if (lower.includes('ac') || lower.includes('air conditioner')) return <Wind className="w-4 h-4 text-amber-400" />;
    if (lower.includes('tv') || lower.includes('streaming')) return <Tv className="w-4 h-4 text-amber-400" />;
    if (lower.includes('panas') || lower.includes('heater')) return <Flame className="w-4 h-4 text-amber-400" />;
    if (lower.includes('dapur') || lower.includes('minibar')) return <Utensils className="w-4 h-4 text-amber-400" />;
    if (lower.includes('kolam') || lower.includes('pool')) return <Waves className="w-4 h-4 text-amber-400" />;
    if (lower.includes('parkir') || lower.includes('car')) return <Car className="w-4 h-4 text-amber-400" />;
    return <CheckCircle2 className="w-4 h-4 text-amber-400" />;
  };

  return (
    <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors text-xs font-semibold"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Kembali ke Daftar Kamar</span>
      </button>

      {/* Main Room Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Image Gallery & Photos */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 shadow-2xl group">
            <img
              src={room.images[selectedImageIndex] || room.mainImage}
              alt={room.name}
              className="w-full h-full object-cover"
            />
            <button
              onClick={() => setGalleryOpen(true)}
              className="absolute bottom-4 right-4 bg-slate-950/80 backdrop-blur-md border border-slate-700 text-white hover:text-amber-300 px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 shadow-lg"
            >
              <ImageIcon className="w-4 h-4" />
              <span>Lihat Semua Foto ({room.images.length})</span>
            </button>
          </div>

          {/* Thumbnails list */}
          {room.images.length > 1 && (
            <div className="grid grid-cols-5 sm:grid-cols-5 lg:grid-cols-10 gap-2">
              {room.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`relative aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all ${
                    idx === selectedImageIndex
                      ? 'border-amber-400 scale-105 shadow-md shadow-amber-400/20 z-10'
                      : 'border-slate-800 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Thumb ${idx + 1}`} className="w-full h-full object-cover" />
                  <span className="absolute bottom-0.5 right-0.5 bg-slate-950/80 text-[8px] text-amber-300 px-1 rounded font-mono">
                    {idx + 1}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Room Details & Booking Action */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
            {/* Title & Badges */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-bold px-2.5 py-0.5 rounded-full">
                  {room.type}
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  Unit: {room.unitNumber}
                </span>
              </div>
              <h1 className="font-serif-display font-bold text-2xl sm:text-3xl text-white">
                {room.name}
              </h1>
              <div className="pt-2 flex items-center gap-2">
                {isAvailable ? (
                  <span className="inline-flex items-center gap-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold px-2.5 py-1 rounded-lg">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> STATUS: TERSEDIA
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold px-2.5 py-1 rounded-lg">
                    <AlertCircle className="w-3.5 h-3.5 text-rose-400" /> STATUS: {room.status}
                  </span>
                )}
              </div>
            </div>

            {/* Quick Specs Grid */}
            <div className="grid grid-cols-2 gap-2 text-xs text-slate-200 bg-slate-950 p-3.5 rounded-xl border border-slate-800">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Kapasitas: {room.capacity} Tamu</span>
              </div>
              <div className="flex items-center gap-2">
                <Maximize2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Luas: {room.area}</span>
              </div>
              <div className="flex items-center gap-2">
                <Bed className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{room.beds}</span>
              </div>
              <div className="flex items-center gap-2">
                <Bath className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{room.bathrooms} Kamar Mandi</span>
              </div>
            </div>

            {/* Price Breakdown */}
            <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-2">
              <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-2">
                Pilihan Harga Unit Ini:
              </h3>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span>Transit 3 Jam:</span>
                  <span className="font-bold text-white">{formatIDR(room.prices.transit3h)}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Transit 4 Jam:</span>
                  <span className="font-bold text-white">{formatIDR(room.prices.transit4h)}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Transit 6 Jam:</span>
                  <span className="font-bold text-white">{formatIDR(room.prices.transit6h)}</span>
                </div>
                <div className="flex justify-between text-slate-300 pt-1 border-t border-slate-800">
                  <span>Permalam Weekday:</span>
                  <span className="font-bold text-amber-400">{formatIDR(room.prices.weekday)}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Permalam Weekend:</span>
                  <span className="font-bold text-amber-400">{formatIDR(room.prices.weekend)}</span>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="space-y-2 pt-2">
              <button
                onClick={() => onOpenBooking(room)}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-amber-500/25 active:scale-95 cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>BOOKING SEKARANG</span>
              </button>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/40 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 fill-emerald-400/20" />
                <span>CHAT WHATSAPP</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Description & Facilities Tabs / Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
        {/* Description & Rules */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
            <h3 className="font-serif-display font-bold text-xl text-white">Deskripsi Unit</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {room.description}
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
            <h3 className="font-serif-display font-bold text-xl text-white">Peraturan & Ketentuan Kamar</h3>
            <ul className="space-y-2 text-xs text-slate-300">
              {room.rules.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Facilities Grid */}
        <div className="lg:col-span-5">
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="font-serif-display font-bold text-xl text-white">Fasilitas Unit</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {room.facilities.map((fac, idx) => (
                <div key={idx} className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                  {getFacilityIcon(fac)}
                  <span className="text-xs text-slate-200 font-medium">{fac}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Modal */}
      <RoomGalleryModal
        isOpen={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        title={room.name}
        images={room.images}
        initialIndex={selectedImageIndex}
      />
    </div>
  );
};
