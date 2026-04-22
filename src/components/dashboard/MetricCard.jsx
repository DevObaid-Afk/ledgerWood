import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { Card } from '../shared/Card';

export function MetricCard({ label, value, delta, positive }) {
  return (
    <Card className="relative overflow-hidden">
      <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-accent-gold-soft/10 blur-2xl" />
      <p className="text-sm text-text-soft">{label}</p>
      <h3 className="mt-3 font-display text-3xl text-text-main">{value}</h3>
      <div className={`mt-3 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs ${positive ? 'bg-success/12 text-success' : 'bg-danger/12 text-danger'}`}>
        {positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
        {delta}
      </div>
    </Card>
  );
}
