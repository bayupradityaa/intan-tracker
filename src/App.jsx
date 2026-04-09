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

        <footer className="mt-8 border-t border-pink-100/80 pt-4">
          <div className="flex flex-col gap-2.5 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-base font-bold leading-tight text-slate-900 sm:text-md">
                © 2026 <span className="font-bold">Intan Show Tracker</span>
              </p>
            </div>

            <div className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[11px] text-slate-600 shadow-sm shadow-slate-100 sm:text-xs">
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
