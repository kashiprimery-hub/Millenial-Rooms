import React from 'react';
import { 
  Home, Info, Clock, Calendar, Edit3, MessageSquare, CheckCircle2, ShieldCheck, ArrowRight 
} from 'lucide-react';

interface HowToBookPageProps {
  onOpenBooking: () => void;
}

export const HowToBookPage: React.FC<HowToBookPageProps> = ({ onOpenBooking }) => {
  const steps = [
    {
      num: '1',
      icon: <Home className="w-5 h-5 text-amber-400" />,
      title: 'Pilih Kamar',
      desc: 'Pilih tipe kamar yang Anda inginkan (Studio, 1 Bedroom, atau 2 Bedroom) di daftar kamar.'
    },
    {
      num: '2',
      icon: <Info className="w-5 h-5 text-amber-400" />,
      title: 'Lihat Detail Kamar',
      desc: 'Cek foto unit, kelengkapan fasilitas, kapasitas, serta peraturan unit apartemen.'
    },
    {
      num: '3',
      icon: <Clock className="w-5 h-5 text-amber-400" />,
      title: 'Pilih Jenis Sewa',
      desc: 'Tentukan apakah Anda membutuhkan sewa Transit (3 Jam, 4 Jam, 6 Jam) atau Menginap Full Day (Weekday / Weekend).'
    },
    {
      num: '4',
      icon: <Calendar className="w-5 h-5 text-amber-400" />,
      title: 'Pilih Tanggal & Jam',
      desc: 'Tentukan tanggal check-in dan perkiraan jam kedatangan Anda di Sentul Tower.'
    },
    {
      num: '5',
      icon: <Edit3 className="w-5 h-5 text-amber-400" />,
      title: 'Isi Data Booking',
      desc: 'Masukkan Nama Pemesan dan Nomor WhatsApp aktif untuk konfirmasi pemesanan.'
    },
    {
      num: '6',
      icon: <MessageSquare className="w-5 h-5 text-emerald-400" />,
      title: 'Klik "Booking via WhatsApp"',
      desc: 'Sistem otomatis membuat format rincian booking dan mengarahkan Anda langsung ke aplikasi WhatsApp.'
    },
    {
      num: '7',
      icon: <ShieldCheck className="w-5 h-5 text-amber-400" />,
      title: 'Admin Mengonfirmasi',
      desc: 'Admin Milenial Room menerima pesan Anda, mengecek ketersediaan unit, dan memberikan petunjuk pembayaran / kunci.'
    },
    {
      num: '8',
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-400" />,
      title: 'Booking Dikonfirmasi & Check-in',
      desc: 'Pemesanan Anda selesai dikonfirmasi dan Anda siap melakukan check-in di Sentul Tower Apartemen!'
    }
  ];

  return (
    <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 text-center">
        <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
          Panduan Langkah
        </span>
        <h1 className="font-serif-display font-bold text-3xl sm:text-4xl text-white mt-3">
          CARA BOOKING MILENIAL ROOM
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto mt-2">
          Proses pemesanan sangat mudah, cepat, dan terintegrasi langsung dengan WhatsApp Admin 24 Jam.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((step) => (
          <div
            key={step.num}
            className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 hover:border-amber-400/50 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="w-8 h-8 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-300 font-bold text-xs flex items-center justify-center">
                  {step.num}
                </span>
                <div className="p-2 rounded-lg bg-slate-950 border border-slate-800">
                  {step.icon}
                </div>
              </div>
              <h3 className="font-bold text-white text-sm mb-1.5">{step.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center bg-slate-900/60 border border-slate-800 p-8 rounded-3xl">
        <h3 className="font-serif-display font-bold text-2xl text-white mb-2">
          Siap Melakukan Pemesanan Kamar?
        </h3>
        <p className="text-xs text-slate-400 max-w-md mx-auto mb-6">
          Klik tombol di bawah ini untuk membuka form booking dan memilih waktu check-in Anda.
        </p>
        <button
          onClick={onOpenBooking}
          className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20 active:scale-95 cursor-pointer inline-flex items-center gap-2"
        >
          <span>MULAI BOOKING SEKARANG</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
