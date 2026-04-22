import { categories } from '../../data/mockData';
import { getPercent } from '../../utils/format';
import { Card } from '../shared/Card';

export function BudgetProgressCard() {
  return (
    <Card className="space-y-4">
      <div>
        <h3 className="font-semibold text-text-main">Budget watchlist</h3>
        <p className="text-sm text-text-soft">Keep categories healthy before they drift into overspend.</p>
      </div>
      {categories.map((category) => {
        const percent = getPercent(category.spent, category.budget);
        return (
          <div key={category.id} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>{category.name}</span>
              <span className={percent > 90 ? 'text-danger' : 'text-text-soft'}>{percent}%</span>
            </div>
            <div className="h-2 rounded-full bg-bg-soft">
              <div className="h-2 rounded-full" style={{ width: `${Math.min(percent, 100)}%`, backgroundColor: category.color }} />
            </div>
          </div>
        );
      })}
    </Card>
  );
}
