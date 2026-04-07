import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { products } from '../data';

function Products() {
  return (
    <section
      id="collection"
      className="py-20 bg-beige text-[var(--text)]"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em]" style={{ color: 'var(--maroon)' }}>
              Featured
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[var(--wood)]">Curated showcase</h2>
            <p className="text-[var(--muted)] max-w-xl">
              A glimpse of our most-loved creations. Crafted to complement every milestone.
            </p>
          </div>
          <a
            href="https://wa.me/918888812345"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--maroon)] px-4 py-3 text-sm text-[var(--maroon)] hover:bg-[var(--maroon)] hover:text-white transition"
          >
            Request catalogue
            <span className="text-lg">-&gt;</span>
          </a>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="group relative overflow-hidden rounded-3xl border border-[var(--maroon)]/15 bg-panel shadow-xl shadow-[rgba(62,39,35,0.15)] transition hover:-translate-y-1"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3e2723]/80 via-transparent to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-[rgba(128,0,0,0.35)] via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
              </div>
              <div className="p-5 space-y-2">
                <p className="text-sm uppercase tracking-[0.3em]" style={{ color: 'var(--maroon)' }}>
                  Bespoke
                </p>
                <h3 className="font-serif text-2xl text-[var(--wood)]">{item.title}</h3>
                <p className="text-[var(--muted)]">{item.price}</p>
                <div className="flex items-center justify-between pt-2">
                  <span className="rounded-full bg-[var(--gold)]/15 px-3 py-1 text-xs text-[var(--wood)]">
                    Made to order
                  </span>
                  <a
                    href="https://wa.me/918888812345"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--maroon)] px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-[rgba(62,39,35,0.35)] transition hover:shadow-[rgba(128,0,0,0.45)]"
                  >
                    <FaWhatsapp />
                    Enquire
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Products;
