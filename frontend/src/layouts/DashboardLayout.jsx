import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BarChart, 
  Table as TableIcon, 
  Lightbulb, 
  Menu, 
  X, 
  UtensilsCrossed,
  Globe
} from 'lucide-react';

const SidebarLink = ({ to, icon: Icon, label, onClick }) => (
  <NavLink
    to={to}
    onClick={onClick}
    className={({ isActive }) => `
      flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
      ${isActive 
        ? 'bg-brand-orange text-white shadow-lg shadow-brand-orange/20' 
        : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}
    `}
  >
    <Icon size={20} />
    <span className="font-medium">{label}</span>
  </NavLink>
);

const DashboardLayout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navigation = [
    { to: '/', icon: LayoutDashboard, label: 'Overview' },
    { to: '/charts', icon: BarChart, label: 'Analytics' },
    { to: '/table', icon: TableIcon, label: 'Dataset' },
    { to: '/insights', icon: Lightbulb, label: 'Insights' },
  ];

  return (
    <div className="min-h-screen bg-bg-deep flex">
      {/* Mobile Backdrop */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 w-64 glass-card border-r-0 z-50 transition-transform duration-300 lg:translate-x-0 lg:static
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6">
          <Link to="/" className="flex items-center gap-3 mb-10 px-2">
            <div className="w-10 h-10 rounded-xl bg-brand-orange flex items-center justify-center text-white shadow-lg shadow-brand-orange/30">
              <UtensilsCrossed size={24} />
            </div>
            <span className="text-xl font-black text-white tracking-tight">Zomato<span className="text-brand-orange">AI</span></span>
          </Link>

          <nav className="space-y-2">
            {navigation.map((item) => (
              <SidebarLink 
                key={item.to} 
                {...item} 
                onClick={() => setIsSidebarOpen(false)}
              />
            ))}
          </nav>
        </div>

        <div className="absolute bottom-0 left-0 w-full p-6">
          <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-700/50">
            <p className="text-xs text-slate-500 font-bold uppercase mb-2">Developed By</p>
            <p className="text-sm text-slate-200 font-medium">Amit Singh</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 flex items-center justify-between px-6 glass-card border-t-0 border-x-0 sticky top-0 z-30">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 -ml-2 text-slate-400 hover:text-white lg:hidden"
          >
            <Menu size={24} />
          </button>

          <div className="hidden lg:block">
            <h2 className="text-slate-400 text-sm font-medium">Dashboard / <span className="text-white">Analytics</span></h2>
          </div>

          <div className="flex items-center gap-4">
            {/* User profile or status removed as requested */}
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar">
          {children}
          
          <footer className="mt-12 py-8 border-t border-slate-800/50 flex flex-col md:flex-row justify-between items-center gap-4">
             <p className="text-slate-500 text-sm">© 2025 Zomato Analytics Dashboard</p>
             <div className="flex gap-6 text-sm text-slate-400 font-medium">
                <a href="#" className="hover:text-brand-orange transition-colors">Privacy</a>
                <a href="#" className="hover:text-brand-orange transition-colors">Terms</a>
                <a href="#" className="hover:text-brand-orange transition-colors">API Docs</a>
             </div>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
