import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/shared/Button';
import { Card } from '../components/shared/Card';
import { Input } from '../components/shared/Input';
import { Seo } from '../components/shared/Seo';
import { useAppStore } from '../store/useAppStore';

export function LoginPage() {
  const login = useAppStore((state) => state.login);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [email, setEmail] = useState('obaid@ledgerwood.app');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    if (!email.includes('@') || password.length < 8) {
      setError('Use a valid email and a password with at least 8 characters.');
      return;
    }
    login({ email, rememberMe });
    navigate('/app/dashboard');
  }

  return (
    <Card strong>
      <Seo title="Login" description="Log in to Ledgerwood to manage budgets, expenses, and premium personal finance analytics." path="/login" noindex />
      <p className="text-sm uppercase tracking-[0.32em] text-text-accent">Welcome back</p>
      <h1 className="mt-3 font-display text-4xl">Sign in to your workspace</h1>
      <p className="mt-2 text-sm text-text-soft">Access budgets, transactions, analytics, and your premium account settings.</p>
      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <Input label="Email" value={email} onChange={(event) => setEmail(event.target.value)} />
        <label className="flex flex-col gap-2 text-sm">
          <span className="font-medium text-text-main">Password</span>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded-2xl border border-border-light bg-bg-card px-4 py-3 pr-12 outline-none"
            />
            <button type="button" className="absolute right-3 top-3 text-text-muted" onClick={() => setShowPassword((current) => !current)}>
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </label>
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-text-soft">
            <input type="checkbox" checked={rememberMe} onChange={(event) => setRememberMe(event.target.checked)} />
            Remember me
          </label>
          <Link to="/forgot-password" className="text-text-accent">
            Forgot password?
          </Link>
        </div>
        {error ? <p className="text-sm text-danger">{error}</p> : null}
        <Button type="submit" className="w-full justify-center py-3">
          Log in
        </Button>
      </form>
      <p className="mt-5 text-sm text-text-soft">
        No account yet? <Link to="/signup" className="text-text-accent">Create one</Link>
      </p>
    </Card>
  );
}
