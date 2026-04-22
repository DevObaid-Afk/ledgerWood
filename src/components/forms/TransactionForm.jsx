import { useEffect, useState } from 'react';
import { categories } from '../../data/mockData';
import { useAppStore } from '../../store/useAppStore';
import { Button } from '../shared/Button';
import { Card } from '../shared/Card';
import { Input } from '../shared/Input';
import { Select } from '../shared/Select';

const defaultValues = {
  title: '',
  type: 'expense',
  amount: '',
  category: 'Food & Dining',
  account: 'Main Bank',
  paymentMethod: 'Debit card',
  date: new Date().toISOString().slice(0, 10),
  notes: '',
};

export function TransactionForm({ editing, onComplete }) {
  const addTransaction = useAppStore((state) => state.addTransaction);
  const updateTransaction = useAppStore((state) => state.updateTransaction);
  const [values, setValues] = useState(defaultValues);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editing) {
      setValues({ ...editing, amount: String(editing.amount) });
    } else {
      setValues(defaultValues);
    }
  }, [editing]);

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};
    if (!values.title.trim()) nextErrors.title = 'A title is required.';
    if (!values.amount || Number(values.amount) <= 0) nextErrors.amount = 'Enter a valid amount.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    if (editing) {
      updateTransaction(editing.id, values);
    } else {
      addTransaction(values);
    }
    onComplete();
  }

  function updateField(key, value) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  return (
    <Card strong>
      <div className="mb-5">
        <h3 className="font-display text-2xl text-text-main">{editing ? 'Refine transaction' : 'Capture a transaction'}</h3>
        <p className="text-sm text-text-soft">Fast keyboard-friendly logging for income, expenses, notes, and payment details.</p>
      </div>
      <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
        <Input label="Title" value={values.title} error={errors.title} onChange={(event) => updateField('title', event.target.value)} />
        <Select
          label="Type"
          value={values.type}
          onChange={(event) => updateField('type', event.target.value)}
          options={[
            { label: 'Expense', value: 'expense' },
            { label: 'Income', value: 'income' },
          ]}
        />
        <Input label="Amount" type="number" value={values.amount} error={errors.amount} onChange={(event) => updateField('amount', event.target.value)} />
        <Select
          label="Category"
          value={values.category}
          onChange={(event) => updateField('category', event.target.value)}
          options={categories.map((item) => ({ label: item.name, value: item.name }))}
        />
        <Input label="Account" value={values.account} onChange={(event) => updateField('account', event.target.value)} />
        <Input label="Payment Method" value={values.paymentMethod} onChange={(event) => updateField('paymentMethod', event.target.value)} />
        <Input label="Date" type="date" value={values.date} onChange={(event) => updateField('date', event.target.value)} />
        <Input label="Notes" value={values.notes} onChange={(event) => updateField('notes', event.target.value)} />
        <div className="md:col-span-2 flex justify-end gap-3">
          <Button type="button" variant="ghost" onClick={onComplete}>
            Cancel
          </Button>
          <Button type="submit">{editing ? 'Save changes' : 'Add transaction'}</Button>
        </div>
      </form>
    </Card>
  );
}
