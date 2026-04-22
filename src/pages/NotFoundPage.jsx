import { Link } from 'react-router-dom';
import { Button } from '../components/shared/Button';
import { Card } from '../components/shared/Card';
import { Seo } from '../components/shared/Seo';

export function NotFoundPage() {
  return (
    <div className="grid min-h-screen place-items-center px-4">
      <Seo title="Page Not Found" description="The page you requested could not be found." path="/404" noindex />
      <Card strong className="max-w-xl text-center">
        <p className="text-sm uppercase tracking-[0.32em] text-text-accent">404</p>
        <h1 className="mt-4 font-display text-5xl">This page slipped out of the ledger.</h1>
        <p className="mt-4 text-sm leading-7 text-text-soft">The route you tried does not exist yet, or it has been moved to keep the experience cleaner.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link to="/">
            <Button>Back home</Button>
          </Link>
          <Link to="/app/dashboard">
            <Button variant="outline">Open dashboard</Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
