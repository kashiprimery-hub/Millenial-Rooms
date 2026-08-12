import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { defaultBookings, defaultRooms, defaultSettings } from './src/data/initialData.js';
import { Booking, Room, SiteSettings } from './src/types.js';

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

interface DatabaseSchema {
  settings: SiteSettings;
  rooms: Room[];
  bookings: Booking[];
  adminPasswordHash: string; // simple hash or plain for demo
}

// Ensure database file exists
function loadDb(): DatabaseSchema {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DB_FILE)) {
      const initialDb: DatabaseSchema = {
        settings: defaultSettings,
        rooms: defaultRooms,
        bookings: defaultBookings,
        adminPasswordHash: 'admin123'
      };
      fs.writeFileSync(DB_FILE, JSON.stringify(initialDb, null, 2), 'utf-8');
      return initialDb;
    }
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return {
      settings: parsed.settings || defaultSettings,
      rooms: parsed.rooms || defaultRooms,
      bookings: parsed.bookings || defaultBookings,
      adminPasswordHash: parsed.adminPasswordHash || 'admin123'
    };
  } catch (err) {
    console.error('Failed to load db, falling back to defaults', err);
    return {
      settings: defaultSettings,
      rooms: defaultRooms,
      bookings: defaultBookings,
      adminPasswordHash: 'admin123'
    };
  }
}

function saveDb(db: DatabaseSchema) {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to save db', err);
  }
}

let db = loadDb();

// Helper to generate booking code: MR-YYYYMMDD-XXX
function generateBookingCode(bookings: Booking[]): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const datePrefix = `MR-${year}${month}${day}`;

  const todayBookings = bookings.filter(b => b.bookingCode?.startsWith(datePrefix));
  const count = todayBookings.length + 1;
  const seq = String(count).padStart(3, '0');
  return `${datePrefix}-${seq}`;
}

// API ROUTES

// 1. Settings
app.get('/api/settings', (req, res) => {
  res.json(db.settings);
});

app.put('/api/settings', (req, res) => {
  db.settings = { ...db.settings, ...req.body };
  saveDb(db);
  res.json(db.settings);
});

// 2. Rooms
app.get('/api/rooms', (req, res) => {
  const { type, status } = req.query;
  let result = db.rooms;
  if (type) {
    result = result.filter(r => r.type.toLowerCase() === String(type).toLowerCase());
  }
  if (status) {
    result = result.filter(r => r.status.toLowerCase() === String(status).toLowerCase());
  }
  res.json(result);
});

app.get('/api/rooms/:id', (req, res) => {
  const room = db.rooms.find(r => r.id === req.params.id);
  if (!room) {
    return res.status(404).json({ message: 'Room not found' });
  }
  res.json(room);
});

app.post('/api/rooms', (req, res) => {
  const newRoom: Room = {
    id: `room-${Date.now()}`,
    name: req.body.name || 'Unit Baru',
    unitNumber: req.body.unitNumber || 'Tower A - 101',
    type: req.body.type || 'Studio',
    mainImage: req.body.mainImage || 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
    images: req.body.images && req.body.images.length > 0 ? req.body.images : ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80'],
    prices: req.body.prices || { ...db.settings.defaultPrices },
    capacity: req.body.capacity || 2,
    area: req.body.area || '24 m²',
    beds: req.body.beds || '1 Queen Bed',
    bathrooms: req.body.bathrooms || 1,
    facilities: req.body.facilities || ['WiFi', 'AC', 'TV', 'Water Heater'],
    description: req.body.description || 'Deskripsi kamar apartemen Sentul Tower.',
    rules: req.body.rules || ['Wajib KTP'],
    status: req.body.status || 'AVAILABLE'
  };
  db.rooms.push(newRoom);
  saveDb(db);
  res.status(201).json(newRoom);
});

app.put('/api/rooms/:id', (req, res) => {
  const index = db.rooms.findIndex(r => r.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Room not found' });
  }
  db.rooms[index] = { ...db.rooms[index], ...req.body };
  saveDb(db);
  res.json(db.rooms[index]);
});

