import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Flame, X } from 'lucide-react';
import { NAV_ITEMS } from './navConfig';

function NavItem({ item, collapsed, onNavigate }) {
  const location = useLocation();
  const isChildActive = item.children?.some((c) => location.pathname === c.path.split('?')[0]);
  const [open, setOpen] = useState(isChildActive);
  const Icon = item.icon;

  if (!item.children) {
    return (
      <NavLink
        to={item.path}
        onClick={onNavigate}
        className={({ isActive }) =>
          `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
            isActive
              ? 'bg-brand-600 text-white shadow-sm'
              : 'text-slate-300 hover:bg-navy-700/70 hover:text-white'
          }`
        }
      >
        <Icon size={18} className="shrink-0" />
        {!collapsed && <span className="truncate">{item.label}</span>}
      </NavLink>
    );
  }

  return (
    <div>
      <button
        onClick={() => setOpen((o) => !o)}
        className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
          isChildActive ? 'text-white bg-navy-700/60' : 'text-slate-300 hover:bg-navy-700/70 hover:text-white'
        }`}
      >
        <Icon size={18} className="shrink-0" />
        {!collapsed && (
          <>
            <span className="flex-1 text-left truncate">{item.label}</span>
            <ChevronDown size={14} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
          </>
        )}
      </button>
      {!collapsed && open && (
        <div className="mt-1 ml-4 space-y-0.5 border-l border-navy-700 pl-3">
          {item.children.map((child) => (
            <NavLink
              key={child.label}
              to={child.path}
              onClick={onNavigate}
              className={({ isActive }) => {
                const active = location.pathname === child.path.split('?')[0] && isActive;
                return `block rounded-md px-3 py-2 text-[13px] transition-colors ${
                  active || location.pathname === child.path.split('?')[0]
                    ? 'text-brand-400 font-medium'
                    : 'text-slate-400 hover:text-white'
                }`;
              }}
            >
              {child.label}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Sidebar({ mobileOpen, onCloseMobile, collapsed }) {
  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-slate-900/60 lg:hidden" onClick={onCloseMobile} />
      )}

      <aside
        className={`fixed z-50 lg:z-30 top-0 left-0 h-full bg-navy-900 border-r border-navy-800 flex flex-col transition-all duration-200
          ${collapsed ? 'lg:w-[76px]' : 'lg:w-64'}
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 w-72`}
      >
        <div className="flex items-center justify-between px-4 h-16 border-b border-navy-800 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="grid place-items-center h-9 w-9 rounded-lg bg-brand-600 text-white shrink-0">
              <Flame size={18} />
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <p className="text-sm font-bold text-white truncate leading-tight">Sonar Bangla</p>
                <p className="text-[11px] text-slate-400 truncate leading-tight">Brick Industries ERP</p>
              </div>
            )}
          </div>
          <button className="lg:hidden text-slate-400 hover:text-white" onClick={onCloseMobile}>
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto scrollbar-thin px-3 py-4 space-y-1">
          {NAV_ITEMS.map((item) => (
            <NavItem key={item.label} item={item} collapsed={collapsed} onNavigate={onCloseMobile} />
          ))}
        </nav>

        {!collapsed && (
          <div className="p-3 border-t border-navy-800 shrink-0">
            <div className="rounded-lg bg-navy-800 p-3 text-xs text-slate-400">
              <p className="font-semibold text-slate-200 mb-0.5">Brick ERP v1.0</p>
              <p>Client Demo Build</p>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
