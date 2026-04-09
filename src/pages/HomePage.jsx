import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { LuX } from 'react-icons/lu';
import { FaArrowRightLong, FaCoins, FaGift } from 'react-icons/fa6';
import { FaPhoneAlt, FaUsers, FaWallet } from 'react-icons/fa';
import Seo from '../Components/Seo';
import SectionHeader from '../Components/SectionHeader';
import {
  ABOUT_PREVIEW,
  BUSINESS_INFO,
  CATEGORY_COLLECTIONS,
  GALLERY_IMAGES,
  HOME_PREVIEWS,
  INVESTMENT_PRODUCTS,
  SEO_KEYWORDS,
  SHOP_IMAGES,
  getGeneralInquiryLink,
  getProductInquiryLink,
} from '../Data/siteContent';

const pageIcons = {
  '/about': FaUsers,
  '/collections': FaUsers,
  '/investments': FaWallet,
  '/gallery': FaUsers,
  '/contact': FaPhoneAlt,
};

function HomePage() {
  const [form, setForm] = useState({ name: '', phone: '', note: '' });
  const [showOffer, setShowOffer] = useState(true);

  const banners = useMemo(
    () => [
      SHOP_IMAGES[0],
      CATEGORY_COLLECTIONS[0].coverImage,
      CATEGORY_COLLECTIONS[2].coverImage,
      CATEGORY_COLLECTIONS[1].coverImage,
      SHOP_IMAGES[2],
    ],
    [],
  );

  const galleryFive = useMemo(() => [...SHOP_IMAGES, ...GALLERY_IMAGES].slice(0, 5), []);
  const marqueeBanners = [...banners, ...banners];

  const homeContactWhatsappLink = useMemo(
    () =>
      getGeneralInquiryLink({
        name: form.name,
        phone: form.phone,
        note: form.note,
        source: 'Home Page Quick Inquiry',
      }),
    [form],
  );

  const onFieldChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <>
      <Seo
        title={`Best Jewellers in Akola | ${BUSINESS_INFO.name}`}
        description={`${BUSINESS_INFO.name} is a trusted premium jewellery store in Akola for wedding, gold, diamond, and investment collections with hallmark assurance.`}
        keywords={SEO_KEYWORDS.home}
        path="/"
      />

      <AnimatePresence>
        {showOffer ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/50 p-4 backdrop-blur-md"
          >
            <motion.article
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-[#f3d7ad] bg-gradient-to-br from-[#3a1f18] via-[#2d1712] to-[#1d0e0b] text-[#f8e5cb] shadow-luxury"
            >
              <img src='https://www.easeindiatrip.com/blog/wp-content/uploads/2025/08/Festival-Dhanteras-05-832x509.jpg' alt="Akshay Tritiya collection" className="h-52 w-full object-cover sm:h-64" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1f100b]/90 via-[#1f100b]/25 to-transparent" />
              <div className="relative p-5 sm:p-6">
                <button
                  aria-label="Close offer"
                  onClick={() => setShowOffer(false)}
                  className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#856451] bg-black/20 text-[#f4debf]"
                >
                  <LuX />
                </button>
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#e8c8a0]">
                  <FaGift /> Akshay Tritiya Wishes
                </p>
                <h3 className="mt-2 text-2xl font-semibold sm:text-3xl">{BUSINESS_INFO.name}</h3>
                <p className="mt-2 text-sm text-[#efd8bc] sm:text-base">
                  Warm wishes for Akshay Tritiya. Visit our showroom for festive collections, hallmark purity, and premium gifting options.
                </p>
              </div>
            </motion.article>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="space-y-8 sm:space-y-10">
        <section className="relative overflow-hidden rounded-[2rem] border border-[#b78964] bg-gradient-to-br from-[#1b100d] via-[#241511] to-[#130a08] px-4 py-8 text-[#f5e7d8] sm:px-6 sm:py-10 lg:px-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#d8b899]">S S Kharote Suvarnakar PVT LTD</p>
          <h1 className="mt-2 max-w-4xl text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
            <span className="bg-[linear-gradient(120deg,#f5e5cf_0%,#e5bc8d_25%,#fff1dc_50%,#d8a26f_75%,#f5e5cf_100%)] bg-[length:220%_100%] bg-clip-text text-transparent animate-shimmer">
              Trusted Jewellery House for Bridal, Daily Wear, and Gold Investment
            </span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#edd8c3] sm:text-base">
            Hallmark-certified jewellery, transparent pricing, and premium designs for every family occasion.
          </p>

          <div className="mt-6 overflow-hidden rounded-2xl">
            <motion.div
              className="flex w-max gap-3"
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 12, ease: 'linear', repeat: Infinity }}
            >
              {marqueeBanners.map((image, index) => (
                <article key={`${image}-${index}`} className="min-w-[86vw] overflow-hidden rounded-2xl border border-[#7e5f4d] sm:min-w-[76vw] lg:min-w-[58vw]">
                  <img src={image} alt="S S Kharote banner" className="h-[260px] w-full object-cover sm:h-[320px] lg:h-[360px]" />
                </article>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="rounded-[2rem] border border-[#d6b892]/60 bg-gradient-to-br from-white/80 via-[#f8ecdc]/70 to-white/80 p-4 sm:p-6">
          <SectionHeader kicker="Quick Links" title="Everything Important in One Glance" description="Simple shortcuts to core pages." />

          <div className="flex gap-3 overflow-x-auto pb-2">
            {HOME_PREVIEWS.map((item) => {
              const Icon = pageIcons[item.to] || FaUsers;
              return (
                <article key={item.title} className="min-w-[230px] rounded-2xl border border-[#dec8b4] bg-white/80 p-3">
                  <div className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#2d1a15] text-white">
                    <Icon />
                  </div>
                  <h3 className="text-lg font-semibold text-velvet-900">{item.title}</h3>
                  <p className="mt-1 text-sm text-velvet-700">{item.description}</p>
                  <Link to={item.to} className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#7a2e2d] hover:underline">
                    Open <FaArrowRightLong className="text-xs" />
                  </Link>
                </article>
              );
            })}
          </div>
        </section>

        <section className="rounded-[2rem] border border-[#d6b892]/60 bg-gradient-to-br from-white/80 via-[#f8ecdc]/70 to-white/80 p-4 sm:p-6">
          <SectionHeader
            kicker="Collections"
            title={<span className="bg-[linear-gradient(120deg,#7a2e2d_0%,#c57d49_25%,#ab613f_50%,#d39f73_75%,#7a2e2d_100%)] bg-[length:220%_100%] bg-clip-text text-transparent animate-shimmer">5 Premium Categories</span>}
            description="Compact preview cards with balanced image size for mobile and desktop."
            ctaText="Open Full Page"
            ctaTo="/collections"
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORY_COLLECTIONS.map((category) => (
              <article key={category.name} className="overflow-hidden rounded-2xl border border-[#d5baa2] bg-white/80">
                <img src={category.coverImage} alt={category.name} className="h-40 w-full object-cover" />
                <div className="p-3">
                  <h3 className="text-xl font-semibold text-velvet-900">{category.name}</h3>
                  <p className="mt-1 text-sm text-velvet-700">{category.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={getProductInquiryLink(category.products[0].name, 'Home Category Showcase')}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#7a2e2d] hover:underline"
                    >
                      Ask on WhatsApp <FaArrowRightLong className="text-xs" />
                    </a>
                    <Link
                      to="/collections"
                      className="inline-flex items-center gap-2 rounded-full bg-[#2d1a15] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-white"
                    >
                      Open Full Page
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] border border-[#d6b892]/60 bg-gradient-to-r from-[#4b271f] via-[#3a1d17] to-[#2a1511] p-4 text-[#f6e5cf] sm:p-6">
          <div className="grid items-center gap-4 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#e7c7a0]">About Us</p>
              <h3 className="mt-1 text-3xl font-semibold">{ABOUT_PREVIEW.title}</h3>
              <p className="mt-2 text-sm leading-7 text-[#f1dcc3]">{ABOUT_PREVIEW.description}</p>
              <Link to="/about" className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-2 text-sm font-semibold text-white">
                Open Full Page <FaArrowRightLong className="text-xs" />
              </Link>
            </div>
            <img src={SHOP_IMAGES[0]} alt="About S S Kharote" className="h-52 w-full rounded-2xl object-cover" />
          </div>
        </section>

        <section className="relative overflow-hidden rounded-[2rem] border border-[#d6b892]/60 bg-gradient-to-br from-[#fff5e7] via-[#f3dfbf] to-[#efd0aa] p-4 sm:p-6">
          <div className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-[#a86639]/25 blur-3xl" />
          <div className="pointer-events-none absolute -left-10 bottom-0 h-44 w-44 rounded-full bg-[#7a2e2d]/20 blur-3xl" />
          <FaCoins className="pointer-events-none absolute right-4 top-4 text-5xl text-[#8b4f32]/30 sm:text-6xl" />
          <div className="grid items-center gap-4 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#7a2e2d]">Investment</p>
              <h3 className="mt-1 text-3xl font-semibold text-velvet-900">Invest in Gold Coins and Gold Biscuits</h3>
              <p className="mt-2 text-sm leading-7 text-velvet-700">
                Plan secure and practical gold investments with transparent billing and expert guidance.
              </p>
              <Link to="/investments" className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#2d1a15] px-5 py-2 text-sm font-semibold text-white">
                Open Full Page <FaArrowRightLong className="text-xs" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {INVESTMENT_PRODUCTS.map((item) => (
                <img key={item.name} src={item.image} alt={item.name} className="h-40 w-full rounded-2xl object-cover" />
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-[2rem] border border-[#d6b892]/60 bg-gradient-to-br from-white/80 via-[#f8ecdc]/70 to-white/80 p-4 sm:p-6">
          <SectionHeader kicker="Gallery" title="Premium Gallery Highlights" description="A curated 5-image layout from our showroom and collection visuals." ctaText="Open Full Page" ctaTo="/gallery" />

          <div className="grid auto-rows-[140px] grid-cols-2 gap-3 sm:auto-rows-[170px] sm:grid-cols-4">
            {galleryFive.map((src, index) => (
              <article
                key={src}
                className={`overflow-hidden rounded-2xl border border-[#d7bea8] ${index === 0 ? 'row-span-2 sm:col-span-2' : ''}`}
              >
                <img src={src} alt="Gallery preview" className="h-full w-full object-cover" />
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] border border-[#d6b892]/60 bg-gradient-to-br from-white/80 via-[#f8ecdc]/70 to-white/80 p-4 sm:p-6">
          <div className="grid gap-4 lg:grid-cols-2">
            <article className="rounded-2xl border border-[#d9c3ae] bg-white/85 p-4">
              <h3 className="text-2xl font-semibold text-velvet-900">Quick Inquiry</h3>
              <div className="mt-3 space-y-3">
                <input
                  type="text"
                  placeholder="Your name"
                  name="name"
                  value={form.name}
                  onChange={onFieldChange}
                  className="w-full rounded-xl border border-[#cfb294] bg-white px-4 py-3 text-sm outline-none focus:border-[#7a2e2d]"
                />
                <input
                  type="tel"
                  placeholder="Phone number"
                  name="phone"
                  value={form.phone}
                  onChange={onFieldChange}
                  className="w-full rounded-xl border border-[#cfb294] bg-white px-4 py-3 text-sm outline-none focus:border-[#7a2e2d]"
                />
                <textarea
                  rows="3"
                  placeholder="Your requirement"
                  name="note"
                  value={form.note}
                  onChange={onFieldChange}
                  className="w-full rounded-xl border border-[#cfb294] bg-white px-4 py-3 text-sm outline-none focus:border-[#7a2e2d]"
                />
                <a
                  href={homeContactWhatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7a2e2d] to-[#9d4d3d] px-5 py-3 text-sm font-semibold text-white"
                >
                  Send to WhatsApp <FaArrowRightLong className="text-xs" />
                </a>
              </div>
            </article>

            <article className="overflow-hidden rounded-2xl border border-[#d7bea8]">
              <iframe
                title={`${BUSINESS_INFO.name} Map`}
                src="https://www.google.com/maps?q=S%20S%20Kharote%20Suvarnakar%20PVT%20LTD%2C%20Akola&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[320px] w-full border-0"
              />
              <a
                href={BUSINESS_INFO.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 border-t border-[#d7bea8] bg-[#2d1a15] px-4 py-3 text-sm font-semibold text-white"
              >
                Open Exact Location <FaArrowRightLong className="text-xs" />
              </a>
            </article>
          </div>
        </section>
      </div>
    </>
  );
}

export default HomePage;