app.delete('/api/rooms/:id', (req, res) => {
  db.rooms = db.rooms.filter(r => r.id !== req.params.id);
  saveDb(db);
  res.json({ success: true });
});

// 3. Bookings
app.get('/api/bookings', (req, res) => {
  const { search, status, type, date } = req.query;
  let result = [...db.bookings];

  if (search) {
    const q = String(search).toLowerCase();
    result = result.filter(
      b =>
        b.customerName.toLowerCase().includes(q) ||
        b.bookingCode.toLowerCase().includes(q) ||
        b.whatsapp.includes(q) ||
        b.unitNumber.toLowerCase().includes(q)
    );
  }

  if (status) {
    result = result.filter(b => b.status === status);
  }

  if (type) {
    result = result.filter(b => b.roomType === type);
  }

  if (date) {
    result = result.filter(b => b.checkInDate === date);
  }

  // Sort descending by created date
  result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  res.json(result);
});

app.post('/api/bookings', (req, res) => {
  const {
    customerName,
    whatsapp,
    roomType,
    roomId,
    unitNumber,
    rentalType,
    checkInDate,
    checkInTime,
    checkOutDate,
    guests,
    price,
    total,
    notes
  } = req.body;

  if (!customerName || !whatsapp || !roomType || !rentalType || !checkInDate) {
    return res.status(400).json({ message: 'Mohon lengkapi semua field yang wajib diisi' });
  }

  const bookingCode = generateBookingCode(db.bookings);
  const newBooking: Booking = {
    id: `b-${Date.now()}`,
    bookingCode,
    createdAt: new Date().toISOString(),
    customerName,
    whatsapp,
    roomType,
    roomId: roomId || '',
    unitNumber: unitNumber || 'Pilihan Admin',
    rentalType,
    checkInDate,
    checkInTime: checkInTime || '14:00',
    checkOutDate: checkOutDate || checkInDate,
    guests: guests || 2,
    price: price || 0,
    total: total || price || 0,
    status: 'MENUNGGU KONFIRMASI',
    notes: notes || ''
  };

  db.bookings.push(newBooking);
  saveDb(db);
  res.status(201).json(newBooking);
});

app.put('/api/bookings/:id', (req, res) => {
  const index = db.bookings.findIndex(b => b.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: 'Booking not found' });
  }
  db.bookings[index] = { ...db.bookings[index], ...req.body };
  saveDb(db);
  res.json(db.bookings[index]);
});

app.delete('/api/bookings/:id', (req, res) => {
  db.bookings = db.bookings.filter(b => b.id !== req.params.id);
  saveDb(db);
  res.json({ success: true });
});

// 4. Check Availability
app.post('/api/bookings/check-availability', (req, res) => {
  const { roomType, checkInDate, checkOutDate, roomId } = req.body;

  let candidateRooms = db.rooms.filter(r => r.status !== 'MAINTENANCE');
  if (roomType) {
    candidateRooms = candidateRooms.filter(r => r.type === roomType);
  }
  if (roomId) {
    candidateRooms = candidateRooms.filter(r => r.id === roomId);
  }

  // Find bookings overlapping with requested dates
  const conflictingBookings = db.bookings.filter(b => {
    if (b.status === 'DIBATALKAN') return false;
    if (checkInDate && checkOutDate) {
      // Date overlap check
      return b.checkInDate <= checkOutDate && b.checkOutDate >= checkInDate;
    } else if (checkInDate) {
      return b.checkInDate === checkInDate;
    }
    return false;
  });

  const bookedRoomIds = new Set(conflictingBookings.map(b => b.roomId).filter(Boolean));

  const availableRooms = candidateRooms.filter(r => !bookedRoomIds.has(r.id) && r.status === 'AVAILABLE');

  res.json({
    isAvailable: availableRooms.length > 0,
    availableCount: availableRooms.length,
    availableRooms,
    message: availableRooms.length > 0 
      ? `Tersedia ${availableRooms.length} unit kamar yang siap dipesan.`
      : 'Kamar tidak tersedia pada tanggal tersebut. Silakan pilih tanggal atau tipe kamar lain.'
  });
});

