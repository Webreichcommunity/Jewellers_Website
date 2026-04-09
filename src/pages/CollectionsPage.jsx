import { motion } from 'framer-motion';
import { FaArrowRightLong } from 'react-icons/fa6';
import Seo from '../Components/Seo';
import SectionHeader from '../Components/SectionHeader';
import { BUSINESS_INFO, CATEGORY_COLLECTIONS, SEO_KEYWORDS, getProductInquiryLink } from '../Data/siteContent';

const MotionArticle = motion.article;

function CollectionsPage() {
 return (
 <>
 <Seo
 title={`Wedding, Gold and Diamond Jewellery in Akola | ${BUSINESS_INFO.name}`}
 description={`Explore 5 premium category collections with curated products at ${BUSINESS_INFO.name} in Akola.`}
 keywords={SEO_KEYWORDS.collections}
 path="/collections"
 />

 <section className="rounded-[2rem] border border-[#d6b892]/60 bg-gradient-to-br from-white/80 via-[#f8ecdc]/70 to-white/80 p-4 sm:p-6">
 <SectionHeader
 kicker="Collections"
 title="Category-Wise Product Gallery"
 description="A refined and balanced grid that keeps product focus high without heavy nested boxes."
 />

 <div className="space-y-6">
 {CATEGORY_COLLECTIONS.map((category, categoryIndex) => (
 <MotionArticle
 key={category.name}
 initial={{ opacity: 0, y: 16 }}
 whileInView={{ opacity: 1, y: 0 }}
 viewport={{ once: true }}
 transition={{ delay: categoryIndex * 0.05 }}
 className="overflow-hidden rounded-[2rem] border border-[#d4b99f] bg-white/70"
 >
 <div className="grid gap-5 p-5 lg:grid-cols-[1.1fr_1fr] lg:items-end">
 <img src={category.coverImage} alt={category.name} loading="lazy" className="h-64 w-full rounded-2xl object-cover sm:h-72" />
 <div>
 <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a2e2d]">Category</p>
 <h3 className=" text-4xl text-velvet-900">{category.name}</h3>
 <p className="mt-2 text-sm leading-7 text-velvet-700">{category.description}</p>
 </div>
 </div>

 <div className="grid gap-3 px-5 pb-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
 {category.products.map((product) => (
 <article key={product.name} className="overflow-hidden rounded-2xl border border-[#dcc6b2] bg-[#fffaf4]">
 <img src={product.image} alt={product.name} loading="lazy" className="h-44 w-full object-cover" />
 <div className="p-3">
 <h4 className=" text-2xl text-velvet-900">{product.name}</h4>
 <a
 href={getProductInquiryLink(product.name, `Collections - ${category.name}`)}
 target="_blank"
 rel="noreferrer"
 className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-[#7a2e2d] hover:underline"
 >
 WhatsApp Inquiry <FaArrowRightLong className="text-xs" />
 </a>
 </div>
 </article>
 ))}
 </div>
 </MotionArticle>
 ))}
 </div>
 </section>
 </>
 );
}

export default CollectionsPage;


