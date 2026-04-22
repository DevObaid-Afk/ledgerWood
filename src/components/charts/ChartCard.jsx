import { ResponsiveContainer } from 'recharts';
import { Card } from '../shared/Card';

export function ChartCard({ title, subtitle, children }) {
  return (
    <Card className="h-full">
      <div className="mb-5">
        <h3 className="font-semibold text-text-main">{title}</h3>
        <p className="text-sm text-text-soft">{subtitle}</p>
      </div>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          {children}
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
