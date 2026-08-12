import React, { useState, useEffect } from 'react';
import { 
  Shield, Lock, LogOut, LayoutDashboard, Calendar, Home, DollarSign, Settings, 
  Search, Plus, Edit, Trash2, Eye, MessageSquare, CheckCircle2, AlertCircle, 
  Clock, TrendingUp, RefreshCw, Layers, Phone, Building2, Save, X, Key, Check,
  FileCode, Copy, Download
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, AreaChart, Area 
} from 'recharts';
import { Room, Booking, SiteSettings, DashboardStats, RoomType, RentalType, BookingStatus, RoomStatus } from '../types';
import { formatIDR, createWhatsAppUrl } from '../utils/whatsapp';

interface AdminDashboardProps {
  rooms: Room[];
  bookings: Booking[];
  settings: SiteSettings;
  isAdminLoggedIn: boolean;
  onLogin: (password: string) => Promise<boolean>;
  onLogout: () => void;
  onRefreshData: () => void;
  onSaveSettings: (newSettings: Partial<SiteSettings>) => Promise<boolean>;
  onAddRoom: (roomData: Partial<Room>) => Promise<boolean>;
  onUpdateRoom: (roomId: string, roomData: Partial<Room>) => Promise<boolean>;
  onDeleteRoom: (roomId: string) => Promise<boolean>;
  onUpdateBookingStatus: (bookingId: string, status: BookingStatus) => Promise<boolean>;
  onDeleteBooking: (bookingId: string) => Promise<boolean>;
  onUpdateBooking: (bookingId: string, bookingData: Partial<Booking>) => Promise<boolean>;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  rooms,
  bookings,
  settings,
  isAdminLoggedIn,
  onLogin,
  onLogout,
  onRefreshData,
  onSaveSettings,
  onAddRoom,
  onUpdateRoom,
  onDeleteRoom,
  onUpdateBookingStatus,
  onDeleteBooking,
  onUpdateBooking,
}) => {
  // Login State
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  // Active Admin Tab
  const [activeTab, setActiveTab] = useState<'overview' | 'booking' | 'kamar' | 'harga' | 'pengaturan'>('overview');

  // Stats state
  const [stats, setStats] = useState<DashboardStats | null>(null);

  // Booking filters & search
  const [bookingSearch, setBookingSearch] = useState('');
  const [bookingStatusFilter, setBookingStatusFilter] = useState<string>('ALL');
  const [bookingTypeFilter, setBookingTypeFilter] = useState<string>('ALL');
  const [selectedBookingDetail, setSelectedBookingDetail] = useState<Booking | null>(null);

  // Room modal state (Add / Edit)
  const [roomModalOpen, setRoomModalOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState<Room | null>(null);
  const [roomFormData, setRoomFormData] = useState<Partial<Room>>({});

  // Settings form state
  const [settingsFormData, setSettingsFormData] = useState<SiteSettings>(settings);
  const [settingsSaved, setSettingsSaved] = useState(false);
  const [bloggerCopied, setBloggerCopied] = useState(false);

  // Password change state
  const [newAdminPassword, setNewAdminPassword] = useState('');
  const [passwordChangeMsg, setPasswordChangeMsg] = useState('');

  // Fetch Stats
  useEffect(() => {
    if (isAdminLoggedIn) {
      fetch('/api/stats')
        .then((res) => res.json())
        .then((data) => setStats(data))
        .catch((err) => console.error('Failed to load stats', err));
    }
  }, [isAdminLoggedIn, bookings, rooms]);

  useEffect(() => {
    setSettingsFormData(settings);
  }, [settings]);

  // Handle Login
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);
    const success = await onLogin(passwordInput);
    if (!success) {
      setLoginError('Password admin salah. (Default: admin123)');
    } else {
      setPasswordInput('');
    }
    setLoginLoading(false);
  };

  // Login Form Screen if not logged in
  if (!isAdminLoggedIn) {
    return (
      <div className="pt-28 pb-16 max-w-md mx-auto px-4">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400 mx-auto">
            <Shield className="w-8 h-8" />
          </div>

          <div>
            <h1 className="font-serif-display font-bold text-2xl text-white">Login Dashboard Admin</h1>
            <p className="text-xs text-slate-400 mt-1">
              Milenial Room - Sentul Tower Apartemen
            </p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
            {loginError && (
              <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                <span>{loginError}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Password Admin
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  placeholder="Masukkan password admin..."
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-white focus:outline-none focus:border-amber-400"
                />
              </div>
              <p className="text-[10px] text-slate-400 mt-1">
                Gunakan password default: <code className="text-amber-400 font-mono">admin123</code>
              </p>
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/25 active:scale-95 cursor-pointer disabled:opacity-50"
            >
              {loginLoading ? 'MASUK...' : 'MASUK KE DASHBOARD'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Filter Bookings
  const filteredBookings = bookings.filter((b) => {
    if (bookingSearch.trim()) {
      const q = bookingSearch.toLowerCase();
      const matchName = b.customerName.toLowerCase().includes(q);
      const matchCode = b.bookingCode.toLowerCase().includes(q);
      const matchWA = b.whatsapp.includes(q);
      const matchUnit = b.unitNumber.toLowerCase().includes(q);
      if (!matchName && !matchCode && !matchWA && !matchUnit) return false;
    }
    if (bookingStatusFilter !== 'ALL' && b.status !== bookingStatusFilter) {
      return false;
    }
    if (bookingTypeFilter !== 'ALL' && b.roomType !== bookingTypeFilter) {
      return false;
    }
    return true;
  });

  const COLORS = ['#f59e0b', '#10b981', '#3b82f6', '#ec4899'];

  return (
    <div className="pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Top Header & Admin Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-serif-display font-bold text-2xl text-white">Dashboard Admin</h1>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full font-mono">
                ONLINE
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Kelola Pemesanan, Kamar, Harga, & Pengaturan Website Milenial Room
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onRefreshData}
            className="p-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
            title="Refresh Data"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          <button
            onClick={onLogout}
            className="px-4 py-2.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 text-xs font-bold flex items-center gap-1.5 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>KELUAR</span>
          </button>
        </div>
      </div>

      {/* Admin Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar border-b border-slate-800">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
            activeTab === 'overview'
              ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-400/20'
              : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
          }`}
        >
          <LayoutDashboard className="w-4 h-4" />
          <span>ringkasan (OVERVIEW)</span>
        </button>

        <button
          onClick={() => setActiveTab('booking')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
            activeTab === 'booking'
              ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-400/20'
              : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
          }`}
        >
          <Calendar className="w-4 h-4" />
          <span>MANAJEMEN BOOKING ({bookings.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('kamar')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
            activeTab === 'kamar'
              ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-400/20'
              : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
          }`}
        >
          <Home className="w-4 h-4" />
          <span>MANAJEMEN KAMAR ({rooms.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('harga')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
            activeTab === 'harga'
              ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-400/20'
              : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
          }`}
        >
          <DollarSign className="w-4 h-4" />
          <span>MANAJEMEN HARGA</span>
        </button>

        <button
          onClick={() => setActiveTab('pengaturan')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
            activeTab === 'pengaturan'
              ? 'bg-amber-400 text-slate-950 shadow-md shadow-amber-400/20'
              : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
          }`}
        >
          <Settings className="w-4 h-4" />
          <span>PENGATURAN WEBSITE</span>
        </button>
      </div>

      {/* TAB 1: OVERVIEW METRICS & CHARTS */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          {/* 8 Mandated Metrics Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold block mb-1">TOTAL BOOKING</span>
              <span className="font-serif-display font-bold text-2xl text-white">{stats?.totalBooking ?? bookings.length}</span>
              <span className="text-[10px] text-slate-400 block mt-1">Seluruh Riwayat</span>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4">
              <span className="text-[10px] text-amber-400 uppercase tracking-wider font-bold block mb-1">BOOKING HARI INI</span>
              <span className="font-serif-display font-bold text-2xl text-amber-400">{stats?.bookingHariIni ?? 0}</span>
              <span className="text-[10px] text-slate-400 block mt-1">Check-in Hari Ini</span>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4">
              <span className="text-[10px] text-blue-400 uppercase tracking-wider font-bold block mb-1">BOOKING MENDATANG</span>
              <span className="font-serif-display font-bold text-2xl text-blue-400">{stats?.bookingMendatang ?? 0}</span>
              <span className="text-[10px] text-slate-400 block mt-1">Jadwal Selanjutnya</span>
            </div>

            <div className="bg-slate-900/90 border border-emerald-500/30 bg-emerald-500/5 rounded-2xl p-4">
              <span className="text-[10px] text-emerald-400 uppercase tracking-wider font-bold block mb-1">KAMAR TERSEDIA</span>
              <span className="font-serif-display font-bold text-2xl text-emerald-400">
                {stats?.kamarTersedia ?? rooms.filter(r => r.status === 'AVAILABLE').length}
              </span>
              <span className="text-[10px] text-slate-400 block mt-1">Siap Ditempati</span>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4">
              <span className="text-[10px] text-amber-300 uppercase tracking-wider font-bold block mb-1">KAMAR TERISI</span>
              <span className="font-serif-display font-bold text-2xl text-white">
                {stats?.kamarTerisi ?? rooms.filter(r => r.status === 'BOOKED' || r.status === 'CHECK-IN').length}
              </span>
              <span className="text-[10px] text-slate-400 block mt-1">Check-in / Terisi</span>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4">
              <span className="text-[10px] text-cyan-400 uppercase tracking-wider font-bold block mb-1">KAMAR CLEANING</span>
              <span className="font-serif-display font-bold text-2xl text-cyan-400">
                {stats?.kamarCleaning ?? rooms.filter(r => r.status === 'CLEANING').length}
              </span>
              <span className="text-[10px] text-slate-400 block mt-1">Pembersihan Unit</span>
            </div>

            <div className="bg-slate-900/90 border border-amber-500/30 rounded-2xl p-4">
              <span className="text-[10px] text-amber-400 uppercase tracking-wider font-bold block mb-1">TOTAL PENDAPATAN</span>
              <span className="font-serif-display font-bold text-xl text-amber-400">
                {formatIDR(stats?.totalPendapatan ?? 0)}
              </span>
              <span className="text-[10px] text-slate-400 block mt-1">Booking Dikonfirmasi</span>
            </div>

            <div className="bg-slate-900/90 border border-rose-500/30 bg-rose-500/5 rounded-2xl p-4">
              <span className="text-[10px] text-rose-400 uppercase tracking-wider font-bold block mb-1">MENUNGGU KONFIRMASI</span>
              <span className="font-serif-display font-bold text-2xl text-rose-400">
                {stats?.bookingMenungguKonfirmasi ?? bookings.filter(b => b.status === 'MENUNGGU KONFIRMASI').length}
              </span>
              <span className="text-[10px] text-slate-400 block mt-1">Butuh Respon Admin</span>
            </div>
          </div>

          {/* Recharts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Chart 1: Booking per Hari */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-3">
              <h3 className="font-serif-display font-bold text-base text-white">Grafik Booking Per Hari</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stats?.bookingsPerDay || []}>
                    <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} />
                    <YAxis stroke="#94a3b8" fontSize={11} allowDecimals={false} />
                    <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff' }} />
                    <Bar dataKey="total" fill="#f59e0b" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart 2: Booking Berdasarkan Tipe Kamar */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-3">
              <h3 className="font-serif-display font-bold text-base text-white">Booking Berdasarkan Tipe Kamar</h3>
              <div className="h-64 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={stats?.bookingsByRoomType || []}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                      label={({ name, percent }) => `${name} (${((percent || 0) * 100).toFixed(0)}%)`}
                    >
                      {(stats?.bookingsByRoomType || []).map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MANAJEMEN BOOKING ADMIN */}
      {activeTab === 'booking' && (
        <div className="space-y-6">
          {/* Filter Bar */}
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Cari pemesan, kode, WA..."
                value={bookingSearch}
                onChange={(e) => setBookingSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <select
                value={bookingStatusFilter}
                onChange={(e) => setBookingStatusFilter(e.target.value)}
                className="px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-amber-400"
              >
                <option value="ALL">Semua Status</option>
                <option value="MENUNGGU KONFIRMASI">MENUNGGU KONFIRMASI</option>
                <option value="DIKONFIRMASI">DIKONFIRMASI</option>
                <option value="CHECK-IN">CHECK-IN</option>
                <option value="SELESAI">SELESAI</option>
                <option value="DIBATALKAN">DIBATALKAN</option>
              </select>

              <select
                value={bookingTypeFilter}
                onChange={(e) => setBookingTypeFilter(e.target.value)}
                className="px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white focus:outline-none focus:border-amber-400"
              >
                <option value="ALL">Semua Tipe Kamar</option>
                <option value="Studio">Studio</option>
                <option value="1 Bedroom">1 Bedroom</option>
                <option value="2 Bedroom">2 Bedroom</option>
              </select>
            </div>
          </div>

          {/* Bookings Table */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950 text-amber-400 uppercase tracking-wider font-semibold">
                  <tr>
                    <th className="p-3.5">Kode Booking</th>
                    <th className="p-3.5">Pemesan & WA</th>
                    <th className="p-3.5">Kamar & Unit</th>
                    <th className="p-3.5">Jenis Sewa</th>
                    <th className="p-3.5">Check-in</th>
                    <th className="p-3.5">Total</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {filteredBookings.map((b) => {
                    const customerWaUrl = createWhatsAppUrl(
                      b.whatsapp,
                      `Halo Kak ${b.customerName}, mengenai booking ${b.bookingCode} kamar ${b.roomType} di Milenial Room Sentul Tower...`
                    );

                    return (
                      <tr key={b.id} className="hover:bg-slate-800/50">
                        <td className="p-3.5 font-mono font-bold text-amber-300">
                          {b.bookingCode}
                        </td>
                        <td className="p-3.5">
                          <div className="font-bold text-white">{b.customerName}</div>
                          <div className="text-[11px] text-slate-400 flex items-center gap-1">
                            <Phone className="w-3 h-3 text-emerald-400" />
                            <span>{b.whatsapp}</span>
                          </div>
                        </td>
                        <td className="p-3.5">
                          <span className="font-semibold text-white">{b.roomType}</span>
                          <span className="block text-[11px] text-slate-400">{b.unitNumber}</span>
                        </td>
                        <td className="p-3.5 font-medium">{b.rentalType}</td>
                        <td className="p-3.5">
                          <div>{b.checkInDate}</div>
                          <div className="text-[11px] text-slate-400">{b.checkInTime} WIB</div>
                        </td>
                        <td className="p-3.5 font-bold text-amber-400">
                          {formatIDR(b.total)}
                        </td>
                        <td className="p-3.5">
                          <select
                            value={b.status}
                            onChange={(e) => onUpdateBookingStatus(b.id, e.target.value as BookingStatus)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase border focus:outline-none ${
                              b.status === 'DIKONFIRMASI'
                                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                                : b.status === 'MENUNGGU KONFIRMASI'
                                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                                : b.status === 'CHECK-IN'
                                ? 'bg-blue-500/20 text-blue-300 border-blue-500/40'
                                : b.status === 'SELESAI'
                                ? 'bg-purple-500/20 text-purple-300 border-purple-500/40'
                                : 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                            }`}
                          >
                            <option value="MENUNGGU KONFIRMASI">MENUNGGU KONFIRMASI</option>
                            <option value="DIKONFIRMASI">DIKONFIRMASI</option>
                            <option value="CHECK-IN">CHECK-IN</option>
                            <option value="SELESAI">SELESAI</option>
                            <option value="DIBATALKAN">DIBATALKAN</option>
                          </select>
                        </td>
                        <td className="p-3.5 text-right space-x-2">
                          {/* Direct WhatsApp Chat with Customer Button */}
                          <a
                            href={customerWaUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold hover:bg-emerald-500/30 transition-colors"
                            title="Chat WhatsApp Customer"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                            <span>CHAT WA</span>
                          </a>

                          <button
                            onClick={() => setSelectedBookingDetail(b)}
                            className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
                            title="Detail Booking"
                          >
                            <Eye className="w-4 h-4" />
                          </button>

                          <button
                            onClick={() => onDeleteBooking(b.id)}
                            className="p-1.5 rounded-lg bg-rose-500/20 text-rose-300 hover:bg-rose-500/30"
                            title="Hapus Booking"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: MANAJEMEN KAMAR */}
      {activeTab === 'kamar' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-serif-display font-bold text-xl text-white">Daftar Kamar / Listing</h3>
            <button
              onClick={() => {
                setEditingRoom(null);
                setRoomFormData({
                  type: 'Studio',
                  status: 'AVAILABLE',
                  prices: { ...settings.defaultPrices }
                });
                setRoomModalOpen(true);
              }}
              className="px-4 py-2.5 rounded-xl bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-amber-500/20 active:scale-95 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>TAMBAH KAMAR BARU</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rooms.map((room) => (
              <div key={room.id} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden p-4 space-y-3">
                <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-slate-950">
                  <img src={room.mainImage} alt={room.name} className="w-full h-full object-cover" />
                  <div className="absolute top-2 left-2 bg-slate-950/80 px-2.5 py-1 rounded text-[11px] font-bold text-amber-300 border border-slate-800">
                    {room.type}
                  </div>
                  <div className="absolute top-2 right-2">
                    <select
                      value={room.status}
                      onChange={(e) => onUpdateRoom(room.id, { status: e.target.value as RoomStatus })}
                      className="bg-slate-950 text-white font-bold text-[10px] px-2 py-1 rounded border border-slate-700 focus:outline-none"
                    >
                      <option value="AVAILABLE">AVAILABLE</option>
                      <option value="BOOKED">BOOKED</option>
                      <option value="CHECK-IN">CHECK-IN</option>
                      <option value="CHECK-OUT">CHECK-OUT</option>
                      <option value="CLEANING">CLEANING</option>
                      <option value="MAINTENANCE">MAINTENANCE</option>
                    </select>
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-white text-base">{room.name}</h4>
                  <p className="text-xs text-slate-400">Unit: {room.unitNumber}</p>
                </div>

                <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-800">
                  <span className="text-slate-400">Transit 3 Jam:</span>
                  <span className="font-bold text-amber-400">{formatIDR(room.prices.transit3h)}</span>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <button
                    onClick={() => {
                      setEditingRoom(room);
                      setRoomFormData(room);
                      setRoomModalOpen(true);
                    }}
                    className="flex-1 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center justify-center gap-1"
                  >
                    <Edit className="w-3.5 h-3.5" /> Edit
                  </button>
                  <button
                    onClick={() => onDeleteRoom(room.id)}
                    className="py-2 px-3 rounded-xl bg-rose-500/20 text-rose-300 hover:bg-rose-500/30 text-xs font-bold"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: MANAJEMEN HARGA */}
      {activeTab === 'harga' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
          <div>
            <h3 className="font-serif-display font-bold text-xl text-white">Manajemen Harga Default Website</h3>
            <p className="text-xs text-slate-400 mt-1">
              Atur harga acuan default untuk Transit & Menginap. Perubahan akan langsung memengaruhi kalkulasi booking pengguna.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Transit 3 Jam (Rp)</label>
              <input
                type="number"
                value={settingsFormData.defaultPrices.transit3h}
                onChange={(e) =>
                  setSettingsFormData({
                    ...settingsFormData,
                    defaultPrices: { ...settingsFormData.defaultPrices, transit3h: Number(e.target.value) }
                  })
                }
                className="w-full px-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-amber-400 font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Transit 4 Jam (Rp)</label>
              <input
                type="number"
                value={settingsFormData.defaultPrices.transit4h}
                onChange={(e) =>
                  setSettingsFormData({
                    ...settingsFormData,
                    defaultPrices: { ...settingsFormData.defaultPrices, transit4h: Number(e.target.value) }
                  })
                }
                className="w-full px-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-amber-400 font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Transit 6 Jam (Rp)</label>
              <input
                type="number"
                value={settingsFormData.defaultPrices.transit6h}
                onChange={(e) =>
                  setSettingsFormData({
                    ...settingsFormData,
                    defaultPrices: { ...settingsFormData.defaultPrices, transit6h: Number(e.target.value) }
                  })
                }
                className="w-full px-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-amber-400 font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Full Day Weekday (Rp)</label>
              <input
                type="number"
                value={settingsFormData.defaultPrices.weekday}
                onChange={(e) =>
                  setSettingsFormData({
                    ...settingsFormData,
                    defaultPrices: { ...settingsFormData.defaultPrices, weekday: Number(e.target.value) }
                  })
                }
                className="w-full px-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-amber-400 font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Full Day Weekend (Rp)</label>
              <input
                type="number"
                value={settingsFormData.defaultPrices.weekend}
                onChange={(e) =>
                  setSettingsFormData({
                    ...settingsFormData,
                    defaultPrices: { ...settingsFormData.defaultPrices, weekend: Number(e.target.value) }
                  })
                }
                className="w-full px-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-sm text-amber-400 font-bold"
              />
            </div>
          </div>

          <button
            onClick={async () => {
              await onSaveSettings(settingsFormData);
              setSettingsSaved(true);
              setTimeout(() => setSettingsSaved(false), 3000);
            }}
            className="px-6 py-3 rounded-xl bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>SIMPAN PERUBAHAN HARGA</span>
          </button>
        </div>
      )}

      {/* TAB 5: PENGATURAN WEBSITE */}
      {activeTab === 'pengaturan' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
          {settingsSaved && (
            <div className="p-3 bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2 rounded-xl">
              <Check className="w-4 h-4 text-emerald-400" />
              <span>Pengaturan website berhasil disimpan!</span>
            </div>
          )}

          <div>
            <h3 className="font-serif-display font-bold text-xl text-white">Pengaturan Utama Website</h3>
            <p className="text-xs text-slate-400 mt-1">
              Ubah Nama Website, Tagline, Nomor WhatsApp Admin, Alamat, & Password Admin tanpa mengubah kode program.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Nama Website</label>
              <input
                type="text"
                value={settingsFormData.siteName}
                onChange={(e) => setSettingsFormData({ ...settingsFormData, siteName: e.target.value })}
                className="w-full px-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Tagline</label>
              <input
                type="text"
                value={settingsFormData.tagline}
                onChange={(e) => setSettingsFormData({ ...settingsFormData, tagline: e.target.value })}
                className="w-full px-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Logo URL Website</label>
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  value={settingsFormData.logoUrl || ''}
                  onChange={(e) => setSettingsFormData({ ...settingsFormData, logoUrl: e.target.value })}
                  placeholder="/logo.jpg atau URL gambar logo..."
                  className="w-full px-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-amber-300 font-mono"
                />
                <div className="w-10 h-10 rounded-xl bg-slate-950 border border-amber-400/40 p-0.5 shrink-0 overflow-hidden flex items-center justify-center">
                  <img
                    src={settingsFormData.logoUrl || '/logo.jpg'}
                    alt="Logo Preview"
                    className="w-full h-full object-cover rounded-lg"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Nomor WhatsApp Admin (WHATSAPP_ADMIN_NUMBER)</label>
              <input
                type="text"
                value={settingsFormData.whatsappAdminNumber}
                onChange={(e) => setSettingsFormData({ ...settingsFormData, whatsappAdminNumber: e.target.value })}
                className="w-full px-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-emerald-400 font-mono font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Alamat Apartemen</label>
              <input
                type="text"
                value={settingsFormData.address}
                onChange={(e) => setSettingsFormData({ ...settingsFormData, address: e.target.value })}
                className="w-full px-3 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white"
              />
            </div>
          </div>

          {/* Change Password Admin */}
          <div className="pt-4 border-t border-slate-800 space-y-3">
            <h4 className="font-bold text-white text-sm flex items-center gap-1.5">
              <Key className="w-4 h-4 text-amber-400" />
              <span>Ganti Password Dashboard Admin</span>
            </h4>
            {passwordChangeMsg && (
              <p className="text-xs text-emerald-400 font-medium">{passwordChangeMsg}</p>
            )}
            <div className="flex items-center gap-2 max-w-md">
              <input
                type="password"
                placeholder="Password baru (min 4 karakter)..."
                value={newAdminPassword}
                onChange={(e) => setNewAdminPassword(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white"
              />
              <button
                type="button"
                onClick={async () => {
                  if (newAdminPassword.length >= 4) {
                    const res = await fetch('/api/auth/change-password', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ newPassword: newAdminPassword })
                    });
                    if (res.ok) {
                      setPasswordChangeMsg('Password admin berhasil diperbarui!');
                      setNewAdminPassword('');
                    }
                  }
                }}
                className="px-4 py-2 rounded-xl bg-amber-400 text-slate-950 font-bold text-xs shrink-0"
              >
                Ubah Password
              </button>
            </div>
          </div>

          {/* Export Tema Blogger XML Section */}
          <div className="pt-6 border-t border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-serif-display font-bold text-white text-base flex items-center gap-2">
                <FileCode className="w-5 h-5 text-amber-400" />
                <span>Export Tema Blogger XML (Blogspot)</span>
              </h4>
              <span className="bg-emerald-400/10 border border-emerald-400/30 text-emerald-400 text-[10px] font-bold px-2.5 py-1 rounded-full">
                Siap Dipasang di Blogger
              </span>
            </div>

            <p className="text-slate-300 text-xs leading-relaxed">
              Gunakan file XML di bawah ini untuk mengubah tampilan blog Blogger / Blogspot Anda menjadi website pemesanan kamar <strong className="text-amber-300">MILENIAL ROOM</strong> tanpa error parser XML.
            </p>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                <span>File: /public/blogger-theme.xml</span>
                <span className="text-amber-400 font-bold">XML 1.0 UTF-8 Valid</span>
              </div>

              <div className="bg-slate-900/90 p-3 rounded-lg border border-slate-800 font-mono text-[11px] text-amber-300 overflow-x-auto">
                <code>&lt;?xml version=&quot;1.0&quot; encoding=&quot;UTF-8&quot; ?&gt;</code><br />
                <code>&lt;!DOCTYPE html&gt;</code><br />
                <code>&lt;html b:css=&#39;false&#39; b:layoutsVersion=&#39;3&#39; xmlns=&#39;http://www.w3.org/1999/xhtml&#39; ... &gt;</code>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      const res = await fetch('/blogger-theme.xml');
                      const xmlText = await res.text();
                      await navigator.clipboard.writeText(xmlText);
                      setBloggerCopied(true);
                      setTimeout(() => setBloggerCopied(false), 3000);
                    } catch (e) {
                      alert('Gagal menyalin. Silakan unduh file XML secara langsung.');
                    }
                  }}
                  className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center gap-2 active:scale-95 transition-all cursor-pointer"
                >
                  <Copy className="w-4 h-4" />
                  <span>{bloggerCopied ? 'KODE XML BERHASIL DISALIN!' : 'SALIN KODE TEMPLATE BLOGGER XML'}</span>
                </button>

                <a
                  href="/blogger-theme.xml"
                  download="milenial-room-blogger-theme.xml"
                  className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-amber-400 text-slate-200 text-xs font-bold flex items-center gap-2 transition-all"
                >
                  <Download className="w-4 h-4 text-amber-400" />
                  <span>UNDUH FILE TEMPLATE XML</span>
                </a>
              </div>
            </div>

            {/* Step-by-Step Installation Guide */}
            <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 space-y-2 text-xs text-slate-300">
              <h5 className="font-bold text-amber-300 text-xs uppercase tracking-wider">Panduan Pemasangan di Blogger:</h5>
              <ol className="list-decimal list-inside space-y-1.5 text-slate-300">
                <li>Buka dashboard <a href="https://www.blogger.com" target="_blank" rel="noreferrer" className="text-amber-400 underline">Blogger.com</a> dan pilih blog Anda.</li>
                <li>Klik menu <strong className="text-white">Tema (Theme)</strong> di bilah navigasi kiri.</li>
                <li>Klik ikon panah kecil di sebelah tombol <strong className="text-white">Sesuaikan (Customize)</strong>, lalu pilih <strong className="text-white">Edit HTML</strong>.</li>
                <li>Hapus seluruh kode lama (Ctrl+A kemudian Delete), lalu **Tempel (Paste)** kode XML yang telah disalin.</li>
                <li>Klik tombol <strong className="text-white">Simpan (Ikon Disket)</strong> di pojok kanan atas. Selesai!</li>
              </ol>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={async () => {
                await onSaveSettings(settingsFormData);
                setSettingsSaved(true);
                setTimeout(() => setSettingsSaved(false), 3000);
              }}
              className="px-6 py-3 rounded-xl bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>SIMPAN SEMUA PENGATURAN</span>
            </button>
          </div>
        </div>
      )}

      {/* ROOM MODAL (ADD / EDIT) */}
      {roomModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg p-6 space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-serif-display font-bold text-lg text-white">
                {editingRoom ? 'Edit Kamar' : 'Tambah Kamar Baru'}
              </h3>
              <button onClick={() => setRoomModalOpen(false)} className="p-1 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Nama Kamar</label>
                <input
                  type="text"
                  value={roomFormData.name || ''}
                  onChange={(e) => setRoomFormData({ ...roomFormData, name: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Nomor Unit</label>
                <input
                  type="text"
                  placeholder="Tower A - 1205"
                  value={roomFormData.unitNumber || ''}
                  onChange={(e) => setRoomFormData({ ...roomFormData, unitNumber: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Tipe Kamar</label>
                  <select
                    value={roomFormData.type || 'Studio'}
                    onChange={(e) => setRoomFormData({ ...roomFormData, type: e.target.value as RoomType })}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white"
                  >
                    <option value="Studio">Studio</option>
                    <option value="1 Bedroom">1 Bedroom</option>
                    <option value="2 Bedroom">2 Bedroom</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-medium mb-1">Status</label>
                  <select
                    value={roomFormData.status || 'AVAILABLE'}
                    onChange={(e) => setRoomFormData({ ...roomFormData, status: e.target.value as RoomStatus })}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white"
                  >
                    <option value="AVAILABLE">AVAILABLE</option>
                    <option value="BOOKED">BOOKED</option>
                    <option value="CHECK-IN">CHECK-IN</option>
                    <option value="CLEANING">CLEANING</option>
                    <option value="MAINTENANCE">MAINTENANCE</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">URL Foto Utama</label>
                <input
                  type="text"
                  value={roomFormData.mainImage || ''}
                  onChange={(e) => setRoomFormData({ ...roomFormData, mainImage: e.target.value, images: [e.target.value] })}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Deskripsi</label>
                <textarea
                  rows={3}
                  value={roomFormData.description || ''}
                  onChange={(e) => setRoomFormData({ ...roomFormData, description: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white"
                />
              </div>
            </div>

            <button
              onClick={async () => {
                if (editingRoom) {
                  await onUpdateRoom(editingRoom.id, roomFormData);
                } else {
                  await onAddRoom(roomFormData);
                }
                setRoomModalOpen(false);
              }}
              className="w-full py-3 rounded-xl bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider"
            >
              SIMPAN KAMAR
            </button>
          </div>
        </div>
      )}

      {/* BOOKING DETAIL MODAL */}
      {selectedBookingDetail && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="font-serif-display font-bold text-lg text-white">Detail Booking</h3>
                <span className="text-xs font-mono text-amber-400">{selectedBookingDetail.bookingCode}</span>
              </div>
              <button onClick={() => setSelectedBookingDetail(null)} className="p-1 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2 text-xs text-slate-300">
              <p><strong>Nama Pemesan:</strong> {selectedBookingDetail.customerName}</p>
              <p><strong>Nomor WhatsApp:</strong> {selectedBookingDetail.whatsapp}</p>
              <p><strong>Tipe Kamar:</strong> {selectedBookingDetail.roomType}</p>
              <p><strong>Nomor Unit:</strong> {selectedBookingDetail.unitNumber}</p>
              <p><strong>Jenis Sewa:</strong> {selectedBookingDetail.rentalType}</p>
              <p><strong>Check-in:</strong> {selectedBookingDetail.checkInDate} ({selectedBookingDetail.checkInTime} WIB)</p>
              <p><strong>Check-out:</strong> {selectedBookingDetail.checkOutDate}</p>
              <p><strong>Jumlah Tamu:</strong> {selectedBookingDetail.guests} Orang</p>
              <p><strong>Total Price:</strong> {formatIDR(selectedBookingDetail.total)}</p>
              <p><strong>Status:</strong> {selectedBookingDetail.status}</p>
              {selectedBookingDetail.notes && <p><strong>Catatan:</strong> {selectedBookingDetail.notes}</p>}
            </div>

            <div className="pt-2">
              <a
                href={createWhatsAppUrl(
                  selectedBookingDetail.whatsapp,
                  `Halo Kak ${selectedBookingDetail.customerName}, konfirmasi booking ${selectedBookingDetail.bookingCode}...`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs uppercase flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>CHAT WHATSAPP CUSTOMER</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