// 5. Dashboard Stats
app.get('/api/stats', (req, res) => {
  const totalBooking = db.bookings.length;

  const todayStr = new Date().toISOString().split('T')[0];
  const bookingHariIni = db.bookings.filter(b => b.checkInDate === todayStr).length;
  const bookingMendatang = db.bookings.filter(b => b.checkInDate > todayStr && b.status !== 'DIBATALKAN').length;

  const kamarTersedia = db.rooms.filter(r => r.status === 'AVAILABLE').length;
  const kamarTerisi = db.rooms.filter(r => r.status === 'BOOKED' || r.status === 'CHECK-IN').length;
  const kamarCleaning = db.rooms.filter(r => r.status === 'CLEANING').length;

  const totalPendapatan = db.bookings
    .filter(b => b.status === 'DIKONFIRMASI' || b.status === 'CHECK-IN' || b.status === 'SELESAI')
    .reduce((sum, b) => sum + (b.total || 0), 0);

  const bookingMenungguKonfirmasi = db.bookings.filter(b => b.status === 'MENUNGGU KONFIRMASI').length;

  // Bookings per day (last 7 days)
  const last7Days: { [key: string]: number } = {};
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    last7Days[dateStr] = 0;
  }
  db.bookings.forEach(b => {
    if (b.checkInDate && last7Days[b.checkInDate] !== undefined) {
      last7Days[b.checkInDate]++;
    }
  });

  const bookingsPerDay = Object.keys(last7Days).map(date => ({
    date: date.substring(5), // MM-DD
    total: last7Days[date]
  }));

  // Bookings by room type
  const typeMap: { [key: string]: number } = { Studio: 0, '1 Bedroom': 0, '2 Bedroom': 0 };
  db.bookings.forEach(b => {
    if (typeMap[b.roomType] !== undefined) {
      typeMap[b.roomType]++;
    } else {
      typeMap[b.roomType] = 1;
    }
  });

  const bookingsByRoomType = Object.keys(typeMap).map(type => ({
    name: type,
    value: typeMap[type]
  }));

  // Revenue per month
  const monthlyRevenue: { [key: string]: number } = {
    'Mei': 1200000,
    'Jun': 2400000,
    'Jul': 3100000,
    'Agu': totalPendapatan || 1500000
  };

  const revenuePerMonth = Object.keys(monthlyRevenue).map(month => ({
    month,
    revenue: monthlyRevenue[month]
  }));

  res.json({
    totalBooking,
    bookingHariIni,
    bookingMendatang,
    kamarTersedia,
    kamarTerisi,
    kamarCleaning,
    totalPendapatan,
    bookingMenungguKonfirmasi,
    bookingsPerDay,
    bookingsPerMonth: [
      { month: 'Mei', total: 6 },
      { month: 'Jun', total: 12 },
      { month: 'Jul', total: 15 },
      { month: 'Agu', total: totalBooking }
    ],
    revenuePerMonth,
    bookingsByRoomType
  });
});

// 6. Admin Auth
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  if ((username === 'admin' || username === 'milenial') && password === db.adminPasswordHash) {
    res.json({
      success: true,
      token: 'admin-secret-token-123456',
      user: { name: 'Admin Milenial Room', role: 'admin' }
    });
  } else {
    res.status(401).json({ message: 'Username atau password admin salah' });
  }
});

app.post('/api/auth/change-password', (req, res) => {
  const { newPassword } = req.body;
  if (!newPassword || newPassword.length < 4) {
    return res.status(400).json({ message: 'Password minimal 4 karakter' });
  }
  db.adminPasswordHash = newPassword;
  saveDb(db);
  res.json({ success: true, message: 'Password admin berhasil diperbarui' });
});

// VITE MIDDLEWARE SETUP
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Milenial Room server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
