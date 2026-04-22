import { Bell, Download, Menu, Plus } from 'lucide-react';
import { Button } from '../shared/Button';
import { ThemeToggle } from '../shared/ThemeToggle';

export function AppHeader({ onMenu, onAdd, onExport, title, subtitle }) {
  return (
    <header className="sticky top-0 z-30 mb-6 flex items-center justify-between gap-4 border-b border-border-light bg-bg-main/90 px-4 py-4 backdrop-blur-sm md:px-6">
      <div className="flex items-center gap-3">
        <button className="grid h-11 w-11 place-items-center rounded-full border border-border-light lg:hidden" onClick={onMenu}>
          <Menu size={18} />
        </button>
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-text-muted">Premium budget suite</p>
          <h1 className="font-display text-2xl text-text-main">{title}</h1>
          <p className="text-sm text-text-soft">{subtitle}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <button className="grid h-11 w-11 place-items-center rounded-full border border-border-light bg-bg-card">
          <Bell size={18} />
        </button>
        <Button variant="secondary" onClick={onExport} className="hidden sm:inline-flex">
          <Download size={16} />
          Export
        </Button>
        <Button onClick={onAdd}>
          <Plus size={16} />
          Add
        </Button>
      </div>
    </header>
  );
}
