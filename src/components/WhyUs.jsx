import { motion } from 'framer-motion';
import { reasons } from '../data';
import { FaShieldAlt, FaSmileBeam, FaTags, FaCrown, FaGem } from 'react-icons/fa';

const icons = [FaShieldAlt, FaCrown, FaGem, FaTags, FaSmileBeam];

function WhyUs() {
  return (
    <section className="py-20 bg-panel text-[var(--text)]">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em]" style={{ color: 'var(--maroon)' }}>
              Why choose us
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[var(--wood)]">Trust that shines through</h2>
            <p className="text-[var(--muted)] max-w-2xl">
              Certified purity, transparent pricing, and attentive service built over decades of loyalty.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {reasons.map((item, idx) => {
            const Icon = icons[idx] || FaCrown;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="relative overflow-hidden rounded-2xl border border-[var(--maroon)]/15 bg-white p-5 shadow-lg shadow-[rgba(62,39,35,0.12)]"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[rgba(128,0,0,0.08)] to-transparent opacity-0 transition duration-500 hover:opacity-100" />
                <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--maroon)]/10 text-[var(--maroon)]">
                  <Icon />
                </div>
                <h3 className="text-lg font-semibold text-[var(--wood)]">{item.title}</h3>
                <p className="text-sm text-[var(--muted)]">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyUs;
