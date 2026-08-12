import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, User, Phone, Home, Layers, MessageSquare, CheckCircle, Calculator, AlertCircle, ArrowRight } from 'lucide-react';
import { Room, RoomType, RentalType, Booking, SiteSettings } from '../types';
import { formatIDR, createWhatsAppUrl, generateBookingWhatsAppMessage } from '../utils/whatsapp';

interface BookingFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedRoom?: Room | null;
  rooms: Room[];
  settings: SiteSettings;
  onBookingSubmitted?: (newBooking: Booking) => void;
}

export const BookingFormModal: React.FC<BookingFormModalProps> = ({
  isOpen,
  onClose,
  selectedRoom,
  rooms,
  settings,
  onBookingSubmitted,
}) => {
  const todayStr = new Date().toISOString().split('T')[0];

  const [customerName, setCustomerName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [roomType, setRoomType] = useState<RoomType>('Studio');
  const [rentalType, setRentalType] = useState<RentalType>('Transit 3 Jam');
  const [checkInDate, setCheckInDate] = useState(todayStr);
  const [checkInTime, setCheckInTime] = useState('13:00');
  const [checkOutDate, setCheckOutDate] = useState(todayStr);
  const [guests, setGuests] = useState(2);
  const [selectedUnitId, setSelectedUnitId] = useState<string>('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Sync state if selectedRoom is provided
  useEffect(() => {
    if (selectedRoom) {
      setRoomType(selectedRoom.type);
      setSelectedUnitId(selectedRoom.id);
    }
  }, [selectedRoom]);

  // Filter available rooms matching chosen room type
  const matchingRooms = rooms.filter(r => r.type === roomType && r.status === 'AVAILABLE');

  // Find active room object
  const currentRoom = rooms.find(r => r.id === selectedUnitId) || selectedRoom || matchingRooms[0];

  // Adjust checkOutDate when rentalType or checkInDate changes
  useEffect(() => {
    if (rentalType.startsWith('Transit')) {
      setCheckOutDate(checkInDate);
    } else {
      // Full Day Weekday or Weekend -> next day
      if (checkInDate) {
        const d = new Date(checkInDate);
        d.setDate(d.getDate() + 1);
        setCheckOutDate(d.toISOString().split('T')[0]);
      }
    }
  }, [rentalType, checkInDate]);

  // Compute Price
  const computePrice = (): number => {
    const targetRoom = currentRoom;
    const priceObj = targetRoom ? targetRoom.prices : settings.defaultPrices;

    switch (rentalType) {
      case 'Transit 3 Jam':
        return priceObj.transit3h || 150000;
      case 'Transit 4 Jam':
        return priceObj.transit4h || 200000;
      case 'Transit 6 Jam':
        return priceObj.transit6h || 220000;
      case 'Permalam Full Day Weekday':
        return priceObj.weekday || 300000;
      case 'Permalam Full Day Weekend':
        return priceObj.weekend || 350000;
      default:
        return priceObj.transit3h || 150000;
    }
  };

  const currentPrice = computePrice();

  if (!isOpen) return null;

  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!customerName.trim()) {
      setErrorMessage('Mohon isi nama lengkap pemesan.');
      return;
    }
    if (!whatsapp.trim()) {
      setErrorMessage('Mohon isi nomor WhatsApp yang dapat dihubungi.');
      return;
    }

    setSubmitting(true);

    let chosenRoom = rooms.find(r => r.id === selectedUnitId);
    if (!chosenRoom && matchingRooms.length > 0) {
      chosenRoom = matchingRooms[0];
    }

    const bookingData = {
      customerName: customerName.trim(),
      whatsapp: whatsapp.trim(),
      roomType,
      roomId: chosenRoom?.id || '',
      unitNumber: chosenRoom?.unitNumber || 'Pilihan Admin',
      rentalType,
      checkInDate,
      checkInTime,
      checkOutDate,
      guests,
      price: currentPrice,
      total: currentPrice,
      notes: notes.trim()
    };

    try {
      // Save to database backend API
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData)
      });

      let savedBooking: Booking;
      if (response.ok) {
        savedBooking = await response.json();
      } else {
        // Fallback local booking object
        savedBooking = {
          id: `b-${Date.now()}`,
          bookingCode: `MR-${checkInDate.replace(/-/g, '')}-001`,
          createdAt: new Date().toISOString(),
          ...bookingData,
          status: 'MENUNGGU KONFIRMASI'
        };
      }

      if (onBookingSubmitted) {
        onBookingSubmitted(savedBooking);
      }

      // Generate WhatsApp message and redirect directly
      const waMsg = generateBookingWhatsAppMessage(savedBooking);
      const waUrl = createWhatsAppUrl(settings.whatsappAdminNumber, waMsg);

      // Open WhatsApp in new tab / window
      window.open(waUrl, '_blank');

      onClose();
    } catch (err) {
      console.error('Error saving booking:', err);
      // Fallback open WA anyway
      const fallbackMsg = generateBookingWhatsAppMessage({
        ...bookingData,
        bookingCode: `MR-${checkInDate.replace(/-/g, '')}-WA`
      });
      const waUrl = createWhatsAppUrl(settings.whatsappAdminNumber, fallbackMsg);
      window.open(waUrl, '_blank');
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-6">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-5 py-4 border-b border-slate-800 flex items-center justify-between">
          <div>
            <h2 className="font-serif-display font-bold text-lg sm:text-xl text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-amber-400" />
              <span>Form Booking Kamar</span>
            </h2>
            <p className="text-xs text-slate-400">
              Milenial Room - Sentul Tower Apartemen | Transit & Harian
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmitBooking} className="p-5 space-y-4 max-h-[80vh] overflow-y-auto">
          {errorMessage && (
            <div className="p-3 bg-rose-500/15 border border-rose-500/30 rounded-xl text-rose-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Section 1: Data Pemesan */}
          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 space-y-3">
            <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
              <User className="w-3.5 h-3.5" />
              <span>1. Data Pemesan</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Nama Pemesan *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Ahmad Rizky"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-sm text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Nomor WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="Contoh: 081234567890"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-sm text-white focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Pilih Tipe Kamar & Jenis Sewa */}
          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 space-y-3">
            <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Home className="w-3.5 h-3.5" />
                <span>2. Pilih Kamar & Jenis Sewa</span>
              </span>
              {currentRoom && (
                <span className="text-[10px] bg-amber-400/20 text-amber-300 border border-amber-400/30 px-2 py-0.5 rounded-full font-bold">
                  {currentRoom.name}
                </span>
              )}
            </h3>

            {currentRoom && (
              <div className="p-3 bg-amber-400/10 border border-amber-400/25 rounded-xl text-xs flex items-center justify-between text-amber-200">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-amber-400 shrink-0" />
                  <div>
                    <span className="font-bold text-amber-300 block">Kalkulator untuk: {currentRoom.name}</span>
                    <span className="text-[10px] text-slate-300">Unit: {currentRoom.unitNumber} | {currentRoom.type} (Kapasitas {currentRoom.capacity} Tamu)</span>
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Tipe Kamar
                </label>
                <select
                  value={roomType}
                  onChange={(e) => {
                    setRoomType(e.target.value as RoomType);
                    setSelectedUnitId('');
                  }}
                  className="w-full px-3 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-sm text-white focus:outline-none focus:border-amber-400"
                >
                  <option value="Studio">Studio (24 m²)</option>
                  <option value="1 Bedroom">1 Bedroom (36 m²)</option>
                  <option value="2 Bedroom">2 Bedroom (48 m²)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Jenis Sewa
                </label>
                <select
                  value={rentalType}
                  onChange={(e) => setRentalType(e.target.value as RentalType)}
                  className="w-full px-3 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-sm text-white focus:outline-none focus:border-amber-400"
                >
                  <option value="Transit 3 Jam">Transit 3 Jam</option>
                  <option value="Transit 4 Jam">Transit 4 Jam</option>
                  <option value="Transit 6 Jam">Transit 6 Jam</option>
                  <option value="Permalam Full Day Weekday">Permalam Full Day (Weekday)</option>
                  <option value="Permalam Full Day Weekend">Permalam Full Day (Weekend)</option>
                </select>
              </div>
            </div>

            {/* Select Unit if available */}
            {matchingRooms.length > 0 && (
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Pilih Unit Spesifik (Opsional)
                </label>
                <select
                  value={selectedUnitId}
                  onChange={(e) => setSelectedUnitId(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-sm text-white focus:outline-none focus:border-amber-400"
                >
                  <option value="">Pilih Otomatis / Sesuai Ketersediaan Admin</option>
                  {matchingRooms.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name} - Unit {r.unitNumber}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Section 3: Waktu & Tanggal */}
          <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 space-y-3">
            <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              <span>3. Tanggal & Jam Check-in</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Tanggal Check-in
                </label>
                <input
                  type="date"
                  value={checkInDate}
                  min={todayStr}
                  onChange={(e) => setCheckInDate(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Jam Check-in
                </label>
                <input
                  type="time"
                  value={checkInTime}
                  onChange={(e) => setCheckInTime(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Jumlah Tamu
                </label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full px-3 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-amber-400"
                >
                  <option value={1}>1 Orang</option>
                  <option value={2}>2 Orang</option>
                  <option value={3}>3 Orang</option>
                  <option value={4}>4 Orang</option>
                  <option value={5}>5 Orang</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Catatan Tambahan (Opsional)
              </label>
              <input
                type="text"
                placeholder="Contoh: Minta lantai tinggi / Jam arrival agak malam"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>

          {/* Section 4: Ringkasan Booking & Total Calculation */}
          <div className="bg-gradient-to-br from-amber-500/10 via-slate-900 to-amber-500/5 p-4 rounded-xl border border-amber-500/30 space-y-2">
            <div className="flex items-center justify-between border-b border-amber-500/20 pb-2">
              <span className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                <Calculator className="w-4 h-4" />
                <span>RINGKASAN BOOKING</span>
              </span>
              <span className="text-[10px] bg-amber-400/20 text-amber-300 px-2 py-0.5 rounded-full font-medium">
                Kalkulasi Otomatis
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs text-slate-300 pt-1">
              <div>
                <span className="text-slate-400 block text-[10px]">Tipe Kamar:</span>
                <span className="font-semibold text-white">{roomType}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Jenis Sewa:</span>
                <span className="font-semibold text-white">{rentalType}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Check-in:</span>
                <span className="font-semibold text-white">{checkInDate} ({checkInTime} WIB)</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Check-out:</span>
                <span className="font-semibold text-white">{checkOutDate}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-amber-500/20 flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-300 block">Total Estimasi Harga:</span>
                <span className="text-[10px] text-slate-400">Termasuk pajak & fasilitas standar</span>
              </div>
              <div className="text-right">
                <span className="font-serif-display font-bold text-2xl text-amber-400">
                  {formatIDR(currentPrice)}
                </span>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-sm tracking-wide shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-95 disabled:opacity-50"
          >
            <MessageSquare className="w-5 h-5 fill-slate-950/20" />
            <span>{submitting ? 'MEMPROSES BOOKING...' : 'BOOKING VIA WHATSAPP'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <p className="text-[11px] text-center text-slate-400 leading-tight">
            Setelah klik tombol diatas, Anda akan langsung terhubung dengan Admin Milenial Room di WhatsApp untuk konfirmasi ketersediaan unit & pembayaran.
          </p>
        </form>
      </div>
    </div>
  );
};
