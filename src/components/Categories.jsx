import { motion } from 'framer-motion';
import { categories } from '../data';

function Categories() {
  return (
    <section
      id="categories"
      className="py-20 bg-wood text-white"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em]" style={{ color: 'var(--gold)' }}>
              Categories
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[var(--beige)]">Signature lines to explore</h2>
          </div>
          <a
            href="#collection"
            className="inline-flex items-center gap-2 text-[var(--gold)] hover:text-white transition"
          >
            View featured collection
            <span className="text-lg">-&gt;</span>
          </a>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="group relative overflow-hidden rounded-3xl border border-[var(--maroon)]/15 bg-[#4a2f2c] shadow-2xl shadow-black/30"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-64 w-full object-cover transition duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3e2723] via-[#3e2723]/40 to-transparent opacity-90" />
              <div className="absolute inset-0 bg-gradient-to-r from-[rgba(128,0,0,0.45)] via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="text-sm uppercase tracking-[0.3em]" style={{ color: 'var(--gold)' }}>
                  {item.title}
                </p>
                <p className="text-white/90">{item.description}</p>
                <button className="mt-3 inline-flex items-center gap-2 rounded-full border border-[var(--gold)]/60 bg-white/10 px-4 py-2 text-sm text-white transition hover:bg-[var(--maroon)]">
                  View pieces
                  <span className="text-lg">-&gt;</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;
