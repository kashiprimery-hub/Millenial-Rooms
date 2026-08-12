import { Room, SiteSettings, Booking } from '../types';

export const defaultSettings: SiteSettings = {
  siteName: 'MILENIAL ROOM',
  tagline: 'Sentul Tower Apartemen | Transit & Harian',
  logoUrl: '/logo.jpg',
  whatsappAdminNumber: '6281234567890',
  heroTitle: 'Milenial Room',
  heroSubtitle: 'Sentul Tower Apartemen | Transit & Harian',
  heroDescription: 'Sewa kamar apartemen nyaman di Sentul Tower untuk kebutuhan transit maupun harian. Tersedia pilihan Studio, 1 Bedroom dan 2 Bedroom.',
  bannerImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=80',
  address: 'Sentul Tower Apartment, Jl. Babakan Madang No.88, Sentul, Kec. Babakan Madang, Kabupaten Bogor, Jawa Barat 16810',
  defaultPrices: {
    transit3h: 150000,
    transit4h: 200000,
    transit6h: 220000,
    weekday: 300000,
    weekend: 350000
  },
  facilities: [
    { id: 'wifi', name: 'High-Speed WiFi', icon: 'Wifi', description: 'Koneksi internet cepat & stabil gratis di seluruh area kamar' },
    { id: 'ac', name: 'Air Conditioner', icon: 'Wind', description: 'AC dingin dan terawat di setiap unit kamar' },
    { id: 'tv', name: 'Smart TV & Streaming', icon: 'Tv', description: 'TV layar datar dilengkapi siaran digital & YouTube / Netflix ready' },
    { id: 'bathroom', name: 'Kamar Mandi Bersih', icon: 'Bath', description: 'Dilengkapi perlengkapan mandi gratis & handuk bersih' },
    { id: 'hotwater', name: 'Water Heater', icon: 'Flame', description: 'Air panas segar siap pakai kapan saja' },
    { id: 'bed', name: 'Tempat Tidur Nyaman', icon: 'Bed', description: 'Kasur berkualitas tinggi dengan sprei & selimut wangi' },
    { id: 'pool', name: 'Kolam Renang', icon: 'Waves', description: 'Akses kolam renang outdoor Sentul Tower Apartemen' },
    { id: 'parking', name: 'Area Parkir', icon: 'Car', description: 'Parkir mobil & motor yang aman 24 jam' },
    { id: 'kitchen', name: 'Dapur / Minibar', icon: 'Utensils', description: 'Fasilitas dapur mini, dispenser, dan pembuat kopi/teh' },
    { id: 'security', name: 'Akses & Keamanan 24 Jam', icon: 'ShieldCheck', description: 'Kartu akses lift dan keamanan gedung 24 jam' }
  ],
  rules: [
    'Wajib menunjukkan kartu identitas asli (KTP / SIM) saat check-in',
    'Dilarang membawa senjata tajam, obat-obatan terlarang, dan alkohol',
    'Dilarang membuat kegaduhan yang mengganggu penghuni gedung lainnya',
    'Menjaga kebersihan dan keutuhan fasilitas unit kamar',
    'Waktu check-in fleksibel untuk transit, check-in harian mulai jam 14:00 WIB'
  ],
  instagramUrl: 'https://instagram.com',
  tiktokUrl: 'https://tiktok.com'
};

