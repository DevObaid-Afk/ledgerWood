import { AlertTriangle, Plus } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../components/shared/Button';
import { Card } from '../components/shared/Card';
import { Input } from '../components/shared/Input';
import { Seo } from '../components/shared/Seo';
import { sampleUser } from '../data/mockData';
import { useAppStore } from '../store/useAppStore';
import { formatCurrency, getPercent } from '../utils/format';

export function BudgetsPage() {
  const categories = useAppStore((state) => state.categories);
  const addCategory = useAppStore((state) => state.addCategory);
  const auth = useAppStore((state) => state.auth);
  const [name, setName] = useState('');
  const [budget, setBudget] = useState('');
  const safeCategories = Array.isArray(categories) ? categories : [];
  const currency = auth?.user?.currency || sampleUser.currency;

  function handleAddCategory(event) {
    event.preventDefault();
    if (!name.trim() || Number(budget) <= 0) return;
    addCategory({ name, budget: Number(budget) });
    setName('');
    setBudget('');
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
      <Seo title="Budgets" description="Private Ledgerwood budget categories and spending limits." path="/app/budgets" noindex />
      <Card>
        <div>
          <h3 className="font-semibold text-text-main">Category budgets</h3>
          <p className="text-sm text-text-soft">Set intentional caps and watch pacing in real time.</p>
        </div>
        <div className="mt-6 space-y-4">
          {safeCategories.map((category) => {
            const percent = getPercent(category.spent, category.budget);
            return (
              <div key={category.id} className="rounded-3xl border border-border-light p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-medium text-text-main">{category.name}</p>
                    <p className="text-sm text-text-soft">
                      {formatCurrency(category.spent, currency)} of {formatCurrency(category.budget, currency)}
                    </p>
                  </div>
                  {percent >= 85 ? (
                    <div className="inline-flex items-center gap-2 rounded-full bg-warning/12 px-3 py-1 text-xs text-warning">
                      <AlertTriangle size={14} />
                      Near limit
                    </div>
                  ) : null}
                </div>
                <div className="mt-4 h-3 rounded-full bg-bg-soft">
                  <div className="h-3 rounded-full" style={{ width: `${Math.min(percent, 100)}%`, backgroundColor: category.color }} />
                </div>
              </div>
            );
          })}
        </div>
      </Card>
      <Card strong>
        <h3 className="font-display text-3xl">Create custom category</h3>
        <p className="mt-2 text-sm text-text-soft">Extend the budget system with categories tailored to your life or business.</p>
        <form className="mt-6 space-y-4" onSubmit={handleAddCategory}>
          <Input label="Category name" value={name} onChange={(event) => setName(event.target.value)} />
          <Input label="Budget limit" type="number" value={budget} onChange={(event) => setBudget(event.target.value)} />
          <Button type="submit">
            <Plus size={16} />
            Add category
          </Button>
        </form>
        <div className="mt-8 rounded-3xl bg-bg-card/75 p-5">
          <p className="text-sm uppercase tracking-[0.28em] text-text-muted">Overspending radar</p>
          <p className="mt-3 text-sm leading-7 text-text-soft">
            Housing is fully allocated this month. Food & Dining is approaching the threshold and should be monitored this week.
          </p>
        </div>
      </Card>
    </div>
  );
}
