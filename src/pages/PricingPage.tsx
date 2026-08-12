import React from 'react';
import { SiteSettings } from '../types';
import { PriceListCard } from '../components/PriceListCard';
import { Clock, Calendar, CheckCircle, Info } from 'lucide-react';

interface PricingPageProps {
  settings: SiteSettings;
  onOpenBooking: () => void;
}

export const PricingPage: React.FC<PricingPageProps> = ({ settings, onOpenBooking }) => {
  return (
    <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 text-center">
        <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
          Transparan & Hemat
        </span>
        <h1 className="font-serif-display font-bold text-3xl sm:text-4xl text-white mt-3">
          DAFTAR HARGA MILENIAL ROOM
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto mt-2">
          Pilihan tarif penyewaan kamar apartemen Sentul Tower untuk paket Transit jam-jaman maupun Full Day Menginap.
        </p>
      </div>

      {/* Main Price Cards */}
      <PriceListCard prices={settings.defaultPrices} onOpenBooking={onOpenBooking} />

      {/* Comparison Table */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-4">
        <h3 className="font-serif-display font-bold text-xl text-white">Ringkasan Pilihan Paket</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-amber-400 uppercase tracking-wider font-semibold">
              <tr>
                <th className="p-3.5 rounded-l-xl">Jenis Sewa</th>
                <th className="p-3.5">Durasi</th>
                <th className="p-3.5">Peruntukan</th>
                <th className="p-3.5 rounded-r-xl">Harga Default</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              <tr>
                <td className="p-3.5 font-bold text-white">Transit 3 Jam</td>
                <td className="p-3.5">3 Jam Fleksibel</td>
                <td className="p-3.5">Istirahat singkat / mandi segar</td>
                <td className="p-3.5 font-bold text-amber-400">Rp150.000</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-white">Transit 4 Jam</td>
                <td className="p-3.5">4 Jam Fleksibel</td>
                <td className="p-3.5">Transit santai & kerja remote</td>
                <td className="p-3.5 font-bold text-amber-400">Rp200.000</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-white">Transit 6 Jam</td>
                <td className="p-3.5">6 Jam Fleksibel</td>
                <td className="p-3.5">Istirahat panjang siang/malam</td>
                <td className="p-3.5 font-bold text-amber-400">Rp220.000</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-white">Full Day Weekday</td>
                <td className="p-3.5">14:00 - 12:00 Besok</td>
                <td className="p-3.5">Menginap harian (Senin - Kamis)</td>
                <td className="p-3.5 font-bold text-amber-400">Rp300.000</td>
              </tr>
              <tr>
                <td className="p-3.5 font-bold text-white">Full Day Weekend</td>
                <td className="p-3.5">14:00 - 12:00 Besok</td>
                <td className="p-3.5">Menginap akhir pekan (Jumat - Minggu)</td>
                <td className="p-3.5 font-bold text-amber-400">Rp350.000</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