export const defaultRooms: Room[] = [
  {
    id: 'room-studio-1205',
    name: 'Studio Modern View Sentul',
    unitNumber: 'Tower A - 1205',
    type: 'Studio',
    mainImage: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1200&q=80'
    ],
    prices: {
      transit3h: 150000,
      transit4h: 200000,
      transit6h: 220000,
      weekday: 300000,
      weekend: 350000
    },
    capacity: 2,
    area: '24 m²',
    beds: '1 Queen Bed (160x200)',
    bathrooms: 1,
    facilities: ['High-Speed WiFi', 'Air Conditioner', 'Smart TV & Streaming', 'Kamar Mandi Bersih', 'Water Heater', 'Tempat Tidur Nyaman', 'Kolam Renang', 'Area Parkir'],
    description: 'Unit Studio bernuansa modern minimalis dengan pemandangan pegunungan Sentul yang indah. Sangat cocok untuk istirahat transit maupun menginap harian. Dilengkapi kasur busa empuk, AC dingin, Smart TV, dan meja kerja santai.',
    rules: ['Tidak merokok di dalam kamar', 'Jaga kebersihan unit', 'Check-in dengan KTP'],
    status: 'AVAILABLE'
  },
  {
    id: 'room-studio-1508',
    name: 'Studio Cozy Minimalist',
    unitNumber: 'Tower A - 1508',
    type: 'Studio',
    mainImage: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1200&q=80'
    ],
    prices: {
      transit3h: 150000,
      transit4h: 200000,
      transit6h: 220000,
      weekday: 300000,
      weekend: 350000
    },
    capacity: 2,
    area: '24 m²',
    beds: '1 Queen Bed',
    bathrooms: 1,
    facilities: ['High-Speed WiFi', 'Air Conditioner', 'Smart TV & Streaming', 'Kamar Mandi Bersih', 'Water Heater', 'Dapur / Minibar'],
    description: 'Kamar studio dengan pencahayaan hangat dan interior estetik. Dilengkapi fasilitas minibar, dispenser air, perabotan lengkap, dan kamar mandi bersih ber-water heater.',
    rules: ['Harap matikan AC saat meninggalkan kamar', 'Menjaga ketenangan'],
    status: 'AVAILABLE'
  },
  {
    id: 'room-1br-1810',
    name: '1 Bedroom Suite Luxury',
    unitNumber: 'Tower A - 1810',
    type: '1 Bedroom',
    mainImage: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80'
    ],
    prices: {
      transit3h: 180000,
      transit4h: 230000,
      transit6h: 260000,
      weekday: 350000,
      weekend: 420000
    },
    capacity: 3,
    area: '36 m²',
    beds: '1 Queen Bed + Sofa Bed',
    bathrooms: 1,
    facilities: ['High-Speed WiFi', 'Air Conditioner', 'Smart TV & Streaming', 'Kamar Mandi Bersih', 'Water Heater', 'Dapur / Minibar', 'Kolam Renang', 'Area Parkir'],
    description: 'Tipe 1 Bedroom dengan ruang tamu terpisah, tempat tidur private, sofa empuk, dan pantry. Pilihan tepat untuk privasi ekstra dan kenyamanan berkumpul bersama pasangan atau teman.',
    rules: ['Tidak membawa hewan peliharaan', 'Wajib membawa KTP'],
    status: 'AVAILABLE'
  },
  {
    id: 'room-1br-2004',
    name: '1 Bedroom Premier Pool View',
    unitNumber: 'Tower B - 2004',
    type: '1 Bedroom',
    mainImage: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80'
    ],
    prices: {
      transit3h: 180000,
      transit4h: 230000,
      transit6h: 260000,
      weekday: 350000,
      weekend: 420000
    },
    capacity: 3,
    area: '36 m²',
    beds: '1 Queen Bed',
    bathrooms: 1,
    facilities: ['High-Speed WiFi', 'Air Conditioner', 'Smart TV & Streaming', 'Kamar Mandi Bersih', 'Water Heater', 'Kolam Renang'],
    description: 'Unit 1 Bedroom eksklusif di lantai 20 dengan pemandangan langsung ke kolam renang dan lanskap kota Sentul. Fasilitas lengkap dan suasana sangat tenang.',
    rules: ['Dilarang pesta', 'Menjaga fasilitas kamar'],
    status: 'AVAILABLE'
  },
  {
    id: 'room-2br-2202',
    name: '2 Bedroom Family Suite',
    unitNumber: 'Tower A - 2202',
    type: '2 Bedroom',
    mainImage: 'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80'
    ],
    prices: {
      transit3h: 250000,
      transit4h: 300000,
      transit6h: 350000,
      weekday: 450000,
      weekend: 550000
    },
    capacity: 5,
    area: '48 m²',
    beds: '1 Queen Bed + 1 Single Bed',
    bathrooms: 1,
    facilities: ['High-Speed WiFi', 'Air Conditioner', 'Smart TV & Streaming', 'Kamar Mandi Bersih', 'Water Heater', 'Dapur / Minibar', 'Kolam Renang', 'Area Parkir'],
    description: 'Apartemen 2 Kamar yang sangat luas, ideal untuk keluarga kecil atau rombongan. Memiliki master bedroom, kamar kedua, ruang keluarga dengan sofa besar, serta balkon santai.',
    rules: ['Maksimal 5 tamu', 'Menjaga kerapihan'],
    status: 'AVAILABLE'
  }
];

export const defaultBookings: Booking[] = [
  {
    id: 'b-001',
    bookingCode: 'MR-20260811-001',
    createdAt: '2026-08-11T10:15:00.000Z',
    customerName: 'Ahmad Rizky',
    whatsapp: '081298765432',
    roomType: 'Studio',
    roomId: 'room-studio-1205',
    unitNumber: 'Tower A - 1205',
    rentalType: 'Transit 4 Jam',
    checkInDate: '2026-08-11',
    checkInTime: '13:00',
    checkOutDate: '2026-08-11',
    guests: 2,
    price: 200000,
    total: 200000,
    status: 'DIKONFIRMASI',
    notes: 'Mohon siapkan kunci sebelum jam 13:00'
  },
  {
    id: 'b-002',
    bookingCode: 'MR-20260811-002',
    createdAt: '2026-08-11T11:00:00.000Z',
    customerName: 'Siti Rahma',
    whatsapp: '085712345678',
    roomType: '1 Bedroom',
    roomId: 'room-1br-1810',
    unitNumber: 'Tower A - 1810',
    rentalType: 'Permalam Full Day Weekday',
    checkInDate: '2026-08-12',
    checkInTime: '14:00',
    checkOutDate: '2026-08-13',
    guests: 2,
    price: 350000,
    total: 350000,
    status: 'MENUNGGU KONFIRMASI',
    notes: 'Kamar lantai tinggi kalau ada'
  },
  {
    id: 'b-003',
    bookingCode: 'MR-20260810-008',
    createdAt: '2026-08-10T16:20:00.000Z',
    customerName: 'Budi Santoso',
    whatsapp: '081311223344',
    roomType: '2 Bedroom',
    roomId: 'room-2br-2202',
    unitNumber: 'Tower A - 2202',
    rentalType: 'Permalam Full Day Weekend',
    checkInDate: '2026-08-15',
    checkInTime: '14:00',
    checkOutDate: '2026-08-16',
    guests: 4,
    price: 550000,
    total: 550000,
    status: 'DIKONFIRMASI',
    notes: 'Membawa keluarga'
  }
];
