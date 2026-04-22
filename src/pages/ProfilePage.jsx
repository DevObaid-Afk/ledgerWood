import { Trash2 } from 'lucide-react';
import { Button } from '../components/shared/Button';
import { Card } from '../components/shared/Card';
import { Input } from '../components/shared/Input';
import { Select } from '../components/shared/Select';
import { Seo } from '../components/shared/Seo';
import { securityOptions } from '../constants/navigation';
import { sampleUser } from '../data/mockData';
import { useAppStore } from '../store/useAppStore';

export function ProfilePage() {
  const auth = useAppStore((state) => state.auth);
  const updateProfile = useAppStore((state) => state.updateProfile);
  const logout = useAppStore((state) => state.logout);
  const user = auth?.user || sampleUser;

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
      <Seo title="Profile Settings" description="Private Ledgerwood profile and account settings." path="/app/profile" noindex />
      <Card>
        <h3 className="font-display text-3xl">Profile settings</h3>
        <p className="mt-2 text-sm text-text-soft">Update identity, currency, appearance, and notification preferences.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <Input label="Full name" defaultValue={user.name} onBlur={(event) => updateProfile({ name: event.target.value })} />
          <Input label="Email" defaultValue={user.email} onBlur={(event) => updateProfile({ email: event.target.value })} />
          <Input label="Avatar URL" placeholder="Add later" onBlur={(event) => updateProfile({ avatar: event.target.value })} />
          <Select
            label="Currency"
            defaultValue={user.currency}
            onChange={(event) => updateProfile({ currency: event.target.value })}
            options={[
              { value: 'USD', label: 'USD' },
              { value: 'EUR', label: 'EUR' },
              { value: 'INR', label: 'INR' },
              { value: 'GBP', label: 'GBP' },
            ]}
          />
          <Select
            label="Theme"
            defaultValue={user.theme || 'light'}
            onChange={(event) => updateProfile({ theme: event.target.value })}
            options={[
              { value: 'light', label: 'Light' },
              { value: 'dark', label: 'Dark' },
            ]}
          />
          <Select
            label="Notifications"
            defaultValue={user.notifications ? 'enabled' : 'disabled'}
            onChange={(event) => updateProfile({ notifications: event.target.value === 'enabled' })}
            options={[
              { value: 'enabled', label: 'Enabled' },
              { value: 'disabled', label: 'Disabled' },
            ]}
          />
        </div>
        <div className="mt-6 flex gap-3">
          <Button onClick={logout}>Log out</Button>
          <Button variant="outline" className="text-danger">
            <Trash2 size={16} />
            Delete account
          </Button>
        </div>
      </Card>
      <Card strong>
        <h3 className="font-display text-3xl">Security</h3>
        <div className="mt-6 space-y-4">
          {securityOptions.map((item) => (
            <div key={item.label} className="rounded-2xl border border-border-light bg-bg-card/70 p-4">
              <p className="font-medium text-text-main">{item.label}</p>
              <p className="mt-1 text-sm text-text-soft">{item.description}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
