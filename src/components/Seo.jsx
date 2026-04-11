import { Helmet } from 'react-helmet-async';
import { BUSINESS_INFO } from '../data/siteContent';

function Seo({ title, description, keywords, path = '/', image = '/logo.png' }) {
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const baseUrl = (BUSINESS_INFO.siteUrl || origin).replace(/\/$/, '');
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const canonical = `${baseUrl}${normalizedPath}`;
  const imageUrl = image.startsWith('http') ? image : `${baseUrl}${image}`;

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

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: BUSINESS_INFO.name,
    url: baseUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${baseUrl}/?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  const webpageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    url: canonical,
    inLanguage: 'en-IN',
    isPartOf: {
      '@type': 'WebSite',
      name: BUSINESS_INFO.name,
      url: baseUrl,
    },
  };

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="robots" content="index, follow" />
      <meta name="author" content={BUSINESS_INFO.name} />
      <meta name="geo.region" content="IN-MH" />
      <meta name="geo.placename" content="Akola" />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:site_name" content={BUSINESS_INFO.name} />
      <meta property="og:locale" content="en_IN" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
      <link rel="canonical" href={canonical} />
      <script type="application/ld+json">{JSON.stringify(localBusinessJsonLd)}</script>
      <script type="application/ld+json">{JSON.stringify(websiteJsonLd)}</script>
      <script type="application/ld+json">{JSON.stringify(webpageJsonLd)}</script>
    </Helmet>
  );
}

export default Seo;
