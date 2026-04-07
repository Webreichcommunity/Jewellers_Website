import { FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';

function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-4 z-40 flex flex-col items-end gap-3">
      <a
        href="https://wa.me/918888812345"
        className="group flex items-center gap-3 rounded-full bg-[var(--white)] px-4 py-3 text-white font-semibold shadow-xl shadow-[rgba(62,39,35,0.35)] transition hover:translate-y-[-2px]"
      >
        <FaWhatsapp className="text-xl" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
      <a
        href="tel:+918888812345"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--wood)] text-[var(--gold)] shadow-lg shadow-black/40 ring-2 ring-[var(--gold)]/30 hover:ring-[var(--gold)] transition sm:hidden"
        aria-label="Call now"
      >
        <FaPhoneAlt />
      </a>
    </div>
  );
}

export default FloatingActions;
