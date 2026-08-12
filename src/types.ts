export type RoomType = 'Studio' | '1 Bedroom' | '2 Bedroom';

export type RentalType = 
  | 'Transit 3 Jam' 
  | 'Transit 4 Jam' 
  | 'Transit 6 Jam' 
  | 'Permalam Full Day Weekday' 
  | 'Permalam Full Day Weekend';

export type RoomStatus = 'AVAILABLE' | 'BOOKED' | 'CHECK-IN' | 'CHECK-OUT' | 'CLEANING' | 'MAINTENANCE';

export type BookingStatus = 'MENUNGGU KONFIRMASI' | 'DIKONFIRMASI' | 'CHECK-IN' | 'SELESAI' | 'DIBATALKAN';

export interface RoomPrices {
  transit3h: number;
  transit4h: number;
  transit6h: number;
  weekday: number;
  weekend: number;
}

export interface Room {
  id: string;
  name: string;
  unitNumber: string;
  type: RoomType;
  mainImage: string;
  images: string[];
  prices: RoomPrices;
  capacity: number;
  area: string;
  beds: string;
  bathrooms: number;
  facilities: string[];
  description: string;
  rules: string[];
  status: RoomStatus;
}

export interface Booking {
  id: string;
  bookingCode: string;
  createdAt: string;
  customerName: string;
  whatsapp: string;
  roomType: RoomType;
  roomId?: string;
  unitNumber: string;
  rentalType: RentalType;
  checkInDate: string;
  checkInTime: string;
  checkOutDate: string;
  guests: number;
  price: number;
  total: number;
  status: BookingStatus;
  notes?: string;
}

export interface FacilityItem {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  logoUrl?: string;
  whatsappAdminNumber: string;
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  bannerImage: string;
  address: string;
  defaultPrices: RoomPrices;
  facilities: FacilityItem[];
  rules: string[];
  instagramUrl?: string;
  tiktokUrl?: string;
}

export interface DashboardStats {
  totalBooking: number;
  bookingHariIni: number;
  bookingMendatang: number;
  kamarTersedia: number;
  kamarTerisi: number;
  kamarCleaning: number;
  totalPendapatan: number;
  bookingMenungguKonfirmasi: number;
  bookingsPerDay: { date: string; total: number }[];
  bookingsPerMonth: { month: string; total: number }[];
  revenuePerMonth: { month: string; revenue: number }[];
  bookingsByRoomType: { name: string; value: number }[];
}
