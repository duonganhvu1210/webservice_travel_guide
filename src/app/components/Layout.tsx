import { Outlet, Link, useLocation } from "react-router";
import { Compass, UserCircle, Menu } from "lucide-react";
import { useState } from "react";

export function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-slate-800">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-teal-600 hover:text-teal-700 transition-colors">
            <Compass className="w-8 h-8" />
            <span className="text-xl font-bold tracking-tight">TravelSuite</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className={`text-sm font-medium ${location.pathname === '/' ? 'text-teal-600' : 'text-slate-600 hover:text-teal-600'}`}>Explore</Link>
            <Link to="/dashboard" className={`text-sm font-medium ${location.pathname === '/dashboard' ? 'text-teal-600' : 'text-slate-600 hover:text-teal-600'}`}>Dashboard</Link>
            <div className="flex items-center gap-3 border-l border-gray-200 pl-6">
              <Link to="/login" className="text-sm font-medium text-slate-600 hover:text-teal-600">Login</Link>
              <Link to="/register" className="text-sm font-medium bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors">Register</Link>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-slate-600 hover:text-teal-600"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Nav */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white absolute w-full pb-4 shadow-lg">
            <div className="flex flex-col px-4 pt-2 pb-4 space-y-3">
              <Link onClick={() => setMenuOpen(false)} to="/" className="block py-2 text-base font-medium text-slate-800 hover:text-teal-600">Explore</Link>
              <Link onClick={() => setMenuOpen(false)} to="/dashboard" className="block py-2 text-base font-medium text-slate-800 hover:text-teal-600">Dashboard</Link>
              <div className="border-t border-gray-100 pt-3 flex flex-col gap-2">
                <Link onClick={() => setMenuOpen(false)} to="/login" className="block py-2 text-base font-medium text-slate-600">Login</Link>
                <Link onClick={() => setMenuOpen(false)} to="/register" className="block py-2 text-center text-base font-medium bg-teal-600 text-white rounded-lg">Register</Link>
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>
    </div>
  );
}
