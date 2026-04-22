import { AppRouter } from './routes/AppRouter';
import { AppProviders } from './store/AppProviders';

export default function App() {
  return (
    <AppProviders>
      <AppRouter />
    </AppProviders>
  );
}
