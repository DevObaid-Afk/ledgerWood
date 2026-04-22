import { Link } from 'react-router-dom';
import { marketingNavigation } from '../../constants/navigation';
import { LogoMark } from '../shared/LogoMark';
import { Button } from '../shared/Button';
import { ThemeToggle } from '../shared/ThemeToggle';

export function MarketingHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border-light bg-bg-main/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
        <LogoMark />
        <nav className="hidden gap-8 text-sm text-text-soft md:flex">
          {marketingNavigation.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-text-main">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link to="/login">
            <Button variant="ghost">Log in</Button>
          </Link>
          <Link to="/signup" className="hidden sm:block">
            <Button>Start free</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
