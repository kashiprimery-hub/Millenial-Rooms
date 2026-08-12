import React from 'react';
import { SiteSettings } from '../types';
import { 
  Wifi, Wind, Tv, Bath, Flame, Bed, Waves, Car, Utensils, ShieldCheck, CheckCircle2 
} from 'lucide-react';

interface FacilitiesPageProps {
  settings: SiteSettings;
  onOpenBooking: () => void;
}

export const FacilitiesPage: React.FC<FacilitiesPageProps> = ({ settings, onOpenBooking }) => {
  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'Wifi': return <Wifi className="w-6 h-6 text-amber-400" />;
      case 'Wind': return <Wind className="w-6 h-6 text-amber-400" />;
      case 'Tv': return <Tv className="w-6 h-6 text-amber-400" />;
      case 'Bath': return <Bath className="w-6 h-6 text-amber-400" />;
      case 'Flame': return <Flame className="w-6 h-6 text-amber-400" />;
      case 'Bed': return <Bed className="w-6 h-6 text-amber-400" />;
      case 'Waves': return <Waves className="w-6 h-6 text-amber-400" />;
      case 'Car': return <Car className="w-6 h-6 text-amber-400" />;
      case 'Utensils': return <Utensils className="w-6 h-6 text-amber-400" />;
      default: return <ShieldCheck className="w-6 h-6 text-amber-400" />;
    }
  };

  return (
    <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 text-center">
        <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
          Kenyamanan Maksimal
        </span>
        <h1 className="font-serif-display font-bold text-3xl sm:text-4xl text-white mt-3">
          FASILITAS MILENIAL ROOM
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto mt-2">
          Nikmati berbagai fasilitas pendukung dalam kamar dan area Sentul Tower Apartemen untuk pengalaman menginap yang menyenangkan.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {settings.facilities.map((facility) => (
          <div
            key={facility.id}
            className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 hover:border-amber-400/50 transition-all space-y-3"
          >
            <div className="w-12 h-12 rounded-xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center">
              {getIconComponent(facility.icon)}
            </div>
            <h3 className="font-serif-display font-bold text-lg text-white">{facility.name}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">{facility.description}</p>
          </div>
        ))}
      </div>

      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="font-serif-display font-bold text-2xl text-white">
            Ingin Mengakses Semua Fasilitas Ini?
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Pesan kamar Studio, 1 Bedroom, atau 2 Bedroom di Sentul Tower sekarang via WhatsApp.
          </p>
        </div>
        <button
          onClick={onOpenBooking}
          className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider shrink-0 cursor-pointer"
        >
          BOOKING SEKARANG
        </button>
      </div>
    </div>
  );
};
