import { useEffect, useState } from 'react';
import { LuArrowUp } from 'react-icons/lu';

function ScrollTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggle = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', toggle);
    return () => window.removeEventListener('scroll', toggle);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 left-4 z-40 grid h-12 w-12 place-items-center rounded-full bg-[var(--maroon)] text-white shadow-lg shadow-[rgba(62,39,35,0.35)] ring-2 ring-[var(--gold)]/40 hover:ring-[var(--gold)] transition"
      aria-label="Back to top"
    >
      <LuArrowUp className="h-5 w-5" />
    </button>
  );
}

export default ScrollTop;
