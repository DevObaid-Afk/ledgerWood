import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { Button } from './Button';

export function ModalRoot() {
  const modal = useAppStore((state) => state.modal);
  const closeModal = useAppStore((state) => state.closeModal);

  return (
    <AnimatePresence>
      {modal ? (
        <motion.div
          className="fixed inset-0 z-40 grid place-items-center bg-bg-deep-wood/35 px-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            className="w-full max-w-md rounded-[var(--radius-lg)] border border-border-light bg-bg-card p-6 shadow-[var(--shadow-medium)]"
          >
            <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-danger/10 text-danger">
              <AlertTriangle size={22} />
            </div>
            <h3 className="font-display text-2xl text-text-main">{modal.title}</h3>
            <p className="mt-2 text-sm leading-6 text-text-soft">{modal.description}</p>
            <div className="mt-6 flex justify-end gap-3">
              <Button variant="ghost" onClick={closeModal}>
                Cancel
              </Button>
              <Button onClick={modal.onConfirm}>Confirm</Button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
