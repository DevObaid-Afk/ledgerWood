import { useEffect } from 'react';
import { ModalRoot } from '../components/shared/ModalRoot';
import { ToastViewport } from '../components/shared/ToastViewport';
import { CustomCursor } from '../components/shared/CustomCursor';
import { useAppStore } from './useAppStore';

export function AppProviders({ children }) {
  const theme = useAppStore((state) => state.theme);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return (
    <>
      {children}
      <CustomCursor />
      <ModalRoot />
      <ToastViewport />
    </>
  );
}
