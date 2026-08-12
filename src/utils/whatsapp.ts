import { Booking } from '../types';

/**
 * Format currency to IDR format e.g. Rp150.000
 */
export function formatIDR(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(amount).replace(/\s/g, '');
}

/**
 * Sanitize phone number to standard international format without '+'
 * e.g., 08123456789 -> 628123456789
 */
export function formatPhoneNumber(phone: string): string {
  if (!phone) return '6281234567890';
  let cleaned = phone.replace(/\D/g, '');
  if (cleaned.startsWith('0')) {
    cleaned = '62' + cleaned.substring(1);
  }
  return cleaned;
}

/**
 * Generate WhatsApp URL with custom encoded message
 */
export function createWhatsAppUrl(phone: string, text: string): string {
  const formattedPhone = formatPhoneNumber(phone);
  const encodedText = encodeURIComponent(text);
  return `https://wa.me/${formattedPhone}?text=${encodedText}`;
}

/**
 * Build standard booking message for WhatsApp as requested:
 *
 * Halo Milenial Room, saya ingin melakukan booking kamar.
 *
 * DETAIL BOOKING:
 * Nama: [Nama Pemesan]
 * No. WhatsApp: [Nomor WhatsApp]
 * Tipe Kamar: [Studio / 1 Bedroom / 2 Bedroom]
 * Jenis Sewa: [Jenis Sewa]
 * Check-in: [Tanggal]
 * Jam Check-in: [Jam]
 * Check-out: [Tanggal]
 * Jumlah Tamu: [Jumlah Tamu]
 * Unit: [Nomor Unit]
 * Total: Rp[Total]
 *
 * Mohon konfirmasi ketersediaan kamar dan proses booking.
 * Terima kasih.
 */
export function generateBookingWhatsAppMessage(booking: Partial<Booking>): string {
  const totalFormatted = formatIDR(booking.total || booking.price || 0);

  return `Halo Milenial Room, saya ingin melakukan booking kamar.

DETAIL BOOKING:

Nama: ${booking.customerName || '-'}
No. WhatsApp: ${booking.whatsapp || '-'}
Tipe Kamar: ${booking.roomType || 'Studio'}
Jenis Sewa: ${booking.rentalType || 'Transit 3 Jam'}
Check-in: ${booking.checkInDate || '-'}
Jam Check-in: ${booking.checkInTime || '14:00'} WIB
Check-out: ${booking.checkOutDate || booking.checkInDate || '-'}
Jumlah Tamu: ${booking.guests || 2} Orang
Unit: ${booking.unitNumber || 'Pilihan Admin'}
${booking.bookingCode ? `Kode Booking: ${booking.bookingCode}\n` : ''}Total: ${totalFormatted}${booking.notes ? `\nCatatan: ${booking.notes}` : ''}

Mohon konfirmasi ketersediaan kamar dan proses booking.

Terima kasih.`;
}

/**
 * Default inquiry message
 */
export function generateGeneralInquiryWhatsAppMessage(): string {
  return 'Halo Milenial Room, saya ingin menanyakan ketersediaan kamar di Sentul Tower.';
}
