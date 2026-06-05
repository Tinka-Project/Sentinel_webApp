import { useState } from 'react';
import { Home, Bell, FileText, Package } from 'lucide-react';
import Dashboard from './components/Dashboard';
import Alerts from './components/Alerts';
import Feed from './components/Feed';
import Supplies from './components/Supplies';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'alerts' | 'reports' | 'supplies'>('home');

  const views = {
    home: <Dashboard />,
    alerts: <Alerts />,
    reports: <Feed />,
    supplies: <Supplies />,
  };

  return (
    <div className="dark min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.12),_transparent_36%),linear-gradient(180deg,_#111114_0%,_#0b0b0e_100%)] text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-[1400px] flex-col p-3 sm:p-4 md:p-6">
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-[24px] border border-white/8 bg-[#252529]/95 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl">
          <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
            {views[activeTab]}
          </div>
          <BottomNav active={activeTab} onNavigate={setActiveTab} />
        </div>
      </div>
    </div>
  );
}

function BottomNav({
  active,
  onNavigate
}: {
  active: 'home' | 'alerts' | 'reports' | 'supplies';
  onNavigate: (tab: 'home' | 'alerts' | 'reports' | 'supplies') => void;
}) {
  const navItems = [
    { id: 'home', label: 'Inicio', icon: Home },
    { id: 'alerts', label: 'Alertas', icon: Bell },
    { id: 'reports', label: 'Reportes', icon: FileText },
    { id: 'supplies', label: 'Suministros', icon: Package },
  ];

  return (
    <div className="border-t border-white/8 bg-[#1a1a1f]/95 px-3 py-3 sm:px-5">
      <div className="grid grid-cols-4 gap-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id as 'home' | 'alerts' | 'reports' | 'supplies')}
              className={`flex flex-col items-center gap-1 rounded-[16px] px-3 py-2 text-xs transition-all duration-200 ${
                isActive
                  ? 'bg-[#10b981]/12 text-[#10b981] shadow-[0_0_0_1px_rgba(16,185,129,0.25)]'
                  : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'
              }`}
            >
              <Icon size={22} strokeWidth={2} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
