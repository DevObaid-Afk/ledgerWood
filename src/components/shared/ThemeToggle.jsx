import { MoonStar, SunMedium } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export function ThemeToggle() {
  const theme = useAppStore((state) => state.theme);
  const toggleTheme = useAppStore((state) => state.toggleTheme);

  return (
    <button
      onClick={toggleTheme}
      className="grid h-11 w-11 place-items-center rounded-full border border-border-light bg-bg-card text-text-main transition hover:border-border-main hover:text-text-accent"
      aria-label="Toggle theme"
    >
      {theme === 'light' ? <MoonStar size={18} /> : <SunMedium size={18} />}
    </button>
  );
}
