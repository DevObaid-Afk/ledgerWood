import { useState } from 'react';
import { TransactionForm } from '../components/forms/TransactionForm';
import { Seo } from '../components/shared/Seo';
import { TransactionTable } from '../components/transactions/TransactionTable';

export function TransactionsPage() {
  const [editing, setEditing] = useState(null);

  return (
    <div className="space-y-6">
      <Seo title="Transactions" description="Private Ledgerwood transactions workspace." path="/app/transactions" noindex />
      <TransactionForm editing={editing} onComplete={() => setEditing(null)} />
      <TransactionTable onEdit={setEditing} />
    </div>
  );
}
