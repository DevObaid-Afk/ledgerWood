import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AppHeader } from '../components/layout/AppHeader';
import { AppSidebar } from '../components/layout/AppSidebar';
import { MobileNav } from '../components/layout/MobileNav';
import { useAppStore } from '../store/useAppStore';

const labels = {
  '/app/dashboard': ['Dashboard', 'A clear, high-confidence view of your finances.'],
  '/app/transactions': ['Transactions', 'Track every inflow and outflow with precision.'],
  '/app/budgets': ['Budgets', 'Guide category spending before it drifts.'],
  '/app/analytics': ['Analytics', 'Understand trends, momentum, and savings strength.'],
  '/app/profile': ['Profile & Settings', 'Control preferences, security, and identity.'],
};

export function AppLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [title, subtitle] = labels[useLocation().pathname] || labels['/app/dashboard'];
  const exportCsv = useAppStore((state) => state.exportCsv);
  const pushToast = useAppStore((state) => state.pushToast);

  return (
    <div className="flex min-h-screen bg-bg-main">
      <AppSidebar />
      <MobileNav open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="flex-1">
        <AppHeader
          title={title}
          subtitle={subtitle}
          onMenu={() => setMenuOpen(true)}
          onAdd={() => pushToast({ title: 'Quick action ready', description: 'Use the forms on each page to create records.' })}
          onExport={exportCsv}
        />
        <main className="px-4 pb-8 md:px-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
