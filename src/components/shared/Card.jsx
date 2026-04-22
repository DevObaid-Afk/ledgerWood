import { cn } from '../../utils/cn';

export function Card({ className, strong = false, children }) {
  return <div className={cn(strong ? 'panel-strong' : 'panel', 'p-5', className)}>{children}</div>;
}
