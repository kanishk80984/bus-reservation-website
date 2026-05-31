import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Bus, LayoutDashboard, LogOut, Moon, Sun, Ticket, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export default function Layout() {
  const { user, logout, toast } = useAuth();
  const { dark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const navClass = ({ isActive }) => `text-sm font-semibold ${isActive ? 'text-coral' : 'text-slate-600 dark:text-slate-300'}`;

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2 text-lg font-extrabold text-slate-950 dark:text-white">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-coral text-white"><Bus size={22} /></span>
            RoadWise
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            <NavLink className={navClass} to="/search">Search</NavLink>
            {user && <NavLink className={navClass} to="/dashboard">Trips</NavLink>}
            {user?.role === 'ADMIN' && <NavLink className={navClass} to="/admin">Admin</NavLink>}
          </nav>
          <div className="flex items-center gap-2">
            <button className="btn-secondary !px-3" onClick={toggleTheme} title="Toggle dark mode">{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
            {user ? (
              <>
                <button className="btn-secondary hidden sm:inline-flex" onClick={() => navigate(user.role === 'ADMIN' ? '/admin' : '/dashboard')}><LayoutDashboard size={17} />Dashboard</button>
                <button className="btn-secondary !px-3" onClick={logout} title="Logout"><LogOut size={18} /></button>
              </>
            ) : (
              <button className="btn-primary" onClick={() => navigate('/login')}><UserRound size={17} />Login</button>
            )}
          </div>
        </div>
      </header>
      {toast && <div className="fixed right-4 top-20 z-50 rounded-lg bg-ink px-4 py-3 text-sm font-semibold text-white shadow-soft">{toast}</div>}
      <main><Outlet /></main>
      <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 md:grid-cols-3 lg:px-8">
          <div><div className="flex items-center gap-2 font-extrabold"><Ticket className="text-coral" /> RoadWise</div><p className="mt-3 text-sm text-slate-500">Premium bus booking with verified operators, live tracking, and instant e-tickets.</p></div>
          <div><p className="font-bold">Support</p><p className="mt-3 text-sm text-slate-500">help@roadwise.local<br />24x7 traveller desk</p></div>
          <div><p className="font-bold">Demo Accounts</p><p className="mt-3 text-sm text-slate-500">admin@roadwise.com / Admin@123<br />user@roadwise.com / User@123</p></div>
        </div>
      </footer>
    </div>
  );
}
