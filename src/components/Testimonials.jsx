import { motion } from 'framer-motion';
import { FaStar } from 'react-icons/fa';
import { testimonials } from '../data';

function StarRow({ rating }) {
  return (
    <div className="flex items-center gap-1" style={{ color: 'var(--gold)' }}>
      {[...Array(5)].map((_, i) => (
        <FaStar
          key={i}
          className={`h-4 w-4 ${i + 1 <= Math.floor(rating) ? 'fill-[var(--gold)]' : 'fill-white/20'}`}
        />
      ))}
    </div>
  );
}

function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-20 bg-wood text-white"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em]" style={{ color: 'var(--gold)' }}>
              Testimonials
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[var(--beige)]">Loved by connoisseurs</h2>
            <p className="text-white/80 max-w-xl">
              Real stories from patrons who trust us with their most precious moments.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.05 }}
              className="rounded-2xl border border-[var(--maroon)]/25 bg-[rgba(255,255,255,0.05)] p-6 shadow-xl shadow-black/30"
            >
              <StarRow rating={item.rating} />
              <p className="pt-4 text-white/90 leading-relaxed">"{item.quote}"</p>
              <div className="pt-6">
                <p className="font-semibold text-[var(--gold)]">{item.name}</p>
                <p className="text-sm text-white/70">{item.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
