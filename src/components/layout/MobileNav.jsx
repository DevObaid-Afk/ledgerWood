import { AnimatePresence, motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { appNavigation } from '../../constants/navigation';

export function MobileNav({ open, onClose }) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-40 bg-bg-deep-wood/30 backdrop-blur-sm lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="h-full w-72 bg-bg-card p-6"
            initial={{ x: -40 }}
            animate={{ x: 0 }}
            exit={{ x: -40 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="space-y-2">
              {appNavigation.map((item) => (
                <NavLink key={item.href} to={item.href} onClick={onClose} className="flex items-center gap-3 rounded-2xl px-4 py-3 hover:bg-bg-soft">
                  <item.icon size={18} />
                  {item.label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
