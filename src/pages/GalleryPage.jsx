import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LuX } from 'react-icons/lu';
import Seo from '../Components/Seo';
import SectionHeader from '../Components/SectionHeader';
import { BUSINESS_INFO, GALLERY_IMAGES, SEO_KEYWORDS, SHOP_IMAGES } from '../Data/siteContent';

const MotionDiv = motion.div;
const MotionImg = motion.img;

function GalleryPage() {
  const [active, setActive] = useState(null);
  const gallery = [...SHOP_IMAGES, ...GALLERY_IMAGES];

  return (
    <>
      <Seo
        title={`Jewellery Gallery | ${BUSINESS_INFO.name} Akola`}
        description={`Browse jewellery inspirations, bridal highlights, and signature designs from ${BUSINESS_INFO.name} in Akola.`}
        keywords={SEO_KEYWORDS.gallery}
        path="/gallery"
      />

      <section className="rounded-[2rem] border border-[#d6b892]/60 bg-gradient-to-br from-white/80 via-[#f8ecdc]/70 to-white/80 p-4 sm:p-6">
        <SectionHeader
          kicker="Gallery"
          title="Album-Style Visual Showcase"
          description="Mobile and desktop both use a balanced album grid instead of single-image vertical stacking."
        />

        <div className="grid auto-rows-[130px] grid-cols-2 gap-3 sm:auto-rows-[170px] sm:grid-cols-3 lg:auto-rows-[190px] lg:grid-cols-4">
          {gallery.map((src, index) => {
            const tall = index % 5 === 0 || index % 7 === 0;
            const wide = index % 6 === 0;

            return (
              <button
                key={src}
                className={`group overflow-hidden rounded-2xl border border-[#d5baa1] shadow-sm transition hover:shadow-lg ${
                  tall ? 'row-span-2' : 'row-span-1'
                } ${wide ? 'col-span-2 sm:col-span-1 lg:col-span-2' : 'col-span-1'}`}
                onClick={() => setActive(src)}
              >
                <img
                  src={src}
                  alt={`${BUSINESS_INFO.name} jewellery showcase`}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </button>
            );
          })}
        </div>
      </section>

      <AnimatePresence>
        {active ? (
          <MotionDiv
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <button
              className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-black"
              onClick={() => setActive(null)}
              aria-label="Close preview"
            >
              <LuX />
            </button>
            <MotionImg
              src={active}
              alt="Jewellery preview"
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.92 }}
              onClick={(event) => event.stopPropagation()}
              className="max-h-[90vh] w-auto max-w-full rounded-2xl"
            />
          </MotionDiv>
        ) : null}
      </AnimatePresence>
    </>
  );
}

export default GalleryPage;

