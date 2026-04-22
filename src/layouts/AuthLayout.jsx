import { Outlet } from 'react-router-dom';
import { LogoMark } from '../components/shared/LogoMark';

export function AuthLayout() {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1.1fr_0.9fr]">
      <section className="hidden bg-linear-to-br from-bg-dark-wood via-wood-dark to-bg-deep-wood px-10 py-12 text-text-light lg:flex lg:flex-col lg:justify-between">
        <LogoMark />
        <div className="max-w-lg">
          <p className="text-sm uppercase tracking-[0.32em] text-wood-light">Premium finance command center</p>
          <h1 className="mt-4 font-display text-5xl leading-tight">Designed to make disciplined money management feel quiet, capable, and elegant.</h1>
          <p className="mt-6 text-base leading-8 text-text-light/80">
            Crafted for founders, freelancers, and ambitious operators who want trust, clarity, and premium control in one budget suite.
          </p>
        </div>
        <p className="text-sm text-text-light/70">Built by Obaid for real-world finance workflows.</p>
      </section>
      <section className="flex items-center justify-center px-4 py-10 md:px-6">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </section>
    </div>
  );
}
