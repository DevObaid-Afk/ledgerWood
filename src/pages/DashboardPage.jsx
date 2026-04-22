import { BarChart, Bar, CartesianGrid, Tooltip, XAxis, YAxis, LineChart, Line } from 'recharts';
import { BudgetProgressCard } from '../components/dashboard/BudgetProgressCard';
import { MetricCard } from '../components/dashboard/MetricCard';
import { ChartCard } from '../components/charts/ChartCard';
import { Card } from '../components/shared/Card';
import { Seo } from '../components/shared/Seo';
import { recurringBills, insightCards, monthlyTrend } from '../data/mockData';
import { useMetrics } from '../hooks/useMetrics';
import { formatCurrency } from '../utils/format';
import { useAppStore } from '../store/useAppStore';

export function DashboardPage() {
  const { income, expenses, savings, balance } = useMetrics();
  const auth = useAppStore((state) => state.auth);
  const allTransactions = useAppStore((state) => state.transactions);
  const userCurrency = auth?.user?.currency || 'USD';
  const transactions = Array.isArray(allTransactions) ? allTransactions.slice(0, 5) : [];

  return (
    <div className="space-y-6">
      <Seo title="Dashboard" description="Private Ledgerwood dashboard." path="/app/dashboard" noindex />
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Current balance" value={formatCurrency(balance, userCurrency)} delta="12% this month" positive />
        <MetricCard label="Total income" value={formatCurrency(income, userCurrency)} delta="Steady inflows" positive />
        <MetricCard label="Total expenses" value={formatCurrency(expenses, userCurrency)} delta="4% below target" positive />
        <MetricCard label="Savings" value={formatCurrency(savings, userCurrency)} delta="Healthy reserve" positive />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <ChartCard title="Income vs expenses" subtitle="Monthly movement across your latest operating cycle.">
          <BarChart data={monthlyTrend}>
            <CartesianGrid stroke="rgba(185,146,114,0.18)" vertical={false} />
            <XAxis dataKey="month" axisLine={false} tickLine={false} />
            <YAxis axisLine={false} tickLine={false} />
            <Tooltip />
            <Bar dataKey="income" fill="#8a5a3b" radius={[12, 12, 0, 0]} />
            <Bar dataKey="expense" fill="#c9a66b" radius={[12, 12, 0, 0]} />
          </BarChart>
        </ChartCard>
        <BudgetProgressCard />
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <ChartCard title="Savings momentum" subtitle="Track how strongly savings improve month over month.">
          <LineChart data={monthlyTrend}>
            <CartesianGrid stroke="rgba(185,146,114,0.18)" vertical={false} />
            <XAxis dataKey="month" axisLine={false} tickLine={false} />
            <Tooltip />
            <Line dataKey="savings" stroke="#7b7a58" strokeWidth={3} dot={{ fill: '#7b7a58' }} />
          </LineChart>
        </ChartCard>
        <Card className="space-y-4">
          <div>
            <h3 className="font-semibold text-text-main">Smart insights</h3>
            <p className="text-sm text-text-soft">A compact feed of behavior changes and category signals.</p>
          </div>
          {insightCards.map((item) => (
            <div key={item} className="rounded-2xl border border-border-light bg-bg-soft/60 p-4 text-sm text-text-soft">
              {item}
            </div>
          ))}
        </Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <Card>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-text-main">Recent transactions</h3>
              <p className="text-sm text-text-soft">Your latest activity at a glance.</p>
            </div>
          </div>
          <div className="space-y-4">
            {transactions.map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-2xl bg-bg-soft/60 px-4 py-3">
                <div>
                  <p className="font-medium text-text-main">{item.title}</p>
                  <p className="text-sm text-text-soft">{item.category}</p>
                </div>
                <p className={item.type === 'income' ? 'text-success' : 'text-text-main'}>
                  {item.type === 'income' ? '+' : '-'}
                  {formatCurrency(item.amount, userCurrency)}
                </p>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <div>
            <h3 className="font-semibold text-text-main">Bill reminders</h3>
            <p className="text-sm text-text-soft">Upcoming commitments and recurring charges.</p>
          </div>
          <div className="mt-5 space-y-3">
            {recurringBills.map((bill) => (
              <div key={bill.id} className="rounded-2xl border border-border-light p-4">
                <div className="flex items-center justify-between">
                  <p className="font-medium">{bill.title}</p>
                  <span className="rounded-full bg-bg-soft px-3 py-1 text-xs text-text-soft">{bill.status}</span>
                </div>
                <p className="mt-2 text-sm text-text-soft">{bill.dueDate}</p>
                <p className="mt-1 font-semibold">{formatCurrency(bill.amount, userCurrency)}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </div>
  );
}
