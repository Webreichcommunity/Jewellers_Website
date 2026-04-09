import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowRightLong } from 'react-icons/fa6';
import Seo from '../Components/Seo';
import SectionHeader from '../Components/SectionHeader';
import { BUSINESS_INFO, FOUNDERS, SEO_KEYWORDS, SHOP_IMAGES, TEAM_MEMBERS } from '../Data/siteContent';

const MotionDiv = motion.div;

function AboutPage() {
  return (
    <>
      <Seo
        title={`About ${BUSINESS_INFO.name} | Trusted Jeweller in Akola`}
        description={`Learn about founders, team, hallmark values, and showroom legacy of ${BUSINESS_INFO.name} in Akola, Maharashtra.`}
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
              <img src={FOUNDERS[0].image} alt={FOUNDERS[0].name} loading="lazy" className="h-80 w-full object-cover" />
              <div className="p-5 sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a2e2d]">{FOUNDERS[0].role}</p>
                <h2 className="mt-1 text-4xl text-velvet-900">{FOUNDERS[0].name}</h2>
                <p className="mt-3 text-sm leading-7 text-velvet-700">{FOUNDERS[0].description}</p>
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
            kicker="Leadership Team"
            title="Founder and Three Key Members"
            description="Meet the people who shape client experience, operations, and collection direction."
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
                <img src={member.image} alt={member.name} loading="lazy" className="h-56 w-full object-cover" />
                <div className="p-4">
                  <h3 className=" text-3xl text-velvet-900">{member.name}</h3>
                  <p className="text-sm font-semibold text-[#7a2e2d]">{member.role}</p>
                  <p className="mt-2 text-sm leading-6 text-velvet-700">{member.description}</p>
                </div>
              </MotionDiv>
            ))}
          </div>
        </section>

        <section className="rounded-[2.3rem] border border-[#b98974] bg-gradient-to-br from-[#2d1b17] via-[#2a1814] to-[#1f110f] p-5 text-[#f5e6d4] shadow-luxury sm:p-8">
          <SectionHeader
            kicker="Signature Film"
            title="Our Showroom Story"
            description="A cinematic look into the experience, craftsmanship, and legacy of our jewellery house."
            light
          />

          {/* <div className="relative overflow-hidden rounded-3xl border border-[#815e4b] shadow-2xl">
            <iframe
              width="560"
              height="315"
              src="https://www.youtube.com/embed/H_mOkWhvtu0?controls=1&rel=0"
              title="S S Kharote Showroom Story"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="h-[260px] w-full border-0 sm:h-[360px] lg:h-[520px]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#271512]/75 via-transparent to-transparent" />
          </div> */}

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


