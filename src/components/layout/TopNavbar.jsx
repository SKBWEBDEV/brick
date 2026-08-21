import { useState, useRef, useEffect } from 'react';
import { Menu, Search, Bell, Sun, Moon, ChevronDown, LogOut, User, Settings as SettingsIcon, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { STOCK_ALERTS } from '../../data/mockData';

export default function TopNavbar({ onOpenMobileSidebar, onToggleCollapse, collapsed }) {
  const { theme, toggleTheme } = useTheme();
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      toast.success(`Searching for "${search}"...`);
    }
  };

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-slate-200 dark:border-navy-700 bg-white/90 dark:bg-navy-900/90 backdrop-blur px-4 sm:px-6">
      <button className="lg:hidden text-slate-500 dark:text-slate-300" onClick={onOpenMobileSidebar}>
        <Menu size={22} />
      </button>
      <button className="hidden lg:flex text-slate-400 hover:text-slate-600 dark:hover:text-slate-200" onClick={onToggleCollapse}>
        {collapsed ? <PanelLeftOpen size={20} /> : <PanelLeftClose size={20} />}
      </button>

      <form onSubmit={handleSearch} className="relative flex-1 max-w-md hidden sm:block">
        <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          type="text"
          placeholder="Search customers, invoices, batches..."
          className="w-full rounded-lg border border-slate-200 dark:border-navy-600 bg-slate-50 dark:bg-navy-800 py-2 pl-9 pr-3 text-sm text-slate-700 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:bg-white dark:focus:bg-navy-900 transition"
        />
      </form>

      <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
        <button
          onClick={toggleTheme}
          className="grid place-items-center h-9 w-9 rounded-lg text-slate-500 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-700 transition"
          title="Toggle theme"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotifOpen((o) => !o)}
            className="relative grid place-items-center h-9 w-9 rounded-lg text-slate-500 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-700 transition"
          >
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-navy-900" />
          </button>
          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 shadow-soft animate-fade-in overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 dark:border-navy-700 flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-800 dark:text-white">Notifications</p>
                <span className="text-xs text-brand-600 dark:text-brand-400 font-medium">{STOCK_ALERTS.length} new</span>
              </div>
              <div className="max-h-72 overflow-y-auto scrollbar-thin">
                {STOCK_ALERTS.map((a) => (
                  <div key={a.id} className="px-4 py-3 border-b border-slate-50 dark:border-navy-700/60 hover:bg-slate-50 dark:hover:bg-navy-700/40 transition">
                    <p className="text-sm text-slate-700 dark:text-slate-200">{a.text}</p>
                    <p className="text-xs text-slate-400 mt-0.5 capitalize">{a.level} priority</p>
                  </div>
                ))}
              </div>
              <button
                onClick={() => { setNotifOpen(false); navigate('/inventory'); }}
                className="w-full py-2.5 text-xs font-medium text-brand-600 dark:text-brand-400 hover:bg-slate-50 dark:hover:bg-navy-700/40 transition"
              >
                View all in Inventory
              </button>
            </div>
          )}
        </div>

        <div className="relative" ref={profileRef}>
          <button onClick={() => setProfileOpen((o) => !o)} className="flex items-center gap-2 rounded-lg pl-1.5 pr-2 py-1.5 hover:bg-slate-100 dark:hover:bg-navy-700 transition">
            <div className="grid place-items-center h-8 w-8 rounded-full bg-brand-600 text-white text-xs font-bold">MN</div>
            <div className="hidden md:block text-left">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-100 leading-tight">Md. Nazrul Islam</p>
              <p className="text-[11px] text-slate-400 leading-tight">Admin</p>
            </div>
            <ChevronDown size={14} className="hidden md:block text-slate-400" />
          </button>
          {profileOpen && (
            <div className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 shadow-soft animate-fade-in overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 dark:border-navy-700">
                <p className="text-sm font-semibold text-slate-800 dark:text-white">Md. Nazrul Islam</p>
                <p className="text-xs text-slate-400">nazrul@sonarbanglabrick.com</p>
              </div>
              <button onClick={() => { setProfileOpen(false); navigate('/settings'); }} className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-navy-700/40 transition">
                <User size={15} /> My Profile
              </button>
              <button onClick={() => { setProfileOpen(false); navigate('/settings'); }} className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-navy-700/40 transition">
                <SettingsIcon size={15} /> Settings
              </button>
              <button onClick={() => { setProfileOpen(false); toast.success('Signed out (demo only)'); }} className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition border-t border-slate-100 dark:border-navy-700">
                <LogOut size={15} /> Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
