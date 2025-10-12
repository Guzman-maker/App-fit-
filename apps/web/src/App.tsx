import React from 'react';
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import Dashboard from '@/pages/Dashboard';
import CalendarPage from '@/pages/CalendarPage';
import PatientsPage from '@/pages/PatientsPage';
import NotesPage from '@/pages/NotesPage';
import BillingPage from '@/pages/BillingPage';
import SettingsPage from '@/pages/SettingsPage';

function Private({ children }: { children: React.ReactNode }) {
  const { token } = useAuth();
  const loc = useLocation();
  if (!token) return <Navigate to="/login" state={{ from: loc }} replace />;
  return <>{children}</>;
}

function Layout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  return (
    <div className="min-h-screen bg-glass">
      <nav className="sticky top-0 z-10 backdrop-blur bg-black/30 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4">
          <Link to="/" className="font-bold text-primary-400">THERAPYPRO</Link>
          <Link to="/calendar" className="hover:text-primary-300">Calendario</Link>
          <Link to="/patients" className="hover:text-primary-300">Pacientes</Link>
          <Link to="/notes" className="hover:text-primary-300">Notas</Link>
          <Link to="/billing" className="hover:text-primary-300">Facturación</Link>
          <Link to="/settings" className="hover:text-primary-300">Config</Link>
          <div className="ml-auto flex items-center gap-3">
            <div className="text-sm text-slate-300">{user?.name}</div>
            <button onClick={logout} className="text-slate-400 hover:text-white">Salir</button>
          </div>
        </div>
      </nav>
      <main className="max-w-6xl mx-auto">{children}</main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Private><Layout><Dashboard /></Layout></Private>} />
        <Route path="/calendar" element={<Private><Layout><CalendarPage /></Layout></Private>} />
        <Route path="/patients" element={<Private><Layout><PatientsPage /></Layout></Private>} />
        <Route path="/notes" element={<Private><Layout><NotesPage /></Layout></Private>} />
        <Route path="/billing" element={<Private><Layout><BillingPage /></Layout></Private>} />
        <Route path="/settings" element={<Private><Layout><SettingsPage /></Layout></Private>} />
      </Routes>
    </AuthProvider>
  );
}
