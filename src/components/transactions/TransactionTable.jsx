import { Pencil, Search, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { sampleUser } from '../../data/mockData';
import { useAppStore } from '../../store/useAppStore';
import { formatCurrency, formatDate } from '../../utils/format';
import { Button } from '../shared/Button';
import { Card } from '../shared/Card';
import { EmptyState } from '../shared/EmptyState';
import { Input } from '../shared/Input';

export function TransactionTable({ onEdit }) {
  const transactions = useAppStore((state) => state.transactions);
  const openModal = useAppStore((state) => state.openModal);
  const deleteTransaction = useAppStore((state) => state.deleteTransaction);
  const auth = useAppStore((state) => state.auth);
  const [query, setQuery] = useState('');
  const safeTransactions = Array.isArray(transactions) ? transactions : [];
  const currency = auth?.user?.currency || sampleUser.currency;

  const filtered = useMemo(
    () =>
      safeTransactions.filter((item) =>
        [item.title, item.category, item.account].join(' ').toLowerCase().includes(query.toLowerCase()),
      ),
    [query, safeTransactions],
  );

  if (!filtered.length) {
    return (
      <EmptyState
        title="No transactions match yet"
        description="As you log income and expenses, your premium ledger will populate here with search, edit, and export support."
      />
    );
  }

  return (
    <Card className="overflow-hidden p-0">
      <div className="border-b border-border-light p-5">
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search transactions, categories, accounts"
          className="pl-11"
        />
        <Search size={18} className="pointer-events-none relative -top-11 left-4 text-text-muted" />
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-bg-soft text-text-soft">
            <tr>
              <th className="px-5 py-3">Transaction</th>
              <th className="px-5 py-3">Category</th>
              <th className="px-5 py-3">Account</th>
              <th className="px-5 py-3">Date</th>
              <th className="px-5 py-3">Amount</th>
              <th className="px-5 py-3" />
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id} className="border-t border-border-light">
                <td className="px-5 py-4">
                  <p className="font-medium text-text-main">{item.title}</p>
                  <p className="text-xs text-text-muted">{item.paymentMethod}</p>
                </td>
                <td className="px-5 py-4">{item.category}</td>
                <td className="px-5 py-4">{item.account}</td>
                <td className="px-5 py-4">{formatDate(item.date)}</td>
                <td className={`px-5 py-4 font-semibold ${item.type === 'income' ? 'text-success' : 'text-text-main'}`}>
                  {item.type === 'income' ? '+' : '-'}
                  {formatCurrency(item.amount, currency)}
                </td>
                <td className="px-5 py-4">
                  <div className="flex gap-2">
                    <Button variant="ghost" onClick={() => onEdit(item)} className="h-9 w-9 rounded-full px-0">
                      <Pencil size={16} />
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={() =>
                        openModal({
                          title: 'Delete transaction?',
                          description: `This will permanently remove ${item.title} from your ledger.`,
                          onConfirm: () => deleteTransaction(item.id),
                        })
                      }
                      className="h-9 w-9 rounded-full px-0 text-danger hover:bg-danger/10"
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div> 
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
