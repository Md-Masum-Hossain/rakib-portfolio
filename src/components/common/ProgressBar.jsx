import { motion } from 'framer-motion';

function ProgressBar({ label, value }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-4 text-sm">
        <span className="font-medium text-slate-100">{label}</span>
        <span className="text-cyan-300">{value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/8">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
          className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-sky-300 to-blue-400"
        />
      </div>
    </div>
  );
}

export default ProgressBar;