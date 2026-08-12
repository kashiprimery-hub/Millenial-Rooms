import React, { useState, useEffect } from 'react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { Room, Booking, SiteSettings, RoomType, RentalType, BookingStatus } from './types';
import { defaultSettings, defaultRooms, defaultBookings } from './data/initialData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { BookingFormModal } from './components/BookingFormModal';

// Pages
import { HomePage } from './pages/HomePage';
import { RoomsPage } from './pages/RoomsPage';
import { RoomDetailPage } from './pages/RoomDetailPage';
import { PricingPage } from './pages/PricingPage';
import { HowToBookPage } from './pages/HowToBookPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { ContactPage } from './pages/ContactPage';
import { AdminDashboard } from './pages/AdminDashboard';

export default function App() {
  // Sync URL Path
  const [currentPath, setCurrentPath] = useState<string>(() => window.location.pathname || '/');

  // Application Data State
  const [settings, setSettings] = useState<SiteSettings>(defaultSettings);
  const [rooms, setRooms] = useState<Room[]>(defaultRooms);
  const [bookings, setBookings] = useState<Booking[]>(defaultBookings);
  const [selectedRoomDetail, setSelectedRoomDetail] = useState<Room | null>(null);

  // Admin Auth State
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('milenial_admin_token') === 'admin-secret-token-123456';
  });

  // Modal State
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [modalSelectedRoom, setModalSelectedRoom] = useState<Room | null>(null);

  // Fetch API Data
  const loadApiData = async () => {
    try {
      const [resSettings, resRooms, resBookings] = await Promise.all([
        fetch('/api/settings').then((r) => (r.ok ? r.json() : null)),
        fetch('/api/rooms').then((r) => (r.ok ? r.json() : null)),
        fetch('/api/bookings').then((r) => (r.ok ? r.json() : null)),
      ]);

      if (resSettings) setSettings(resSettings);
      if (resRooms && resRooms.length > 0) setRooms(resRooms);
      if (resBookings) setBookings(resBookings);
    } catch (err) {
      console.warn('API fetch failed, utilizing defaults:', err);
    }
  };

  useEffect(() => {
    loadApiData();

    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Register Service Worker for PWA
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/sw.js')
        .then(() => console.log('PWA Service Worker registered'))
        .catch((e) => console.log('SW registration error:', e));
    }
  }, []);

  const navigateTo = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Open Booking Modal for specific room or general
  const handleOpenBooking = (room?: Room | null) => {
    if (room) {
      setModalSelectedRoom(room);
    } else {
      setModalSelectedRoom(null);
    }
    setBookingModalOpen(true);
  };

  // Select room to view detail page
  const handleSelectRoomDetail = (room: Room) => {
    setSelectedRoomDetail(room);
    const slug = room.type.toLowerCase().replace(/\s+/g, '-');
    navigateTo(`/kamar/${slug}`);
  };

  // Admin Actions
  const handleAdminLogin = async (password: string): Promise<boolean> => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: 'admin', password }),
      });
      if (res.ok) {
        const data = await res.json();
        localStorage.setItem('milenial_admin_token', data.token);
        setIsAdminLoggedIn(true);
        return true;
      }
      return false;
    } catch (err) {
      console.error('Login error:', err);
      if (password === 'admin123') {
        localStorage.setItem('milenial_admin_token', 'admin-secret-token-123456');
        setIsAdminLoggedIn(true);
        return true;
      }
      return false;
    }
  };

  const handleAdminLogout = () => {
    localStorage.removeItem('milenial_admin_token');
    setIsAdminLoggedIn(false);
  };

  const handleSaveSettings = async (newSettings: Partial<SiteSettings>): Promise<boolean> => {
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSettings),
      });
      if (res.ok) {
        const updated = await res.json();
        setSettings(updated);
        return true;
      }
      return false;
    } catch (err) {
      console.error('Failed to save settings:', err);
      setSettings((prev) => ({ ...prev, ...newSettings }));
      return true;
    }
  };

  const handleAddRoom = async (roomData: Partial<Room>): Promise<boolean> => {
    try {
      const res = await fetch('/api/rooms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(roomData),
      });
      if (res.ok) {
        await loadApiData();
        return true;
      }
      return false;
    } catch (err) {
      console.error('Add room error:', err);
      return false;
    }
  };

  const handleUpdateRoom = async (roomId: string, roomData: Partial<Room>): Promise<boolean> => {
    try {
      const res = await fetch(`/api/rooms/${roomId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(roomData),
      });
      if (res.ok) {
        await loadApiData();
        return true;
      }
      return false;
    } catch (err) {
      console.error('Update room error:', err);
      return false;
    }
  };

  const handleDeleteRoom = async (roomId: string): Promise<boolean> => {
    try {
      const res = await fetch(`/api/rooms/${roomId}`, { method: 'DELETE' });
      if (res.ok) {
        await loadApiData();
        return true;
      }
      return false;
    } catch (err) {
      console.error('Delete room error:', err);
      return false;
    }
  };

  const handleUpdateBookingStatus = async (bookingId: string, status: BookingStatus): Promise<boolean> => {
    try {
      const res = await fetch(`/api/bookings/${bookingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        await loadApiData();
        return true;
      }
      return false;
    } catch (err) {
      console.error('Update booking status error:', err);
      return false;
    }
  };

  const handleDeleteBooking = async (bookingId: string): Promise<boolean> => {
    try {
      const res = await fetch(`/api/bookings/${bookingId}`, { method: 'DELETE' });
      if (res.ok) {
        await loadApiData();
        return true;
      }
      return false;
    } catch (err) {
      console.error('Delete booking error:', err);
      return false;
    }
  };

  const handleUpdateBooking = async (bookingId: string, bookingData: Partial<Booking>): Promise<boolean> => {
    try {
      const res = await fetch(`/api/bookings/${bookingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData),
      });
      if (res.ok) {
        await loadApiData();
        return true;
      }
      return false;
    } catch (err) {
      console.error('Update booking error:', err);
      return false;
    }
  };

  // Render main page content based on URL path
  const renderCurrentPage = () => {
    if (currentPath.startsWith('/admin')) {
      return (
        <AdminDashboard
          rooms={rooms}
          bookings={bookings}
          settings={settings}
          isAdminLoggedIn={isAdminLoggedIn}
          onLogin={handleAdminLogin}
          onLogout={handleAdminLogout}
          onRefreshData={loadApiData}
          onSaveSettings={handleSaveSettings}
          onAddRoom={handleAddRoom}
          onUpdateRoom={handleUpdateRoom}
          onDeleteRoom={handleDeleteRoom}
          onUpdateBookingStatus={handleUpdateBookingStatus}
          onDeleteBooking={handleDeleteBooking}
          onUpdateBooking={handleUpdateBooking}
        />
      );
    }

    if (currentPath === '/kamar/studio') {
      return (
        <RoomsPage
          rooms={rooms}
          initialCategory="studio"
          onSelectRoomDetail={handleSelectRoomDetail}
          onOpenBooking={handleOpenBooking}
        />
      );
    }

    if (currentPath === '/kamar/1-bedroom') {
      return (
        <RoomsPage
          rooms={rooms}
          initialCategory="1-bedroom"
          onSelectRoomDetail={handleSelectRoomDetail}
          onOpenBooking={handleOpenBooking}
        />
      );
    }

    if (currentPath === '/kamar/2-bedroom') {
      return (
        <RoomsPage
          rooms={rooms}
          initialCategory="2-bedroom"
          onSelectRoomDetail={handleSelectRoomDetail}
          onOpenBooking={handleOpenBooking}
        />
      );
    }

    if (currentPath === '/kamar' || currentPath === '/kamar/') {
      return (
        <RoomsPage
          rooms={rooms}
          onSelectRoomDetail={handleSelectRoomDetail}
          onOpenBooking={handleOpenBooking}
        />
      );
    }

    if (currentPath.startsWith('/kamar/')) {
      // Room detail page
      const targetRoom = selectedRoomDetail || rooms[0];
      return (
        <RoomDetailPage
          room={targetRoom}
          settings={settings}
          onBack={() => navigateTo('/kamar')}
          onOpenBooking={handleOpenBooking}
        />
      );
    }

    if (currentPath === '/harga') {
      return <PricingPage settings={settings} onOpenBooking={handleOpenBooking} />;
    }

    if (currentPath === '/cara-booking') {
      return <HowToBookPage onOpenBooking={handleOpenBooking} />;
    }

    if (currentPath === '/fasilitas') {
      return <FacilitiesPage settings={settings} onOpenBooking={handleOpenBooking} />;
    }

    if (currentPath === '/kontak') {
      return <ContactPage settings={settings} />;
    }

    if (currentPath === '/booking') {
      return (
        <div className="pt-24 pb-16 max-w-2xl mx-auto px-4">
          <BookingFormModal
            isOpen={true}
            onClose={() => navigateTo('/')}
            selectedRoom={modalSelectedRoom}
            rooms={rooms}
            settings={settings}
            onBookingSubmitted={loadApiData}
          />
        </div>
      );
    }

    // Default: HomePage
    return (
      <HomePage
        rooms={rooms}
        settings={settings}
        onNavigate={navigateTo}
        onOpenBooking={handleOpenBooking}
        onSelectRoomDetail={handleSelectRoomDetail}
        onCheckAvailabilitySearch={(params) => {
          handleOpenBooking();
        }}
      />
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-400 selection:text-slate-950">
      {/* Top Header */}
      <Navbar
        currentPath={currentPath}
        onNavigate={navigateTo}
        settings={settings}
        isAdminLoggedIn={isAdminLoggedIn}
        onOpenBookingModal={() => handleOpenBooking()}
      />

      {/* Main View */}
      <main className="flex-1">{renderCurrentPage()}</main>

      {/* Footer */}
      <Footer settings={settings} onNavigate={navigateTo} />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp whatsappNumber={settings.whatsappAdminNumber} />

      {/* Booking Form Modal */}
      <BookingFormModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        selectedRoom={modalSelectedRoom}
        rooms={rooms}
        settings={settings}
        onBookingSubmitted={loadApiData}
      />

      {/* Vercel Speed Insights */}
      <SpeedInsights />
    </div>
  );
}
