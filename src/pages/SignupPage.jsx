import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/shared/Button';
import { Card } from '../components/shared/Card';
import { Input } from '../components/shared/Input';
import { Seo } from '../components/shared/Seo';
import { useAppStore } from '../store/useAppStore';

export function SignupPage() {
  const signup = useAppStore((state) => state.signup);
  const navigate = useNavigate();
  const [values, setValues] = useState({ name: 'Obaid', email: 'obaid@ledgerwood.app', password: 'password123' });
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    if (!values.name.trim() || !values.email.includes('@') || values.password.length < 8) {
      setError('Complete all fields with a strong password to continue.');
      return;
    }
    signup(values);
    navigate('/app/dashboard');
  }

  return (
    <Card strong>
      <Seo title="Sign Up" description="Create your Ledgerwood account and start tracking budgets, expenses, income, and savings with a premium finance dashboard." path="/signup" noindex />
      <p className="text-sm uppercase tracking-[0.32em] text-text-accent">Create account</p>
      <h1 className="mt-3 font-display text-4xl">Start with a premium budget stack</h1>
      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <Input label="Full name" value={values.name} onChange={(event) => setValues((current) => ({ ...current, name: event.target.value }))} />
        <Input label="Email" value={values.email} onChange={(event) => setValues((current) => ({ ...current, email: event.target.value }))} />
        <Input label="Password" type="password" value={values.password} onChange={(event) => setValues((current) => ({ ...current, password: event.target.value }))} />
        {error ? <p className="text-sm text-danger">{error}</p> : null}
        <Button type="submit" className="w-full justify-center py-3">
          Create account
        </Button>
      </form>
      <p className="mt-5 text-sm text-text-soft">
        Already have an account? <Link to="/login" className="text-text-accent">Log in</Link>
      </p>
    </Card>
  );
}
