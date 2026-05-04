import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

function Loader({ onFinished }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(false);
      if (onFinished) {
        onFinished();
      }
    }, 900);

    return () => window.clearTimeout(timer);
  }, [onFinished]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 grid place-items-center bg-slate-950/95 backdrop-blur-2xl"
        >
          <div className="flex flex-col items-center gap-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.1, ease: 'linear' }}
              className="h-14 w-14 rounded-full border-2 border-cyan-300/20 border-t-cyan-300"
            />
            <div className="text-center">
              <p className="text-sm uppercase tracking-[0.34em] text-cyan-300/75">Loading portfolio</p>
              <p className="mt-2 text-lg font-semibold text-white">Preparing a polished experience</p>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default Loader;