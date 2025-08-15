import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  author?: string;
  url?: string;
  image?: string;
  type?: string;
  siteName?: string;
  locale?: string;
  noIndex?: boolean;
  canonicalUrl?: string;
  structuredData?: Record<string, unknown>;
}

const SEO: React.FC<SEOProps> = ({
  title = '南丁妈妈月子中心 - 专业产后护理服务',
  description = '南丁妈妈月子中心提供专业的产后护理、月子餐、新生儿护理和产后康复服务。拥有经验丰富的医疗和护理团队，为妈妈和宝宝提供最专业的护理服务。',
  keywords = '月子中心,产后护理,月子餐,新生儿护理,产后康复,南丁妈妈,专业护理,母婴护理',
  author = '南丁妈妈月子中心',
  url = typeof window !== 'undefined' ? window.location.href : '',
  image = 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
  type = 'website',
  siteName = '南丁妈妈月子中心',
  locale = 'zh_CN',
  noIndex = false,
  canonicalUrl,
  structuredData,
}) => {
  const fullTitle = title.includes(siteName) ? title : `${title} | ${siteName}`;

  const baseStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: siteName,
    description: description,
    url: url,
    logo: image,
    image: image,
    address: {
      '@type': 'PostalAddress',
      addressLocality: '中国',
      addressCountry: 'CN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '17634116147',
      contactType: 'customer service',
    },
    openingHours: 'Mo-Su 00:00-23:59',
    priceRange: '¥¥¥',
    ...structuredData,
  };

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={author} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta
        name="robots"
        content={noIndex ? 'noindex, nofollow' : 'index, follow'}
      />
      <meta
        name="googlebot"
        content={noIndex ? 'noindex, nofollow' : 'index, follow'}
      />
      <meta
        name="baiduspider"
        content={noIndex ? 'noindex, nofollow' : 'index, follow'}
      />
      {/* Canonical URL */}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

      {/* Open Graph Tags */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:locale" content={locale} />

      {/* Twitter Card Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Additional SEO Meta Tags */}
      <meta name="theme-color" content="#667eea" />
      <meta name="msapplication-TileColor" content="#667eea" />

      {/* Language and Geographic Tags */}
      <meta httpEquiv="Content-Language" content="zh-CN" />
      <meta name="geo.region" content="CN" />

      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(baseStructuredData)}
      </script>

      {/* Favicon */}
      <link rel="icon" href="/favicon.ico" />
      <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      <link rel="manifest" href="/manifest.json" />
    </Helmet>
  );
};

export default SEO;
