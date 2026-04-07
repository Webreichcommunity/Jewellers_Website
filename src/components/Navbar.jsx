import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { LuMenu, LuPhone, LuX, LuMoon, LuSunMedium } from 'react-icons/lu';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Collection', href: '#collection' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

function Navbar({ onToggleTheme, theme }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navStyles =
    'relative flex items-center justify-between px-6 md:px-10 py-3 transition-all duration-500';

  return (
    <header
      className={`sticky top-0 z-50 ${
        scrolled
          ? 'backdrop-blur-xl bg-[rgba(245,240,230,0.95)] shadow-lg shadow-[rgba(62,39,35,0.2)]'
          : 'bg-[rgba(245,240,230,0.9)]'
      }`}
    >
      <nav className={navStyles}>
        <div className="flex items-center gap-3">
          <div className="h-14 w-14 rounded-50 bg-gradient-to-br from-[var(--maroon)] to-[var(--wood)] grid place-items-center shadow-lg shadow">
           <img src="https://res.cloudinary.com/dkrslpxmh/image/upload/v1773920743/shop_logos/ng1dfctdpqlo0bn4ktpj.png" alt="" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--maroon)]">S.S. Kharote</p>
            <p className="text-sm font-medium text-[var(--wood)]">Suvarnakar</p>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-8 text-sm text-[var(--wood)]/80">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative px-1 pb-1 hover:text-[var(--maroon)] transition group"
            >
              {link.label}
              <span className="absolute left-0 -bottom-0.5 h-[2px] w-0 bg-gradient-to-r from-[var(--maroon)] to-[var(--gold)] transition-all group-hover:w-full" />
            </a>
          ))}
          <span className="h-6 w-px bg-white/15" />
          <div className="flex items-center gap-4">
            <a
              href="tel:+918888812345"
              className="flex items-center gap-2 text-[var(--wood)]/80 hover:text-[var(--maroon)] transition"
            >
              <LuPhone className="h-4 w-4" />
              <span>Call</span>
            </a>
            <a
              href="https://wa.me/918888812345"
              className="flex items-center gap-2 rounded-full bg-[var(--white)] px-4 py-2 text-white font-semibold shadow-lg shadow-[#b1a09d] hover:shadow-[#e80a0a] transition"
            >
              <FaWhatsapp />
              WhatsApp
            </a>
            {/* <button
              onClick={onToggleTheme}
              className="grid h-10 w-10 place-items-center rounded-full border border-[var(--wood)]/20 text-[var(--wood)]/80 hover:text-[var(--maroon)] hover:border-[var(--maroon)]/50 transition"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <LuSunMedium /> : <LuMoon />}
            </button> */}
          </div>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          {/* <button
            onClick={onToggleTheme}
            className="grid h-10 w-10 place-items-center rounded-full border border-[var(--wood)]/20 text-[var(--wood)]/80 hover:text-[var(--maroon)] hover:border-[var(--maroon)]/50 transition"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <LuSunMedium /> : <LuMoon />}
          </button> */}
          <button
            className="h-11 w-11 grid place-items-center rounded-full border border-[var(--wood)]/20 text-[var(--wood)]/80 hover:text-[var(--maroon)] hover:border-[var(--maroon)]/50 transition"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {open ? <LuX className="h-6 w-6" /> : <LuMenu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[rgba(245,240,230,0.97)] backdrop-blur-xl border-t border-[var(--maroon)]/15"
          >
            <div className="px-6 py-6 space-y-4 text-[var(--wood)]">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block text-lg font-medium hover:text-[var(--maroon)]"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <div className="flex flex-wrap gap-3 pt-4 border-t border-[var(--maroon)]/15">
                <a
                  href="tel:+918888812345"
                  className="flex-1 rounded-full border border-[var(--maroon)] px-4 py-3 text-center text-[var(--maroon)]"
                  onClick={() => setOpen(false)}
                >
                  Call Now
                </a>
                <a
                  href="https://wa.me/918888812345"
                  className="flex-1 rounded-full bg-[var(--white)] px-4 py-3 text-center text-white font-semibold shadow-lg shadow-[rgba(62,39,35,0.25)]"
                  onClick={() => setOpen(false)}
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
