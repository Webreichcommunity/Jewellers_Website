import { motion } from 'framer-motion';

function Loader({ visible }) {
  if (!visible) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-[rgba(62,39,35,0.9)] text-white backdrop-blur-sm">
      <div className="flex flex-col items-center gap-4">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'linear' }}
          className="h-16 w-16 rounded-full border-2 border-[var(--gold)] border-t-transparent"
        />
        <div className="text-center">
          <p
            className="text-sm uppercase tracking-[0.35em]"
            style={{ color: 'var(--gold)' }}
          >
            S.S. Kharote
          </p>
          <p className="font-serif text-2xl">Gleaming to perfection...</p>
        </div>
      </div>
    </div>
  );
}

export default Loader;
