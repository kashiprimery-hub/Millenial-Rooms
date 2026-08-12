import React, { useState } from 'react';
import { CalendarCheck, MessageSquare, Search, Sparkles, Building2, ShieldCheck, CheckCircle2, ArrowRight, MapPin, Wifi, Wind, Bath, Tv, Layers, Star } from 'lucide-react';
import { Room, SiteSettings, RoomType, RentalType } from '../types';
import { RoomCard } from '../components/RoomCard';
import { PriceListCard } from '../components/PriceListCard';
import { createWhatsAppUrl, generateGeneralInquiryWhatsAppMessage } from '../utils/whatsapp';

interface HomePageProps {
  rooms: Room[];
  settings: SiteSettings;
  onNavigate: (path: string) => void;
  onOpenBooking: (room?: Room) => void;
  onSelectRoomDetail: (room: Room) => void;
  onCheckAvailabilitySearch: (params: { roomType: RoomType; rentalType: RentalType; checkInDate: string; guests: number }) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  rooms,
  settings,
  onNavigate,
  onOpenBooking,
  onSelectRoomDetail,
  onCheckAvailabilitySearch,
}) => {
  const todayStr = new Date().toISOString().split('T')[0];

  // Search box state
  const [searchRoomType, setSearchRoomType] = useState<RoomType>('Studio');
  const [searchRentalType, setSearchRentalType] = useState<RentalType>('Transit 3 Jam');
  const [searchCheckIn, setSearchCheckIn] = useState(todayStr);
  const [searchGuests, setSearchGuests] = useState(2);

  const waInquiryUrl = createWhatsAppUrl(
    settings.whatsappAdminNumber,
    generateGeneralInquiryWhatsAppMessage()
  );

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCheckAvailabilitySearch({
      roomType: searchRoomType,
      rentalType: searchRentalType,
      checkInDate: searchCheckIn,
      guests: searchGuests
    });
  };

  // Category selection filter state
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  // Filter displayed rooms based on category selection
  const displayedRooms = selectedCategory === 'ALL'
    ? rooms
    : rooms.filter((r) => r.type === selectedCategory);

  return (
    <div className="space-y-16 pb-12">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={settings.bannerImage || 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=80'}
            alt="Sentul Tower Apartemen"
            className="w-full h-full object-cover scale-105 filter brightness-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/60" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Hero Brand Badge & Title */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-slate-950 p-1.5 border border-amber-400/50 shadow-xl shadow-amber-500/20 shrink-0">
                <img
                  src={settings.logoUrl || '/logo.jpg'}
                  alt={settings.siteName || 'Milenial Room'}
                  className="w-full h-full object-cover rounded-xl"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-semibold backdrop-blur-md mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Sentul Tower Apartemen | Transit & Harian 24 Jam</span>
                </div>
                <h1 className="font-serif-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.1]">
                  Milenial Room
                </h1>
              </div>
            </div>

            <p className="text-amber-400 font-semibold text-lg sm:text-xl font-serif">
              {settings.tagline || 'Sentul Tower Apartemen | Transit & Harian'}
            </p>

            <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
              {settings.heroDescription ||
                'Sewa kamar apartemen nyaman di Sentul Tower untuk kebutuhan transit maupun harian. Tersedia pilihan Studio, 1 Bedroom dan 2 Bedroom.'}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onNavigate('/kamar')}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/25 transition-all active:scale-95 cursor-pointer flex items-center gap-2"
              >
                <span>LIHAT KAMAR</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={waInquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/25 transition-all active:scale-95 flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4 fill-slate-950/20" />
                <span>BOOKING VIA WHATSAPP</span>
              </a>
            </div>

            {/* Key Features Badges */}
            <div className="pt-4 grid grid-cols-3 gap-2 border-t border-slate-800/80 max-w-xl text-xs text-slate-300">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Privasi Terjamin</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Kamar Bersih & AC</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Akses Kolam & Parkir</span>
              </div>
            </div>
          </div>

          {/* Hero Right: Booking / Search Box */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400">
                    <Search className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-serif-display font-bold text-base text-white">Cek Ketersediaan Kamar</h3>
                    <p className="text-[11px] text-slate-400">Sentul Tower Apartemen</p>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSearchSubmit} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Pilih Tipe Kamar</label>
                  <select
                    value={searchRoomType}
                    onChange={(e) => setSearchRoomType(e.target.value as RoomType)}
                    className="w-full px-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-amber-400"
                  >
                    <option value="Studio">Studio (24 m²)</option>
                    <option value="1 Bedroom">1 Bedroom (36 m²)</option>
                    <option value="2 Bedroom">2 Bedroom (48 m²)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Pilih Jenis Sewa</label>
                  <select
                    value={searchRentalType}
                    onChange={(e) => setSearchRentalType(e.target.value as RentalType)}
                    className="w-full px-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-amber-400"
                  >
                    <option value="Transit 3 Jam">Transit 3 Jam (Mulai 150rb)</option>
                    <option value="Transit 4 Jam">Transit 4 Jam (Mulai 200rb)</option>
                    <option value="Transit 6 Jam">Transit 6 Jam (Mulai 220rb)</option>
                    <option value="Permalam Full Day Weekday">Permalam Full Day Weekday (300rb)</option>
                    <option value="Permalam Full Day Weekend">Permalam Full Day Weekend (350rb)</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Check-in</label>
                    <input
                      type="date"
                      min={todayStr}
                      value={searchCheckIn}
                      onChange={(e) => setSearchCheckIn(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-amber-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Jumlah Tamu</label>
                    <select
                      value={searchGuests}
                      onChange={(e) => setSearchGuests(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-amber-400"
                    >
                      <option value={1}>1 Orang</option>
                      <option value={2}>2 Orang</option>
                      <option value={3}>3 Orang</option>
                      <option value={4}>4 Orang</option>
                      <option value={5}>5 Orang</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-amber-500/25 active:scale-95 cursor-pointer mt-2"
                >
                  <Search className="w-4 h-4" />
                  <span>CEK KETERSEDIAAN</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 2. KATEGORI KAMAR SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
            Akomodasi Sentul Tower
          </span>
          <h2 className="font-serif-display font-bold text-3xl sm:text-4xl text-white mt-3">
            Pilihan Kategori Kamar
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            Tersedia 3 pilihan kategori tipe kamar di Milenial Room Sentul Tower. Pilih unit sesuai kebutuhan transit atau harian Anda.
          </p>
        </div>

        {/* Category Cards Overview Grid (Android & Desktop Optimized) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              type: 'Studio',
              area: 'Luas 24 m²',
              price: 'Mulai Rp 150rb',
              capacity: 'Maks. 2 Tamu',
              description: 'Nyaman & minimalis dengan pemandangan Sentul. Sangat pas untuk transit.',
              count: rooms.filter((r) => r.type === 'Studio').length,
            },
            {
              type: '1 Bedroom',
              area: 'Luas 36 m²',
              price: 'Mulai Rp 180rb',
              capacity: 'Maks. 3 Tamu',
              description: 'Kamar tidur terpisah & ruang santai. Privasi lebih untuk santai.',
              count: rooms.filter((r) => r.type === '1 Bedroom').length,
            },
            {
              type: '2 Bedroom',
              area: 'Luas 48 m²',
              price: 'Mulai Rp 250rb',
              capacity: 'Maks. 5 Tamu',
              description: '2 Kamar luas, ruang keluarga & balkon. Ideal untuk keluarga/rombongan.',
              count: rooms.filter((r) => r.type === '2 Bedroom').length,
            },
          ].map((cat) => {
            const isSelected = selectedCategory === cat.type;
            return (
              <div
                key={cat.type}
                onClick={() => setSelectedCategory(isSelected ? 'ALL' : cat.type)}
                className={`relative rounded-2xl p-5 border transition-all cursor-pointer flex flex-col justify-between group active:scale-98 ${
                  isSelected
                    ? 'bg-amber-400/10 border-amber-400 shadow-lg shadow-amber-400/10 ring-1 ring-amber-400'
                    : 'bg-slate-900/90 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-amber-300 bg-amber-400/10 border border-amber-400/30 px-2.5 py-1 rounded-lg">
                      Tipe {cat.type}
                    </span>
                    <span className="text-[11px] font-mono text-slate-300 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                      {cat.count} Unit Available
                    </span>
                  </div>

                  <h3 className="font-serif-display font-bold text-lg text-white group-hover:text-amber-300 transition-colors mb-1">
                    Kategori {cat.type}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    {cat.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 block">Harga Transit:</span>
                    <span className="font-bold text-amber-400 font-serif-display text-sm">{cat.price}</span>
                  </div>
                  <div className="text-right text-[11px] text-slate-300">
                    <span className="block font-medium">{cat.area}</span>
                    <span className="text-slate-400">{cat.capacity}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Category Filter Pills (Android 2x2 Grid / Desktop Row) */}
        <div className="bg-slate-900/60 p-3 rounded-2xl border border-slate-800">
          <span className="text-[11px] font-semibold text-slate-400 block mb-2 text-center sm:text-left">
            Tampilkan Kategori di Versi Android / Mobile:
          </span>
          <div className="grid grid-cols-2 sm:flex sm:items-center sm:justify-center gap-2">
            {[
              { label: 'Semua Kategori', value: 'ALL', count: rooms.length },
              { label: 'Studio', value: 'Studio', count: rooms.filter((r) => r.type === 'Studio').length },
              { label: '1 Bedroom', value: '1 Bedroom', count: rooms.filter((r) => r.type === '1 Bedroom').length },
              { label: '2 Bedroom', value: '2 Bedroom', count: rooms.filter((r) => r.type === '2 Bedroom').length },
            ].map((catItem) => {
              const isActive = selectedCategory === catItem.value;
              return (
                <button
                  key={catItem.value}
                  onClick={() => setSelectedCategory(catItem.value)}
                  className={`px-3 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-between sm:justify-center gap-2 cursor-pointer active:scale-95 ${
                    isActive
                      ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-400/20 ring-1 ring-amber-400'
                      : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800'
                  }`}
                >
                  <span>{catItem.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${
                      isActive ? 'bg-slate-950/20 text-slate-950 font-extrabold' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {catItem.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Displayed Room Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedRooms.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              onSelectDetail={onSelectRoomDetail}
              onSelectBooking={onOpenBooking}
            />
          ))}
        </div>

        <div className="text-center pt-2">
          <button
            onClick={() => onNavigate('/kamar')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 border border-slate-700 hover:border-amber-400 text-slate-200 hover:text-white text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer active:scale-95"
          >
            <span>LIHAT KATALOG KAMAR SELENGKAPNYA</span>
            <ArrowRight className="w-4 h-4 text-amber-400" />
          </button>
        </div>
      </section>

      {/* 3. DAFTAR HARGA SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-slate-950/40 py-8 rounded-3xl border border-slate-900">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest bg-emerald-400/10 px-3 py-1 rounded-full border border-emerald-400/20">
            Transparan & Terjangkau
          </span>
          <h2 className="font-serif-display font-bold text-3xl sm:text-4xl text-white mt-3">
            DAFTAR HARGA MILENIAL ROOM
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            Pilihan tarif hemat untuk Transit 3 Jam, 4 Jam, 6 Jam hingga Permalam Full Day Weekday & Weekend.
          </p>
        </div>

        <PriceListCard prices={settings.defaultPrices} onOpenBooking={() => onOpenBooking()} />
      </section>

      {/* 4. CARA BOOKING QUICK SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-10 relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8 border-b border-slate-800 pb-6">
            <div>
              <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
                Proses Praktis & Cepat
              </span>
              <h2 className="font-serif-display font-bold text-2xl sm:text-3xl text-white mt-1">
                Cara Booking Mudah Via WhatsApp
              </h2>
            </div>
            <button
              onClick={() => onNavigate('/cara-booking')}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-semibold flex items-center gap-1.5 border border-slate-700"
            >
              <span>Panduan Lengkap</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80">
              <span className="w-8 h-8 rounded-full bg-amber-400/10 text-amber-400 border border-amber-400/30 flex items-center justify-center text-xs font-bold mb-3">
                1
              </span>
              <h4 className="font-bold text-white text-sm mb-1">Pilih Kamar & Paket</h4>
              <p className="text-xs text-slate-400">Pilih Studio, 1BR, atau 2BR serta jenis sewa (Transit / Harian).</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80">
              <span className="w-8 h-8 rounded-full bg-amber-400/10 text-amber-400 border border-amber-400/30 flex items-center justify-center text-xs font-bold mb-3">
                2
              </span>
              <h4 className="font-bold text-white text-sm mb-1">Isi Form Booking</h4>
              <p className="text-xs text-slate-400">Masukkan nama, nomor WhatsApp, tanggal dan jam check-in.</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80">
              <span className="w-8 h-8 rounded-full bg-amber-400/10 text-amber-400 border border-amber-400/30 flex items-center justify-center text-xs font-bold mb-3">
                3
              </span>
              <h4 className="font-bold text-white text-sm mb-1">Kirim via WhatsApp</h4>
              <p className="text-xs text-slate-400">Klik tombol booking, pesan otomatis terformat siap dikirim ke Admin.</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80">
              <span className="w-8 h-8 rounded-full bg-emerald-400/10 text-emerald-400 border border-emerald-400/30 flex items-center justify-center text-xs font-bold mb-3">
                4
              </span>
              <h4 className="font-bold text-white text-sm mb-1">Konfirmasi & Check-in</h4>
              <p className="text-xs text-slate-400">Admin mengonfirmasi unit & memberikan instruksi kunci check-in.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. LOCATION & MAP HIGHLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
              Lokasi Strategis
            </span>
            <h2 className="font-serif-display font-bold text-2xl sm:text-3xl text-white">
              Sentul Tower Apartemen
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Lokasi sangat strategis dekat dengan AEON Mall Sentul City, IKEA Sentul, Sirkuit Sentul, dan Tol Jagorawi Sentul Selatan. Lingkungan aman, tenang, dan memiliki akses parkir serta kolam renang.
            </p>
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-300 flex items-start gap-2">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{settings.address || 'Sentul Tower Apartment, Jl. Babakan Madang, Kabupaten Bogor'}</span>
            </div>
            <div>
              <button
                onClick={() => onNavigate('/kontak')}
                className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs uppercase tracking-wider transition-colors"
              >
                INFORMASI KONTAK & LOKASI
              </button>
            </div>
          </div>

          <div className="h-64 sm:h-80 rounded-2xl overflow-hidden border border-slate-800 relative bg-slate-950">
            <img
              src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80"
              alt="Gedung Sentul Tower Apartemen"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 bg-slate-950/90 backdrop-blur-md p-3 rounded-xl border border-slate-800 text-xs text-slate-200">
              <div className="font-bold text-amber-400 flex items-center gap-1">
                <Building2 className="w-4 h-4" /> Sentul Tower Apartemen
              </div>
              <p className="text-[11px] text-slate-400">Gedung apartemen modern dengan sistem keamanan & kartu akses 24 jam</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
