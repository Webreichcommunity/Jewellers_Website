import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { LuMenu, LuX } from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa';
import { BUSINESS_INFO, NAV_LINKS, WHATSAPP_BASE } from '../data/siteContent';

const MotionHeader = motion.header;
const MotionDiv = motion.div;

function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 16);

      if (currentY > lastScrollY && currentY > 120) {
        setHidden(true);
      } else {
        setHidden(false);
      }

      lastScrollY = currentY;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const menuClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition ${
      isActive ? 'bg-gradient-to-r from-[#7a2e2d] to-[#b56c4b] text-[#fff7ee] shadow-md' : 'text-[#f3e2cd] hover:bg-white/10'
    }`;

  return (
    <MotionHeader
      animate={{ y: hidden ? -132 : 0 }}
      transition={{ duration: 0.33, ease: 'easeOut' }}
      className={`sticky top-0 z-50 border-b transition-colors ${
        scrolled ? 'border-[#6d4b3b] bg-[#1d110e]/95 backdrop-blur-xl' : 'border-transparent bg-[#1d110e]/92 backdrop-blur-md'
      }`}
    >
      <div className="border-b border-[#4a3027] bg-[#1d110e]">
        <div className="mx-auto flex w-full items-center justify-between gap-3 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#d8b899] sm:px-6 lg:px-12">
          <p>Akshay Tritiya Season | Hallmark Gold | Trusted Since Generations</p>
          <a href={BUSINESS_INFO.liveRatesUrl} target="_blank" rel="noreferrer" className="text-[#f4e3ce] hover:text-white">
            View Live Rates
          </a>
        </div>
      </div>

      <div className="mx-auto flex w-full items-center bg-[#1d110e] justify-between gap-4 px-4 py-3 sm:px-6 lg:px-12">
        <Link to="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          <img src="/logo.png" alt={`${BUSINESS_INFO.name} logo`} className="h-12 w-auto object-contain" />
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#dca970] sm:tracking-[0.28em]">Premium Jewellery House</p>
            <p className="truncate text-sm font-semibold leading-tight text-[#f6e6d0] sm:text-lg">{BUSINESS_INFO.name}</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          <NavLink to="/" className={menuClass}>
            Home
          </NavLink>
          {NAV_LINKS.map((item) => (
            <NavLink key={item.to} to={item.to} className={menuClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={WHATSAPP_BASE}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7a2e2d] to-[#b46b4a] px-5 py-2 text-sm font-semibold text-white shadow-md transition hover:from-[#652522] hover:to-[#995739]"
          >
            <FaWhatsapp />
            Inquire
          </a>
        </div>

        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#8e6b51] text-[#f7e5d0] lg:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {open ? <LuX size={22} /> : <LuMenu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <MotionDiv
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="fixed inset-0 z-[80] overflow-y-auto bg-[#1d110e] px-5 pb-10 pt-6 lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-[#6c4b3c] pb-4">
              <img src="/logo.png" alt={`${BUSINESS_INFO.name} logo`} className="h-12 w-auto object-contain" />
              <button
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#8e6b51] text-[#f7e5d0]"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
              >
                <LuX size={22} />
              </button>
            </div>

            <div className="mt-6 grid gap-3">
              <NavLink
                to="/"
                onClick={() => setOpen(false)}
                className={({ isActive }) => `rounded-2xl px-4 py-3 text-base font-semibold ${isActive ? 'bg-[#7a2e2d] text-white' : 'bg-[#2a1915] text-[#f0dcc7]'}`}
              >
                Home
              </NavLink>
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-2xl px-4 py-3 text-base font-semibold ${isActive ? 'bg-[#7a2e2d] text-white' : 'bg-[#2a1915] text-[#f0dcc7]'}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>

            <a
              href={WHATSAPP_BASE}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#7a2e2d] to-[#b46b4a] px-4 py-3 text-sm font-semibold text-white"
            >
              <FaWhatsapp />
              WhatsApp Consultation
            </a>
          </MotionDiv>
        ) : null}
      </AnimatePresence>
    </MotionHeader>
  );
}

export default Navbar;
