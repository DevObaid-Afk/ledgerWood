import { Link } from 'react-router-dom';
import { Button } from '../components/shared/Button';
import { Card } from '../components/shared/Card';
import { Seo } from '../components/shared/Seo';

export function AboutDeveloperPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Obaid',
    jobTitle: 'Developer / Creator of Ledgerwood',
    image: '/PhotoTwo.png',
    description:
      'Obaid is the developer and creator behind Ledgerwood, building polished digital products with premium craft and practical engineering discipline.',
  };

  return (
    <div className="page-shell px-4 py-10 md:px-6">
      <Seo
        title="About the Developer"
        description="Meet Obaid, the developer and creator of Ledgerwood, a premium budget tracking web app built with modern frontend craftsmanship."
        path="/about-developer"
        structuredData={structuredData}
      />
      <div className="mx-auto max-w-6xl space-y-6">
        <Link to="/">
          <Button variant="ghost">Back to home</Button>
        </Link>
        <Card strong className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
          <div className="rounded-[var(--radius-lg)] border border-border-main/35 bg-bg-soft/60 p-6">
            <p className="text-sm uppercase tracking-[0.32em] text-text-muted">Developer portrait</p>
            <div className="mt-6 overflow-hidden rounded-[var(--radius-lg)] shadow-[var(--shadow-medium)]">
              <img src="/PhotoTwo.png" alt="Obaid portrait" className="h-80 w-full object-cover object-center" />
            </div>
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-text-accent">About the creator</p>
            <h1 className="mt-3 font-display text-5xl leading-tight">Obaid builds polished digital products with premium craft and practical engineering discipline.</h1>
            <p className="mt-6 text-base leading-8 text-text-soft">
              Ledgerwood reflects Obaid’s approach to product work: elegant interfaces, stable architecture, strong visual hierarchy, and tools that feel deployable rather than experimental.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {['React systems', 'Design-sensitive frontend', 'Animation and motion', 'SaaS UX strategy', 'Scalable component architecture', 'Production-minded polish'].map((skill) => (
                <div key={skill} className="rounded-2xl bg-bg-card/75 px-4 py-3 text-sm text-text-main shadow-[var(--shadow-soft)]">
                  {skill}
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-[var(--radius-lg)] bg-bg-card/80 p-6">
              <p className="text-sm uppercase tracking-[0.28em] text-text-muted">Craftsmanship note</p>
              <p className="mt-3 text-sm leading-7 text-text-soft">
                This profile section is intentionally brand-focused and premium, positioning the developer as a thoughtful creator behind a product with real ambition.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
