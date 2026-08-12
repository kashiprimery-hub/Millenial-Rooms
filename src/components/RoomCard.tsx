import React from 'react';
import { Users, Maximize2, Bed, Bath, Wifi, Wind, Tv, Sparkles, CalendarCheck, Info, CheckCircle2, AlertCircle } from 'lucide-react';
import { Room } from '../types';
import { formatIDR } from '../utils/whatsapp';

interface RoomCardProps {
  room: Room;
  onSelectDetail: (room: Room) => void;
  onSelectBooking: (room: Room) => void;
}

export const RoomCard: React.FC<RoomCardProps> = ({
  room,
  onSelectDetail,
  onSelectBooking,
}) => {
  const lowestPrice = Math.min(
    room.prices.transit3h || 150000,
    room.prices.transit4h || 200000,
    room.prices.weekday || 300000
  );

  const isAvailable = room.status === 'AVAILABLE';

  return (
    <div className="group bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden hover:border-amber-500/40 transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/10 flex flex-col h-full">
      {/* Room Image Header */}
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
        <img
          src={room.mainImage || room.images[0]}
          alt={room.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

        {/* Room Type Badge */}
        <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md border border-amber-500/30 text-amber-300 text-xs font-bold px-3 py-1 rounded-lg shadow-md flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>{room.type}</span>
        </div>

        {/* Availability Badge */}
        <div className="absolute top-3 right-3">
          {isAvailable ? (
            <span className="bg-emerald-500/90 backdrop-blur-md text-slate-950 font-bold text-[11px] px-2.5 py-1 rounded-lg shadow-md flex items-center gap-1 uppercase tracking-wider">
              <CheckCircle2 className="w-3.5 h-3.5" /> TERSEDIA
            </span>
          ) : (
            <span className="bg-rose-500/90 backdrop-blur-md text-white font-bold text-[11px] px-2.5 py-1 rounded-lg shadow-md flex items-center gap-1 uppercase tracking-wider">
              <AlertCircle className="w-3.5 h-3.5" /> {room.status === 'BOOKED' ? 'DIBOOKING' : room.status}
            </span>
          )}
        </div>

        {/* Unit Number Label */}
        <div className="absolute bottom-3 left-3 text-xs text-slate-300 font-mono bg-slate-950/70 backdrop-blur-sm px-2.5 py-1 rounded-md border border-slate-800">
          Unit: {room.unitNumber}
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-serif-display text-lg sm:text-xl font-bold text-white group-hover:text-amber-300 transition-colors line-clamp-1 mb-1.5">
            {room.name}
          </h3>
          <p className="text-xs text-slate-400 line-clamp-2 mb-4 leading-relaxed">
            {room.description}
          </p>

          {/* Room Features Grid */}
          <div className="grid grid-cols-2 gap-2 text-xs text-slate-300 bg-slate-950/50 p-3 rounded-xl border border-slate-800/60 mb-4">
            <div className="flex items-center gap-2">
              <Users className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="truncate">Kapasitas: {room.capacity} Orang</span>
            </div>
            <div className="flex items-center gap-2">
              <Maximize2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="truncate">Luas: {room.area}</span>
            </div>
            <div className="flex items-center gap-2">
              <Bed className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="truncate">{room.beds}</span>
            </div>
            <div className="flex items-center gap-2">
              <Bath className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="truncate">{room.bathrooms} Kamar Mandi</span>
            </div>
          </div>

          {/* Quick Facility Icons */}
          <div className="flex items-center gap-3 text-xs text-slate-400 mb-4">
            <span className="text-[11px] text-slate-400">Fasilitas:</span>
            <div className="flex items-center gap-2 text-amber-300">
              <Wifi className="w-3.5 h-3.5" title="WiFi" />
              <Wind className="w-3.5 h-3.5" title="AC" />
              <Tv className="w-3.5 h-3.5" title="Smart TV" />
              <span className="text-[10px] text-slate-400">+{Math.max(0, room.facilities.length - 3)} lainnya</span>
            </div>
          </div>
        </div>

        {/* Price & Action Buttons */}
        <div className="pt-3 border-t border-slate-800/80">
          <div className="flex items-baseline justify-between mb-3">
            <span className="text-xs text-slate-400 font-medium">Transit Mulai Dari:</span>
            <div className="text-right">
              <span className="font-serif-display font-bold text-xl text-amber-400">
                {formatIDR(lowestPrice)}
              </span>
              <span className="text-[10px] text-slate-400 block">/ 3 Jam</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onSelectDetail(room)}
              className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors border border-slate-700/60 active:scale-95"
            >
              <Info className="w-3.5 h-3.5" />
              <span>DETAIL</span>
            </button>
            <button
              onClick={() => onSelectBooking(room)}
              className="py-2.5 px-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-md shadow-amber-500/20 active:scale-95 cursor-pointer"
            >
              <CalendarCheck className="w-3.5 h-3.5" />
              <span>BOOKING</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
