import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, ShoppingBag, Users, Package, ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useBackToTop } from '@/hooks';
import { cn } from '@/lib/utils';

const ACTIONS = [
  { label: 'Marketplace', href: '/marketplace', icon: ShoppingBag, color: 'bg-brand-500 hover:bg-brand-600' },
  { label: 'Community', href: '/feed', icon: Users, color: 'bg-violet-500 hover:bg-violet-600' },
  { label: 'Collection', href: '/collection', icon: Package, color: 'bg-emerald-500 hover:bg-emerald-600' },
];

export function FloatingActionButton() {
  const [open, setOpen] = useState(false);
  const { visible: showTop, scrollToTop } = useBackToTop(600);

  return (
    <div className="fixed bottom-24 right-5 lg:bottom-8 z-40 flex flex-col items-end gap-3">
      {/* Back to top */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            onClick={scrollToTop}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-800 dark:bg-zinc-700 text-white shadow-floating hover:bg-zinc-700 dark:hover:bg-zinc-600 transition-all"
            aria-label="Back to top"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Action menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col items-end gap-2"
          >
            {ACTIONS.map(({ label, href, icon: Icon, color }, i) => (
              <motion.div
                key={href}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-2"
              >
                <span className="rounded-lg px-2.5 py-1 bg-zinc-900/80 dark:bg-zinc-800/80 text-white text-xs font-medium backdrop-blur-sm">
                  {label}
                </span>
                <Link
                  to={href}
                  onClick={() => setOpen(false)}
                  className={cn('flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-floating transition-all', color)}
                >
                  <Icon className="h-4 w-4" />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main FAB */}
      <motion.button
        onClick={() => setOpen((o) => !o)}
        whileTap={{ scale: 0.93 }}
        className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-brand text-white shadow-[0_8px_32px_rgba(99,102,241,0.4)] hover:shadow-[0_12px_40px_rgba(99,102,241,0.5)] transition-all"
        aria-label="Quick navigation"
        aria-expanded={open}
      >
        <motion.div animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.2 }}>
          <Plus className="h-5 w-5" />
        </motion.div>
      </motion.button>
    </div>
  );
}