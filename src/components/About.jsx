import { motion } from 'framer-motion';

const points = [
  'Family-owned atelier blending tradition with contemporary silhouettes.',
  'Each jewel undergoes strict quality checks and BIS hallmark certification.',
  'Custom design desk to sketch, prototype, and handcraft unique pieces.',
];

function About() {
  return (
    <section
      id="about"
      className="relative bg-beige text-[var(--text)]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(128,0,0,0.1),transparent_35%),radial-gradient(circle_at_80%_30%,rgba(200,169,81,0.14),transparent_25%)]" />
      <div className="relative mx-auto max-w-6xl px-6 py-20">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <p className="text-sm uppercase tracking-[0.35em]" style={{ color: 'var(--maroon)' }}>
              About Us
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[var(--wood)]">
              Crafted with purity. Worn with pride.
            </h2>
            <p className="text-[var(--muted)] leading-relaxed">
              S.S. Kharote Suvarnakar is a destination for heirloom-quality jewellery, combining
              artisanal techniques with modern precision. From daily wear to bridal couture, each
              creation narrates heritage, trust, and uncompromised purity.
            </p>
            <ul className="space-y-3 text-[var(--muted)]">
              {points.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[var(--gold)] shadow shadow-[rgba(200,169,81,0.6)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="flex gap-4">
              <a
                href="#contact"
                className="rounded-full border border-[var(--maroon)] px-5 py-3 text-[var(--maroon)] hover:bg-[var(--maroon)] hover:text-white transition"
              >
                Book an Appointment
              </a>
              <a
                href="https://wa.me/918888812345"
                className="rounded-full bg-[var(--gold)]/20 px-5 py-3 text-[var(--wood)] hover:bg-[var(--gold)]/30 transition"
              >
                Virtual Try-on
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative"
          >
            <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-[var(--gold)]/30 blur-3xl" />
            <div className="absolute -right-8 bottom-0 h-24 w-24 rounded-full bg-[var(--maroon)]/20 blur-3xl" />
            <div className="relative overflow-hidden rounded-3xl border border-[var(--maroon)]/15 bg-white shadow-2xl shadow-[rgba(62,39,35,0.25)]">
              <img
                src="unnamed.webp"
                alt="Craftsman working on jewellery"
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3e2723]/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-sm text-white/80">Our atelier</p>
                <p className="font-serif text-xl text-white">Handcrafted. Hallmarked. Heartfelt.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
