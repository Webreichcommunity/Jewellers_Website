import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowRightLong } from 'react-icons/fa6';
import Seo from '../components/Seo';
import SectionHeader from '../components/SectionHeader';
import { BUSINESS_INFO, FOUNDERS, KHAROTE_REALTY, SEO_KEYWORDS, SHOP_IMAGES, TEAM_MEMBERS } from '../data/siteContent';

const MotionDiv = motion.div;

function AboutPage() {
  const [expandedFounders, setExpandedFounders] = useState({});

  const toggleFounder = (founderName) => {
    setExpandedFounders((prev) => ({ ...prev, [founderName]: !prev[founderName] }));
  };

  return (
    <>
      <Seo
        title={`About Founders and Directors | ${BUSINESS_INFO.name} Akola`}
        description={`Meet the founders and directors of ${BUSINESS_INFO.name} in Akola and learn about our values, experience, and business legacy.`}
        keywords={SEO_KEYWORDS.about}
        path="/about"
      />

      <div className="space-y-12">
        <section className="rounded-[2rem] border border-[#d6b892]/60 bg-gradient-to-br from-white/80 via-[#f8ecdc]/70 to-white/80 p-4 sm:p-6">
          <SectionHeader
            kicker="About Us"
            title={`The Legacy of ${BUSINESS_INFO.name}`}
            description="A family-led jewellery house built on trust, hallmark purity, and personal guidance across generations."
          />

          <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
            <MotionDiv
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="overflow-hidden rounded-3xl border border-[#d6baa1] bg-white/85"
            >
              <img src={FOUNDERS[0].image} alt={FOUNDERS[0].name} loading="lazy" className="h-auto w-full object-cover" />
              <div className="p-5 sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a2e2d]">{FOUNDERS[0].role}</p>
                <h2 className="mt-1 text-4xl text-velvet-900">{FOUNDERS[0].name}</h2>
                <p className="mt-3 text-sm leading-7 text-velvet-700">{FOUNDERS[0].shortDescription}</p>
              </div>
            </MotionDiv>

            <article className="rounded-3xl border border-[#d6baa1] bg-white/75 p-5 sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a2e2d]">What Defines Us</p>
              <h3 className="mt-2 text-4xl text-velvet-900">Heritage, Craft, and Clear Guidance</h3>
              <p className="mt-3 text-sm leading-7 text-velvet-700">
                We help families choose jewellery for weddings, gifting, and long-term value with complete transparency on purity, making, and care.
              </p>
              <img src={SHOP_IMAGES[0]} alt="S S Kharote showroom" className="mt-4 h-52 w-full rounded-2xl object-cover" />
              <Link
                to="/contact"
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#7a2e2d] px-5 py-2 text-sm font-semibold text-[#7a2e2d] transition hover:bg-[#7a2e2d] hover:text-white"
              >
                Book Consultation <FaArrowRightLong className="text-xs" />
              </Link>
            </article>
          </div>
        </section>

        <section className="page-section bg-gradient-to-br from-[#fbf4ea]/78 via-[#f4e4ce]/78 to-[#f8ede0]/80">
          <SectionHeader
            kicker="Founders"
            title="Directors and Founders Leadership"
            description="Read quick highlights first and open complete profile details with one click."
          />

          <div className="grid gap-5 md:grid-cols-2">
            {FOUNDERS.map((founder, index) => {
              const isExpanded = Boolean(expandedFounders[founder.name]);

              return (
                <MotionDiv
                  key={founder.name}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="overflow-hidden rounded-3xl border border-[#dcc4ae] bg-white/80"
                >
                  <img src={founder.image} alt={founder.name} loading="lazy" className="h-auto w-full object-cover" />
                  <div className="p-4 sm:p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a2e2d]">{founder.role}</p>
                    <h3 className="mt-1 text-3xl text-velvet-900">{founder.name}</h3>
                    <p className="mt-2 text-sm leading-7 text-velvet-700">{founder.shortDescription}</p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {founder.highlights.map((point) => (
                        <span key={point} className="rounded-full border border-[#d5b99f] bg-[#fff8ef] px-3 py-1 text-xs font-medium text-[#6f352d]">
                          {point}
                        </span>
                      ))}
                    </div>

                    {isExpanded ? <p className="mt-3 text-sm leading-7 text-velvet-700">{founder.detailedDescription}</p> : null}

                    <button
                      type="button"
                      onClick={() => toggleFounder(founder.name)}
                      className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#7a2e2d] px-4 py-2 text-sm font-semibold text-[#7a2e2d] transition hover:bg-[#7a2e2d] hover:text-white"
                    >
                      {isExpanded ? 'Show Less' : 'Read More'} <FaArrowRightLong className="text-xs" />
                    </button>
                  </div>
                </MotionDiv>
              );
            })}
          </div>
        </section>

        <section className="page-section bg-gradient-to-br from-[#fbf4ea]/78 via-[#f4e4ce]/78 to-[#f8ede0]/80">
          <SectionHeader
            kicker="Leadership Team"
            title="Directors"
            description="Meet the next-generation leadership team of S S Kharote Suvarnakar PVT LTD."
          />

          <div className="grid gap-5 md:grid-cols-3">
            {TEAM_MEMBERS.map((member, index) => (
              <MotionDiv
                key={member.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="overflow-hidden rounded-3xl border border-[#dcc4ae] bg-white/75"
              >
                <img src={member.image} alt={member.name} loading="lazy" className="h-auto w-full object-cover" />
                <div className="p-4">
                  <h3 className="text-3xl text-velvet-900">{member.name}</h3>
                  <p className="text-sm font-semibold text-[#7a2e2d]">{member.role}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <span className="rounded-full border border-[#d5b99f] bg-[#fff8ef] px-3 py-1 text-xs font-medium text-[#6f352d]">
                      Experience: {member.experience}
                    </span>
                    <span className="rounded-full border border-[#d5b99f] bg-[#fff8ef] px-3 py-1 text-xs font-medium text-[#6f352d]">
                      Education: {member.education}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-velvet-700">{member.description}</p>
                </div>
              </MotionDiv>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] border border-[#d6b892]/60 bg-gradient-to-br from-white/80 via-[#f8ecdc]/70 to-white/80 p-4 sm:p-6">
          <MotionDiv initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <SectionHeader
              kicker="Also Managed By Us"
              title={KHAROTE_REALTY.name}
              description={KHAROTE_REALTY.description}
            />

            <div className="grid gap-3 sm:grid-cols-3">
              {KHAROTE_REALTY.services.map((service, index) => (
                <MotionDiv
                  key={service}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="rounded-2xl border border-[#d6bfa8] bg-white/80 p-4 text-sm font-medium text-velvet-800"
                >
                  {service}
                </MotionDiv>
              ))}
            </div>
          </MotionDiv>
        </section>

        <section className="rounded-[2.3rem] border border-[#b98974] bg-gradient-to-br from-[#2d1b17] via-[#2a1814] to-[#1f110f] p-5 text-[#f5e6d4] shadow-luxury sm:p-8">
          <SectionHeader
            kicker="Signature Film"
            title="Our Showroom Story"
            description="A cinematic look into the experience, craftsmanship, and legacy of our jewellery house."
            light
          />

          <div className="relative w-full overflow-hidden rounded-3xl border border-[#815e4b] shadow-2xl aspect-video">
            <iframe
              src="https://www.youtube.com/embed/H_mOkWhvtu0?autoplay=1&mute=1&controls=1&rel=0&playsinline=1"
              title="S S Kharote Showroom Story"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              className="absolute top-0 left-0 w-full h-full border-0"
            />

            {/* Overlay gradient */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#271512]/70 via-transparent to-transparent" />
          </div>
        </section>
      </div>
    </>
  );
}

export default AboutPage;

