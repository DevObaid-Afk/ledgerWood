import {
  BarChart3,
  CircleUserRound,
  LayoutDashboard,
  ReceiptText,
  ShieldCheck,
  WalletCards,
} from 'lucide-react';

export const appNavigation = [
  { label: 'Dashboard', href: '/app/dashboard', icon: LayoutDashboard },
  { label: 'Transactions', href: '/app/transactions', icon: ReceiptText },
  { label: 'Budgets', href: '/app/budgets', icon: WalletCards },
  { label: 'Analytics', href: '/app/analytics', icon: BarChart3 },
  { label: 'Profile', href: '/app/profile', icon: CircleUserRound },
];

export const marketingNavigation = [
  { label: 'Features', href: '#features' },
  { label: 'Analytics', href: '#analytics' },
  { label: 'Craftsmanship', href: '#developer' },
  { label: 'FAQ', href: '#faq' },
];

export const trustBadges = [
  'Protected sessions',
  'Smart budget alerts',
  'Premium financial reporting',
  'Multi-account finance tracking',
];

export const securityOptions = [
  {
    label: 'Biometric sign-in',
    description: 'Enable smoother mobile sign-ins for supported devices.',
  },
  {
    label: 'Monthly security digest',
    description: 'Receive account activity summaries every month.',
  },
  {
    label: 'New device alerts',
    description: 'Get notified when a new browser signs into your account.',
  },
];
