import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { gallery } from '../data';
import { LuX } from 'react-icons/lu';

function Gallery() {
  const [selected, setSelected] = useState(null);

  return (
    <section
      id="gallery"
      className="py-20 bg-beige text-[var(--text)]"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em]" style={{ color: 'var(--maroon)' }}>
              Gallery
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[var(--wood)]">Moments that sparkle</h2>
            <p className="text-[var(--muted)] max-w-xl">
              A glimpse of our bespoke pieces and delighted patrons.
            </p>
          </div>
          <span className="text-sm text-[var(--muted)]">Tap to preview in full</span>
        </div>

        <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3 space-y-4">
          {gallery.map((src, idx) => (
            <motion.div
              key={src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.03 }}
              className="overflow-hidden rounded-2xl border border-[var(--maroon)]/15 bg-white shadow-xl shadow-[rgba(62,39,35,0.18)] break-inside-avoid cursor-pointer group"
              onClick={() => setSelected(src)}
            >
              <img
                src={src}
                alt="Jewellery gallery"
                loading="lazy"
                className="w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-[90vw] max-h-[90vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image Container */}
              <div className="relative w-full h-full flex items-center justify-center">
                <img
                  src={selected}
                  alt="Preview"
                  className="max-w-full max-h-full w-auto h-auto object-contain rounded-2xl shadow-2xl"
                  style={{ 
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
                  }}
                />
                
                {/* Close Button */}
                <button
                  onClick={() => setSelected(null)}
                  className="absolute -top-12 right-0 md:top-4 md:right-4 rounded-full bg-black/60 p-3 text-white hover:bg-black/80 transition-all duration-300 hover:scale-110 backdrop-blur-sm border border-white/20"
                  aria-label="Close preview"
                >
                  <LuX className="h-5 w-5 md:h-6 md:w-6" />
                </button>
                
                {/* Optional: Navigation Hint */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 backdrop-blur-sm rounded-full px-4 py-2 text-white text-xs md:text-sm">
                  Click anywhere to close
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Gallery;