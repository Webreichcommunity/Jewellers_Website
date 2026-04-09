import { motion } from 'framer-motion';
import { FaArrowRightLong } from 'react-icons/fa6';
import Seo from '../components/Seo';
import SectionHeader from '../components/SectionHeader';
import {
 BUSINESS_INFO,
 INVESTMENT_GUIDE,
 INVESTMENT_PRODUCTS,
 SEO_KEYWORDS,
 getProductInquiryLink,
} from '../data/siteContent';

const MotionArticle = motion.article;

function InvestmentsPage() {
 return (
 <>
 <Seo
 title={`Gold Coins and Gold Biscuits in Akola | ${BUSINESS_INFO.name}`}
 description={`Secure your future with BIS hallmark certified gold coins and gold biscuits from ${BUSINESS_INFO.name}, Akola.`}
 keywords={SEO_KEYWORDS.investments}
 path="/investments"
 />

 <div className="space-y-10">
 <section className="rounded-[2.4rem] border border-[#b98974] bg-gradient-to-br from-[#22120f] via-[#2d1b17] to-[#180d0b] p-5 text-[#f5e6d4] shadow-luxury sm:p-8">
 <SectionHeader
 kicker="Gold Investments"
 title="Invest in Certified Gold with Confidence"
 description="Choose hallmark-certified coins and biscuits with clear guidance on denomination, billing, and long-term value."
 light
 />

 <div className="grid gap-4 md:grid-cols-3">
 {INVESTMENT_GUIDE.map((item, index) => (
 <MotionArticle
 key={item.title}
 initial={{ opacity: 0, y: 14 }}
 whileInView={{ opacity: 1, y: 0 }}
 viewport={{ once: true }}
 transition={{ delay: index * 0.08 }}
 className="rounded-2xl border border-[#7f5e4b] bg-[#3a241f]/65 p-5"
 >
 <p className="text-xs uppercase tracking-[0.16em] text-[#d8bba0]">Step {index + 1}</p>
 <h3 className="mt-1 text-3xl text-[#f8ebd7]">{item.title}</h3>
 <p className="mt-2 text-sm leading-7 text-[#efd9c2]">{item.details}</p>
 </MotionArticle>
 ))}
 </div>
 </section>

 <section className="page-section bg-gradient-to-br from-[#fcf5ec]/70 via-[#f6e8d7]/72 to-[#f8ece0]/74">
 <SectionHeader
 kicker="Investment Products"
 title="Coins and Biscuits"
 description="Premium visuals, compact content, and direct inquiry options for fast decision-making."
 />

 <div className="grid gap-5 md:grid-cols-2">
 {INVESTMENT_PRODUCTS.map((item) => (
 <article key={item.name} className="overflow-hidden rounded-3xl border border-[#d5baa0] bg-white/80">
 <img src={item.image} alt={item.name} loading="lazy" className="h-64 w-full object-cover" />
 <div className="p-5">
 <h3 className=" text-4xl text-velvet-900">{item.name}</h3>
 <p className="mt-2 text-sm leading-7 text-velvet-700">{item.description}</p>
 <a
 href={getProductInquiryLink(item.name, 'Investments Page')}
 target="_blank"
 rel="noreferrer"
 className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7a2e2d] to-[#9d4d3d] px-5 py-2 text-sm font-semibold text-white"
 >
 Inquire on WhatsApp <FaArrowRightLong className="text-xs" />
 </a>
 </div>
 </article>
 ))}
 </div>
 </section>
 </div>
 </>
 );
}

export default InvestmentsPage;


