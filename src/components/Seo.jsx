import { Helmet } from 'react-helmet-async';
import { BUSINESS_INFO } from '../Data/siteContent';

function Seo({ title, description, keywords, path = '/', image = '/logo.png' }) {
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const canonical = `${origin}${path}`;
  const imageUrl = image.startsWith('http') ? image : `${origin}${image}`;

  const localBusinessJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'JewelryStore',
    name: BUSINESS_INFO.name,
    image: imageUrl,
    url: canonical,
    telephone: BUSINESS_INFO.phone,
    email: BUSINESS_INFO.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS_INFO.addressLine,
      addressLocality: BUSINESS_INFO.city,
      addressRegion: BUSINESS_INFO.state,
      postalCode: BUSINESS_INFO.pincode,
      addressCountry: BUSINESS_INFO.country,
    },
    areaServed: ['Akola', 'Maharashtra'],
    openingHours: BUSINESS_INFO.openingHours,
  };

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="robots" content="index, follow" />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:site_name" content={BUSINESS_INFO.name} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
      <link rel="canonical" href={canonical} />
      <script type="application/ld+json">{JSON.stringify(localBusinessJsonLd)}</script>
    </Helmet>
  );
}

export default Seo;
