import { AnimatePresence, motion } from 'framer-motion';
import { FaArrowUp } from 'react-icons/fa6';
import { useScrollPosition } from '@/hooks/useScrollPosition';

function BackToTop() {
  const scrollY = useScrollPosition();
  const showButton = scrollY > 500;

  return (
    <AnimatePresence>
      {showButton ? (
        <motion.button
          key="back-to-top"
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 10 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-full border border-white/10 bg-slate-900/85 text-cyan-300 shadow-2xl shadow-cyan-950/20 backdrop-blur-xl transition hover:bg-slate-800"
        >
          <FaArrowUp className="h-4 w-4" />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}

export default BackToTop;