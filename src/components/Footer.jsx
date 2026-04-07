import { FaFacebook, FaInstagram, FaWhatsapp } from 'react-icons/fa';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Collection', href: '#collection' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

function Footer() {
  return (
    <footer className="bg-wood text-[var(--beige)]">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.3em]" style={{ color: 'var(--gold)' }}>
              S.S. Kharote
            </p>
            <h3 className="font-serif text-2xl text-white">Suvarnakar</h3>
            <p className="text-white/80">
              Premium gold, silver, and diamond jewellery crafted with hallmark assurance.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-lg">Quick links</h4>
            <div className="mt-3 grid gap-2">
              {links.map((item) => (
                <a key={item.label} href={item.href} className="text-white/70 hover:text-white">
                  {item.label}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-lg">Reach us</h4>
            <div className="mt-3 space-y-2 text-white/70">
              <p>Gandhi Road, Akola, Maharashtra</p>
              <a href="tel:+918888812345" className="block hover:text-white">
                +91 88888 12345
              </a>
              <a href="mailto:care@sskharote.com" className="block hover:text-white">
                care@sskharote.com
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-lg">Social</h4>
            <div className="mt-3 flex gap-3">
              <a
                href="https://wa.me/918888812345"
                className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--wood)] transition"
              >
                <FaWhatsapp />
              </a>
              <a
                href="https://instagram.com"
                className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--wood)] transition"
              >
                <FaInstagram />
              </a>
              <a
                href="https://facebook.com"
                className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--wood)] transition"
              >
                <FaFacebook />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/70 md:flex-row md:items-center md:justify-between">
          <p>(c) {new Date().getFullYear()} S.S. Kharote Suvarnakar. All rights reserved.</p>
          <p>Crafted with precision &amp; purity.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
