import { Routes, Route, Navigate } from 'react-router-dom'
import './App.css'

import Navbar from './components/NavbarModern'
import Dashboard from './pages/DashboardModern'
import Events from './pages/EventsModern'
import Shows from './pages/ShowsModern'

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <div className="page-shell">
        <main>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/events" element={<Events />} />
            <Route path="/shows" element={<Shows />} />
          </Routes>
        </main>

        <footer className="mt-12 border-t border-pink-100/80 pt-7">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-lg font-bold leading-tight text-slate-900 sm:text-xl">
                © 2026 <span className="font-extrabold">Intan Show Tracker</span>
              </p>
              <p className="mt-1 text-sm text-slate-400 sm:text-base">Data disinkronkan otomatis dari API JKT48.</p>
            </div>

            <div className="inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-xs text-slate-600 shadow-md shadow-slate-100 sm:text-sm">
              Built with <span className="mx-1 text-pink-500">💖</span> by
              <span className="ml-2 font-semibold text-slate-900">Bayu Praditya</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default App
