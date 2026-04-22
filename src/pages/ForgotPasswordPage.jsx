import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/shared/Button';
import { Card } from '../components/shared/Card';
import { Input } from '../components/shared/Input';
import { Seo } from '../components/shared/Seo';

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('obaid@ledgerwood.app');
  const [submitted, setSubmitted] = useState(false);

  return (
    <Card strong>
      <Seo title="Forgot Password" description="Recover access to your Ledgerwood account." path="/forgot-password" noindex />
      <p className="text-sm uppercase tracking-[0.32em] text-text-accent">Recovery</p>
      <h1 className="mt-3 font-display text-4xl">Reset your password</h1>
      <p className="mt-2 text-sm text-text-soft">Enter the email tied to your account and we’ll send the reset flow.</p>
      <form
        className="mt-8 space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
        }}
      >
        <Input label="Email" value={email} onChange={(event) => setEmail(event.target.value)} />
        {submitted ? <p className="text-sm text-success">Reset instructions have been sent.</p> : null}
        <Button type="submit" className="w-full justify-center py-3">
          Send reset link
        </Button>
      </form>
      <p className="mt-5 text-sm text-text-soft">
        Back to <Link to="/login" className="text-text-accent">log in</Link>
      </p>
    </Card>
  );
}
