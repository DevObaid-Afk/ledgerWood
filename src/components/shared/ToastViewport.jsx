import { AnimatePresence, motion } from 'framer-motion';
import { useAppStore } from '../../store/useAppStore';

export function ToastViewport() {
  const toasts = useAppStore((state) => state.toasts);

  return (
    <div className="pointer-events-none fixed right-4 top-4 z-50 flex w-full max-w-sm flex-col gap-3">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="pointer-events-auto rounded-3xl border border-border-light bg-bg-card p-4 shadow-[var(--shadow-medium)]"
          >
            <p className="font-semibold text-text-main">{toast.title}</p>
            <p className="mt-1 text-sm text-text-soft">{toast.description}</p>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
