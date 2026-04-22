import { cn } from '../../utils/cn';

const variants = {
  primary: 'bg-bg-dark-wood text-text-light hover:bg-wood-dark',
  secondary: 'bg-bg-soft text-text-main hover:bg-wood-light/45',
  ghost: 'bg-transparent text-text-main hover:bg-bg-soft',
  outline: 'border border-border-main bg-bg-card text-text-main hover:bg-bg-soft',
};

export function Button({ className, variant = 'primary', children, ...props }) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent-gold-soft/60 disabled:opacity-60',
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
