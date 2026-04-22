import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Pie, PieChart, Cell, AreaChart, Area, CartesianGrid, Tooltip, XAxis } from 'recharts';
import { MarketingHeader } from '../components/landing/MarketingHeader';
import { ChartCard } from '../components/charts/ChartCard';
import { Card } from '../components/shared/Card';
import { Seo } from '../components/shared/Seo';
import { SectionHeading } from '../components/shared/SectionHeading';
import { testimonials, monthlyTrend, categories } from '../data/mockData';
import { trustBadges } from '../constants/navigation';
import { Button } from '../components/shared/Button';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6 },
};

export function LandingPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Ledgerwood',
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Web',
    description:
      'A premium budget tracking app for expense tracking, budget planning, savings analytics, and personal finance management.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };

  return (
    <div className="page-shell">
      <Seo
        title="Premium Budget Tracking App"
        description="Ledgerwood is a premium budget tracking app with expense analytics, category budgets, income tracking, and a polished personal finance dashboard."
        path="/"
        structuredData={structuredData}
      />
      <MarketingHeader />
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-18 md:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
          <motion.div {...fadeUp}>
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-text-accent">Premium personal finance SaaS</p>
            <h1 className="mt-5 max-w-3xl font-display text-5xl leading-tight text-text-main md:text-7xl">
              Calm control for money, budgets, accounts, and growth.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-text-soft">
              Ledgerwood turns budgeting into a premium operating system with elegant analytics, focused account management, and product-grade financial insight.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/signup">
                <Button className="px-6 py-3 text-base">
                  Start building your ledger
                  <ArrowRight size={17} />
                </Button>
              </Link>
              <Link to="/app/dashboard">
                <Button variant="outline" className="px-6 py-3 text-base">
                  Enter demo workspace
                </Button>
              </Link>
            </div>
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {trustBadges.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl bg-bg-card/70 px-4 py-3 shadow-[var(--shadow-soft)]">
                  <CheckCircle2 size={18} className="text-success" />
                  <span className="text-sm text-text-soft">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div {...fadeUp} className="panel-strong p-5">
            <div className="grid gap-5">
              <Card className="bg-bg-main">
                <p className="text-sm uppercase tracking-[0.28em] text-text-muted">Monthly rhythm</p>
                <div className="mt-3 flex items-end justify-between">
                  <div>
                    <p className="text-sm text-text-soft">Savings rate</p>
                    <h3 className="font-display text-4xl">36%</h3>
                  </div>
                  <div className="rounded-full bg-success/12 px-3 py-1 text-xs text-success">+8% vs last month</div>
                </div>
              </Card>
              <ChartCard title="Premium analytics" subtitle="A preview of the monthly income and expense surface.">
                <AreaChart data={monthlyTrend}>
                  <defs>
                    <linearGradient id="incomeFill" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#8a5a3b" stopOpacity={0.45} />
                      <stop offset="100%" stopColor="#8a5a3b" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgba(185,146,114,0.18)" vertical={false} />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Area dataKey="income" stroke="#8a5a3b" fill="url(#incomeFill)" strokeWidth={3} />
                  <Area dataKey="expense" stroke="#b08d57" fillOpacity={0} strokeWidth={2} />
                </AreaChart>
              </ChartCard>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-4 py-18 md:px-6">
        <SectionHeading
          eyebrow="Feature suite"
          title="A premium finance stack, not a lightweight tracker"
          description="Every touchpoint is designed like a sellable SaaS product: polished auth, budget control, smart insights, account surfaces, charts, reports, and graceful empty states."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {[
            ['Structured budgeting', 'Set category caps, monitor pace, and catch overspending before the month closes.', ShieldCheck],
            ['Transaction command center', 'Search, filter, annotate, and manage every inflow and expense with confidence.', Sparkles],
            ['Insight storytelling', 'Surface trends like rising food spend or improving savings momentum automatically.', Star],
            ['Responsive everywhere', 'Built to feel composed on phones, tablets, laptops, and wide desktop dashboards.', CheckCircle2],
          ].map(([title, copy, Icon]) => (
            <motion.div key={title} {...fadeUp}>
              <Card className="h-full">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-bg-soft text-text-accent">
                  <Icon size={20} />
                </div>
                <h3 className="mt-5 font-display text-2xl">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-text-soft">{copy}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-6 md:px-6">
        <Card strong>
          <SectionHeading
            eyebrow="Why it converts"
            title="More reasons to choose Ledgerwood"
            description="This is positioned as a product teams or individuals can confidently adopt, not a one-off tracker."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {[
              'Premium visual trust that makes finance feel more credible.',
              'Fast onboarding with realistic defaults and polished empty states.',
              'Database-ready architecture for real auth and cloud sync later.',
              'Exportable records, recurring flows, and multi-account tracking from day one.',
            ].map((item) => (
              <div key={item} className="rounded-2xl border border-border-light bg-bg-card/70 p-4 text-sm leading-7 text-text-soft">
                {item}
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section id="analytics" className="mx-auto max-w-7xl px-4 py-8 md:px-6">
        <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <ChartCard title="Category concentration" subtitle="See where your budget naturally clusters.">
            <PieChart>
              <Pie data={categories} dataKey="spent" nameKey="name" innerRadius={68} outerRadius={96}>
                {categories.map((entry) => (
                  <Cell key={entry.id} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ChartCard>
          <Card strong>
            <SectionHeading
              eyebrow="Why teams choose Ledgerwood"
              title="Trustworthy by feel, practical by architecture"
              description="The experience pairs elegant typography, warm finance visuals, and scalable React structure with auth, routing, reusable components, and backend-ready state boundaries."
            />
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {[
                'Protected routes and session persistence',
                'CSV export and sample data import flows',
                'Smart budget warnings and recurring bill UI',
                'Multi-account support with premium settings',
              ].map((item) => (
                <div key={item} className="rounded-2xl border border-border-light bg-bg-card/60 px-4 py-4 text-sm text-text-soft">
                  {item}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-18 md:px-6">
        <SectionHeading eyebrow="Testimonials" title="Built to feel credible from the first minute" />
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {testimonials.map((item) => (
            <Card key={item.name}>
              <p className="text-lg leading-8 text-text-main">“{item.quote}”</p>
              <div className="mt-6">
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-text-soft">{item.role}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-5xl px-4 py-18 md:px-6">
        <SectionHeading eyebrow="FAQ" title="Questions a real buyer might ask" />
        <div className="mt-8 space-y-4">
          {[
            ['Can this connect to a backend later?', 'Yes. The architecture keeps store, services, routes, and page logic separated so Supabase, Firebase, or a custom API can be added cleanly.'],
            ['Does it support mobile use?', 'Yes. The layout is mobile-first with a responsive sidebar, touch-friendly cards, sticky controls, and compact content grouping.'],
            ['Is the product ready for iteration?', 'Yes. Reusable UI primitives, dedicated folders, and data/service boundaries make it straightforward to extend without rewrites.'],
          ].map(([question, answer]) => (
            <Card key={question}>
              <h3 className="font-semibold text-text-main">{question}</h3>
              <p className="mt-2 text-sm leading-7 text-text-soft">{answer}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-18 md:px-6">
        <Card strong className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-text-accent">Ready to launch</p>
            <h2 className="mt-3 font-display text-4xl">Give your budget a workspace that looks and feels premium.</h2>
          </div>
          <Link to="/signup">
            <Button className="px-6 py-3 text-base">Create your account</Button>
          </Link>
        </Card>
      </section>

      <footer className="border-t border-border-light px-4 py-8 text-sm text-text-soft md:px-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <p>Ledgerwood by Obaid. Premium budget tracking crafted for real users.</p>
          <div className="flex gap-4">
            <Link to="/about-developer">About Developer</Link>
            <Link to="/login">Login</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
