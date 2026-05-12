import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import VisitorCounter from './VisitorCounter';
import { BUSINESS_INFO, NAV_LINKS, WHATSAPP_BASE } from '../data/siteContent';

function Footer() {
  return (
    <footer className="relative z-10 mt-8 border-t border-[#604133] bg-gradient-to-b from-[#20120f] via-[#160b09] to-[#0f0706] text-[#f5e6d2]">
      <div className="mx-auto grid w-full gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[1.3fr_0.9fr_1fr_0.9fr] lg:px-12">
        <div className="space-y-2">
          <div className='flex gap-2'>
            <img src="/logo.png" alt={`${BUSINESS_INFO.name} logo`} className="h-12 w-auto object-contain" />
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#dca970] sm:tracking-[0.28em]">Premium Jewellery House</p>
              <h3 className="text-xl font-semibold leading-tight text-[#f7ead8] sm:text-xl">{BUSINESS_INFO.name}</h3>
            </div>
          </div>
          <p className="max-w-md text-sm leading-7 text-[#ddc5aa]">
            Premium jewellery destination in Akola for bridal, everyday, and investment-grade collections with transparent guidance.
          </p>
        </div>

        <div>
          <h4 className="text-2xl font-semibold text-[#f7e8d4]">Explore</h4>
          <div className="mt-4 flex flex-col gap-2 text-sm">
            <Link to="/" className="text-[#e8d3bd] transition hover:translate-x-1 hover:text-white">
              Home
            </Link>
            {NAV_LINKS.map((item) => (
              <Link key={item.to} to={item.to} className="text-[#e8d3bd] transition hover:translate-x-1 hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-2xl font-semibold text-[#f7e8d4]">Contact</h4>
          <div className="mt-4 flex flex-col gap-2 text-sm text-[#e7ceb3]">
            <a href={`tel:${BUSINESS_INFO.phone}`} className="transition hover:text-white">
              {BUSINESS_INFO.phone}
            </a>
            <a href={`mailto:${BUSINESS_INFO.email}`} className="transition hover:text-white">
              {BUSINESS_INFO.email}
            </a>
            <a href={BUSINESS_INFO.mapUrl} target="_blank" rel="noreferrer" className="transition hover:text-white">
              {BUSINESS_INFO.addressLine}
            </a>
            <p>{BUSINESS_INFO.openingHours}</p>
          </div>
        </div>

        <div>
          <h4 className="text-2xl font-semibold text-[#f7e8d4]">Follow</h4>
          <div className="mt-4 flex items-center gap-3 text-xl">
            <a
              href={WHATSAPP_BASE}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-[#7a2e2d] to-[#b5694a] text-white transition hover:scale-105"
            >
              <FaWhatsapp />
            </a>
            <a
              href="https://www.instagram.com/sskharote__/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#f5e6d2] transition hover:bg-white/20"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.facebook.com/sskharoteakola/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[#f5e6d2] transition hover:bg-white/20"
            >
              <FaFacebook />
            </a>
          </div>
          {/* <VisitorCounter /> */}
        </div>
      </div>

      <div className="border-t border-[#3e2821] py-4">
        <div className="mx-auto flex w-full flex-col items-center justify-between gap-3 px-4 text-xs text-[#d7bea5] sm:flex-row sm:px-6 lg:px-12">
          <p>Copyright {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
          <a href="https://webreich.in" target="_blank" rel="noreferrer">
            <img src="https://goldrate.webreich.in/goldlogo.png" alt="Gold Rate" className='w-6 h-6' />
          </a>
          <a
            href="https://webreich.in"
            target="_blank"
            rel="noreferrer"
            className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f3dfc8] transition hover:text-white"
          >
            Designed and Developed by WebReich
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
