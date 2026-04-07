import { motion } from 'framer-motion';
import { FaPhoneAlt, FaWhatsapp, FaMapMarkerAlt, FaEnvelope } from 'react-icons/fa';

const contactDetails = [
  { icon: FaPhoneAlt, label: 'Call', value: '+91 88888 12345', href: 'tel:+918888812345' },
  { icon: FaWhatsapp, label: 'WhatsApp', value: '+91 88888 12345', href: 'https://wa.me/918888812345' },
  { icon: FaMapMarkerAlt, label: 'Visit us', value: 'Gandhi Road, Akola, Maharashtra 444001' },
  { icon: FaEnvelope, label: 'Mail', value: 'care@sskharote.com' },
];

function Contact() {
  return (
    <section
      id="contact"
      className="py-20 bg-beige text-[var(--text)]"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em]" style={{ color: 'var(--maroon)' }}>
              Contact
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[var(--wood)]">Let's design your next heirloom</h2>
            <p className="text-[var(--muted)] max-w-xl">
              Walk in, schedule a private consultation, or message us on WhatsApp for quick assistance.
            </p>
          </div>
          <div className="flex gap-3">
            <a
              href="tel:+918888812345"
              className="rounded-full border border-[var(--maroon)] px-5 py-3 text-[var(--maroon)] hover:bg-[var(--maroon)] hover:text-white transition"
            >
              Call now
            </a>
            <a
              href="https://wa.me/918888812345"
              className="rounded-full bg-[var(--maroon)] px-5 py-3 text-white font-semibold shadow-lg shadow-[rgba(62,39,35,0.35)] hover:shadow-[rgba(128,0,0,0.45)] transition"
            >
              WhatsApp now
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl border border-[var(--maroon)]/15 bg-white p-6 shadow-xl shadow-[rgba(62,39,35,0.18)]"
            >
              <form
                className="space-y-4"
                onSubmit={(e) => e.preventDefault()}
              >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm text-[var(--muted)]">Name</label>
                  <input
                    type="text"
                    placeholder="Full name"
                    className="mt-2 w-full rounded-xl border border-[var(--maroon)]/30 bg-[rgba(128,0,0,0.05)] px-4 py-3 text-[var(--wood)] placeholder:text-[var(--muted)] focus:border-[var(--maroon)] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-sm text-[var(--muted)]">Phone</label>
                  <input
                    type="tel"
                    placeholder="+91"
                    className="mt-2 w-full rounded-xl border border-[var(--maroon)]/30 bg-[rgba(128,0,0,0.05)] px-4 py-3 text-[var(--wood)] placeholder:text-[var(--muted)] focus:border-[var(--maroon)] focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm text-[var(--muted)]">Message</label>
                <textarea
                  rows="4"
                  placeholder="Tell us about the occasion or piece you're seeking."
                  className="mt-2 w-full rounded-xl border border-[var(--maroon)]/30 bg-[rgba(128,0,0,0.05)] px-4 py-3 text-[var(--wood)] placeholder:text-[var(--muted)] focus:border-[var(--maroon)] focus:outline-none"
                />
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="rounded-full bg-[var(--maroon)] px-6 py-3 text-white font-semibold shadow-lg shadow-[rgba(62,39,35,0.35)] hover:shadow-[rgba(128,0,0,0.45)] transition"
                >
                  Send message
                </button>
                <a
                  href="https://wa.me/918888812345"
                  className="rounded-full border border-[var(--maroon)] px-6 py-3 text-[var(--maroon)] hover:bg-[var(--maroon)] hover:text-white transition"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </form>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {contactDetails.map((item) => {
                const Icon = item.icon;
                const content = (
                  <div className="flex items-start gap-3">
                    <div className="mt-1 rounded-full bg-[var(--maroon)]/10 p-2 text-[var(--maroon)]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm text-[var(--muted)]">{item.label}</p>
                      <p className="font-semibold text-[var(--wood)]">{item.value}</p>
                    </div>
                  </div>
                );
                return item.href ? (
                  <a key={item.label} href={item.href} className="hover:text-[var(--maroon)] transition">
                    {content}
                  </a>
                ) : (
                  <div key={item.label}>{content}</div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="overflow-hidden rounded-3xl border border-[var(--maroon)]/15 shadow-2xl shadow-[rgba(62,39,35,0.25)]"
          >
            <iframe
              title="S.S. Kharote Suvarnakar - Gandhi Road, Akola"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.0!2d77.008!3d20.700!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0:0x0!2zMjDCsDQyJzAwLjAiTiA3N8KwMDAnMjguOCJF!5e0!3m2!1sen!2sin!4v1638360000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="min-h-[340px] w-full"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
