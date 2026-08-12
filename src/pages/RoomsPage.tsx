import React, { useState } from 'react';
import { Search, Filter, Sparkles, Building2, Layers } from 'lucide-react';
import { Room, RoomType } from '../types';
import { RoomCard } from '../components/RoomCard';

interface RoomsPageProps {
  rooms: Room[];
  initialCategory?: string; // 'studio', '1-bedroom', '2-bedroom'
  onSelectRoomDetail: (room: Room) => void;
  onOpenBooking: (room?: Room) => void;
}

export const RoomsPage: React.FC<RoomsPageProps> = ({
  rooms,
  initialCategory,
  onSelectRoomDetail,
  onOpenBooking,
}) => {
  const [selectedType, setSelectedType] = useState<string>(() => {
    if (initialCategory === 'studio') return 'Studio';
    if (initialCategory === '1-bedroom') return '1 Bedroom';
    if (initialCategory === '2-bedroom') return '2 Bedroom';
    return 'ALL';
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  // Filter logic
  const filteredRooms = rooms.filter((room) => {
    // Type filter
    if (selectedType !== 'ALL' && room.type !== selectedType) {
      return false;
    }
    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = room.name.toLowerCase().includes(q);
      const matchUnit = room.unitNumber.toLowerCase().includes(q);
      const matchDesc = room.description.toLowerCase().includes(q);
      if (!matchName && !matchUnit && !matchDesc) return false;
    }
    // Availability filter
    if (onlyAvailable && room.status !== 'AVAILABLE') {
      return false;
    }
    return true;
  });

  return (
    <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 relative overflow-hidden text-center sm:text-left">
        <div className="max-w-2xl space-y-2">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
            Katalog Akomodasi
          </span>
          <h1 className="font-serif-display font-bold text-3xl sm:text-4xl text-white">
            Daftar Kamar Milenial Room
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Sewa kamar apartemen Sentul Tower berfasilitas lengkap untuk kebutuhan transit jam-jaman maupun harian.
          </p>
        </div>
      </div>

      {/* Filter & Search Controls */}
      <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-2xl space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Room Type Tabs - Mobile-optimized 2x2 grid / desktop flex */}
          <div className="w-full md:w-auto">
            <span className="text-[11px] font-semibold text-slate-400 block mb-2 md:hidden">
              Pilih Kategori Kamar:
            </span>
            <div className="grid grid-cols-2 sm:flex sm:items-center gap-2 w-full">
              {[
                { label: 'Semua Tipe', value: 'ALL', count: rooms.length },
                { label: 'Studio', value: 'Studio', count: rooms.filter(r => r.type === 'Studio').length },
                { label: '1 Bedroom', value: '1 Bedroom', count: rooms.filter(r => r.type === '1 Bedroom').length },
                { label: '2 Bedroom', value: '2 Bedroom', count: rooms.filter(r => r.type === '2 Bedroom').length },
              ].map((item) => {
                const isActive = selectedType === item.value;
                return (
                  <button
                    key={item.value}
                    onClick={() => setSelectedType(item.value)}
                    className={`px-3 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-between sm:justify-center gap-1.5 active:scale-95 cursor-pointer ${
                      isActive
                        ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-400/20 ring-1 ring-amber-400'
                        : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono ${
                        isActive
                          ? 'bg-slate-950/20 text-slate-950 font-extrabold'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {item.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search Input & Checkbox */}
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Cari unit atau nama..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer self-start sm:self-center">
              <input
                type="checkbox"
                checked={onlyAvailable}
                onChange={(e) => setOnlyAvailable(e.target.checked)}
                className="rounded text-amber-400 focus:ring-amber-400 bg-slate-950 border-slate-700 w-4 h-4"
              />
              <span>Tersedia Saja</span>
            </label>
          </div>
        </div>
      </div>

      {/* Room Grid */}
      {filteredRooms.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRooms.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              onSelectDetail={onSelectRoomDetail}
              onSelectBooking={onOpenBooking}
            />
          ))}
        </div>
      ) : (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center space-y-3">
          <Building2 className="w-12 h-12 text-slate-600 mx-auto" />
          <h3 className="text-lg font-bold text-white">Tidak ada kamar yang cocok</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Coba ubah kata kunci pencarian atau sesuaikan filter tipe kamar Anda.
          </p>
          <button
            onClick={() => {
              setSelectedType('ALL');
              setSearchQuery('');
              setOnlyAvailable(false);
            }}
            className="px-4 py-2 rounded-xl bg-amber-400 text-slate-950 text-xs font-bold"
          >
            Reset Filter
          </button>
        </div>
      )}
    </div>
  );
};
