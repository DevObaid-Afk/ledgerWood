import { Cell, Pie, PieChart, Tooltip, BarChart, Bar, XAxis, CartesianGrid, LineChart, Line } from 'recharts';
import { ChartCard } from '../components/charts/ChartCard';
import { Card } from '../components/shared/Card';
import { Seo } from '../components/shared/Seo';
import { categories, monthlyTrend, sampleUser, savingsGoals } from '../data/mockData';
import { useAppStore } from '../store/useAppStore';
import { formatCurrency, getPercent } from '../utils/format';

export function AnalyticsPage() {
  const auth = useAppStore((state) => state.auth);
  const currency = auth?.user?.currency || sampleUser.currency;

  return (
    <div className="space-y-6">
      <Seo title="Analytics" description="Private Ledgerwood analytics and savings insights." path="/app/analytics" noindex />
      <section className="grid gap-6 xl:grid-cols-2">
        <ChartCard title="Income vs expense comparison" subtitle="Spot profitability and spending pressure across months.">
          <BarChart data={monthlyTrend}>
            <CartesianGrid stroke="rgba(185,146,114,0.18)" vertical={false} />
            <XAxis dataKey="month" axisLine={false} tickLine={false} />
            <Tooltip />
            <Bar dataKey="income" fill="#8a5a3b" radius={[12, 12, 0, 0]} />
            <Bar dataKey="expense" fill="#a2674b" radius={[12, 12, 0, 0]} />
          </BarChart>
        </ChartCard>
        <ChartCard title="Category allocation" subtitle="Visualize your biggest expense clusters.">
          <PieChart>
            <Pie data={categories} dataKey="spent" nameKey="name" innerRadius={70} outerRadius={100}>
              {categories.map((entry) => (
                <Cell key={entry.id} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ChartCard>
      </section>
      <section className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <ChartCard title="Savings progress" subtitle="Track long-term cushion building across your operating cycle.">
          <LineChart data={monthlyTrend}>
            <CartesianGrid stroke="rgba(185,146,114,0.18)" vertical={false} />
            <XAxis dataKey="month" axisLine={false} tickLine={false} />
            <Tooltip />
            <Line dataKey="savings" stroke="#7b7a58" strokeWidth={3} dot={{ fill: '#7b7a58' }} />
          </LineChart>
        </ChartCard>
        <Card>
          <h3 className="font-semibold text-text-main">Savings goals</h3>
          <p className="text-sm text-text-soft">Measure progress toward personal milestones and buffer targets.</p>
          <div className="mt-6 space-y-5">
            {savingsGoals.map((goal) => {
              const percent = getPercent(goal.current, goal.target);
              return (
                <div key={goal.id}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-text-main">{goal.title}</span>
                    <span className="text-text-soft">{percent}%</span>
                  </div>
                  <div className="mt-3 h-3 rounded-full bg-bg-soft">
                    <div className="h-3 rounded-full bg-accent-olive" style={{ width: `${percent}%` }} />
                  </div>
                  <p className="mt-2 text-sm text-text-soft">
                    {formatCurrency(goal.current, currency)} of {formatCurrency(goal.target, currency)}
                  </p>
                </div>
              );
            })}
          </div>
        </Card>
      </section>
    </div>
  );
}
