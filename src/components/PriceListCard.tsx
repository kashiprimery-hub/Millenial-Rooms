import React from 'react';
import { Clock, Calendar, CheckCircle2, Sparkles, MessageSquare } from 'lucide-react';
import { RoomPrices } from '../types';
import { formatIDR } from '../utils/whatsapp';

interface PriceListCardProps {
  prices: RoomPrices;
  onOpenBooking: () => void;
}

export const PriceListCard: React.FC<PriceListCardProps> = ({ prices, onOpenBooking }) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* TRANSIT CARD */}
        <div className="bg-slate-900/90 border border-amber-500/30 rounded-2xl p-6 relative overflow-hidden shadow-xl hover:border-amber-400 transition-all">
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif-display font-bold text-lg text-white">PAKET TRANSIT</h3>
                <p className="text-xs text-amber-400 font-medium">Sewa Jam-Jaman Istirahat</p>
              </div>
            </div>
            <span className="text-[10px] bg-amber-400/20 text-amber-300 font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
              Fleksibel
            </span>
          </div>

          <div className="space-y-3 mb-6">
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
              <div className="flex items-center gap-2 text-xs text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Transit 3 Jam</span>
              </div>
              <span className="font-serif-display font-bold text-lg text-amber-400">
                {formatIDR(prices.transit3h || 150000)}
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
              <div className="flex items-center gap-2 text-xs text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Transit 4 Jam</span>
              </div>
              <span className="font-serif-display font-bold text-lg text-amber-400">
                {formatIDR(prices.transit4h || 200000)}
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
              <div className="flex items-center gap-2 text-xs text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Transit 6 Jam</span>
              </div>
              <span className="font-serif-display font-bold text-lg text-amber-400">
                {formatIDR(prices.transit6h || 220000)}
              </span>
            </div>
          </div>

          <button
            onClick={onOpenBooking}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 active:scale-95 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" />
            <span>BOOKING PAKET TRANSIT</span>
          </button>
        </div>

        {/* MENGINAP / FULL DAY CARD */}
        <div className="bg-slate-900/90 border border-amber-500/30 rounded-2xl p-6 relative overflow-hidden shadow-xl hover:border-amber-400 transition-all">
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-400/10 border border-emerald-400/30 flex items-center justify-center text-emerald-400">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif-display font-bold text-lg text-white">PAKET MENGINAP / FULL DAY</h3>
                <p className="text-xs text-emerald-400 font-medium">Sewa Harian Per Malam</p>
              </div>
            </div>
            <span className="text-[10px] bg-emerald-400/20 text-emerald-300 font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
              Favorit
            </span>
          </div>

          <div className="space-y-3 mb-6">
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
              <div className="flex items-center gap-2 text-xs text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Permalam / Full Day Weekday (Senin - Kamis)</span>
              </div>
              <span className="font-serif-display font-bold text-lg text-amber-400">
                {formatIDR(prices.weekday || 300000)}
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800/80">
              <div className="flex items-center gap-2 text-xs text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Permalam / Full Day Weekend (Jumat - Minggu)</span>
              </div>
              <span className="font-serif-display font-bold text-lg text-amber-400">
                {formatIDR(prices.weekend || 350000)}
              </span>
            </div>
          </div>

          <button
            onClick={onOpenBooking}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-300 hover:to-teal-400 text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 active:scale-95 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" />
            <span>BOOKING PAKET MENGINAP</span>
          </button>
        </div>
      </div>

      {/* Note mandated by spec */}
      <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl text-center text-xs text-slate-400">
        "Harga dapat berbeda berdasarkan tipe kamar, unit, tanggal, jumlah tamu, dan ketersediaan."
      </div>
    </div>
  );
};
