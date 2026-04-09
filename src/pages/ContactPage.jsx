import { useMemo, useState } from 'react';
import { FaArrowRightLong } from 'react-icons/fa6';
import Seo from '../components/Seo';
import SectionHeader from '../components/SectionHeader';
import { BUSINESS_INFO, SEO_KEYWORDS, WHATSAPP_BASE, getGeneralInquiryLink } from '../data/siteContent';

function ContactPage() {
 const [form, setForm] = useState({ name: '', phone: '', note: '' });

 const contactLink = useMemo(
 () =>
 getGeneralInquiryLink({
 name: form.name,
 phone: form.phone,
 note: form.note,
 source: 'Contact Page Form',
 }),
 [form],
 );

 const onChange = (event) => {
 const { name, value } = event.target;
 setForm((prev) => ({ ...prev, [name]: value }));
 };

 return (
 <>
 <Seo
 title={`Contact ${BUSINESS_INFO.name} | Akola`}
 description={`Visit ${BUSINESS_INFO.name} in Akola or connect on call and WhatsApp for jewellery enquiries and appointments.`}
 keywords={SEO_KEYWORDS.contact}
 path="/contact"
 />

 <div className="space-y-10">
 <section className="rounded-[2rem] border border-[#d6b892]/60 bg-gradient-to-br from-white/80 via-[#f8ecdc]/70 to-white/80 p-4 sm:p-6">
 <SectionHeader
 kicker="Contact"
 title="Plan Your Visit or Start an Instant Inquiry"
 description="Share your requirement and our team will connect with personalized guidance."
 />

 <div className="grid gap-5 lg:grid-cols-2">
 <article className="rounded-3xl border border-[#d8bda3] bg-white/80 p-5 sm:p-6">
 <h3 className=" text-4xl text-velvet-900">Inquiry Form</h3>
 <p className="mt-1 text-sm text-velvet-700">We convert this into a ready WhatsApp message for quick response.</p>

 <div className="mt-4 space-y-3">
 <input
 type="text"
 placeholder="Your name"
 name="name"
 value={form.name}
 onChange={onChange}
 className="w-full rounded-xl border border-[#cfb294] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#7a2e2d]"
 />
 <input
 type="tel"
 placeholder="Phone number"
 name="phone"
 value={form.phone}
 onChange={onChange}
 className="w-full rounded-xl border border-[#cfb294] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#7a2e2d]"
 />
 <textarea
 rows="4"
 placeholder="Your requirement"
 name="note"
 value={form.note}
 onChange={onChange}
 className="w-full rounded-xl border border-[#cfb294] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#7a2e2d]"
 />
 <a
 href={contactLink}
 target="_blank"
 rel="noreferrer"
 className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7a2e2d] to-[#9d4d3d] px-5 py-3 text-sm font-semibold text-white"
 >
 Send on WhatsApp <FaArrowRightLong className="text-xs" />
 </a>
 </div>

 <div className="mt-5 rounded-2xl border border-[#d9c0aa] bg-[#fffaf3] p-4 text-sm leading-7 text-velvet-700">
 <p>
 <strong>Phone:</strong> <a href={`tel:${BUSINESS_INFO.phone}`}>{BUSINESS_INFO.phone}</a>
 </p>
 <p>
 <strong>Email:</strong> <a href={`mailto:${BUSINESS_INFO.email}`}>{BUSINESS_INFO.email}</a>
 </p>
 <p>
 <strong>WhatsApp:</strong>{' '}
 <a href={WHATSAPP_BASE} target="_blank" rel="noreferrer" className="text-[#7a2e2d] hover:underline">
 Chat Now
 </a>
 </p>
 <p>
 <strong>Address:</strong> {BUSINESS_INFO.addressLine}
 </p>
 <p>
 <strong>Hours:</strong> {BUSINESS_INFO.openingHours}
 </p>
 </div>
 </article>

 <article className="relative overflow-hidden rounded-3xl border border-[#d8bda3] bg-white/80">
 <img
 src="https://images.pexels.com/photos/16853521/pexels-photo-16853521.jpeg"
 alt="Luxury jewellery display"
 className="h-full min-h-[420px] w-full object-cover"
 />
 <div className="absolute inset-0 bg-gradient-to-t from-[#1f120f]/80 via-transparent to-transparent" />
 <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/35 bg-white/20 p-4 text-[#fff2df] backdrop-blur">
 <p className="text-xs uppercase tracking-[0.18em]">Visit Our Showroom</p>
 <h4 className=" text-4xl">Premium Guidance In Person</h4>
 </div>
 </article>
 </div>
 </section>

 <section className="overflow-hidden rounded-3xl border border-[#d8bda3] bg-white/80 p-2 shadow-panel">
 <iframe
 title={`${BUSINESS_INFO.name} Akola Map`}
 src="https://www.google.com/maps?q=Gandhi%20Road%2C%20Akola%2C%20Maharashtra&output=embed"
 loading="lazy"
 referrerPolicy="no-referrer-when-downgrade"
 className="h-[380px] w-full rounded-2xl border-0"
 />
 </section>
 </div>
 </>
 );
}

export default ContactPage;


