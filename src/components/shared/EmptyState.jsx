import { Sparkles } from 'lucide-react';
import { Button } from './Button';
import { Card } from './Card';

export function EmptyState({ title, description, actionLabel, onAction }) {
  return (
    <Card className="flex flex-col items-center gap-4 py-10 text-center">
      <div className="grid h-16 w-16 place-items-center rounded-full bg-bg-soft text-text-accent">
        <Sparkles />
      </div>
      <div>
        <h3 className="font-display text-2xl">{title}</h3>
        <p className="mt-2 max-w-md text-sm text-text-soft">{description}</p>
      </div>
      {actionLabel ? <Button onClick={onAction}>{actionLabel}</Button> : null}
    </Card>
  );
}
