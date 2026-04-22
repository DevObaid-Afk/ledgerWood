import { NavLink } from 'react-router-dom';
import { appNavigation } from '../../constants/navigation';
import { sampleUser } from '../../data/mockData';
import { useAppStore } from '../../store/useAppStore';
import { cn } from '../../utils/cn';
import { LogoMark } from '../shared/LogoMark';

export function AppSidebar() {
  const auth = useAppStore((state) => state.auth);
  const user = auth?.user || sampleUser;

  return (
    <aside className="hidden w-76 shrink-0 flex-col border-r border-border-light bg-bg-card/70 px-5 py-6 lg:flex">
      <LogoMark />
      <nav className="mt-10 flex flex-1 flex-col gap-2">
        {appNavigation.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-text-soft transition hover:bg-bg-soft hover:text-text-main',
                isActive && 'bg-bg-dark-wood text-text-light shadow-[var(--shadow-soft)]',
              )
            }
          >
            <item.icon size={18} />
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="rounded-3xl bg-bg-soft p-4">
        <p className="text-xs uppercase tracking-[0.3em] text-text-muted">Workspace</p>
        <p className="mt-2 font-semibold text-text-main">{user.name}</p>
        <p className="text-sm text-text-soft">{user.role}</p>
      </div>
    </aside>
  );
}
