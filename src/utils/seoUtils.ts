// SEO optimization utilities

export interface SEOStructuredData {
  context: string;
  type: string;
  name: string;
  description: string;
  url: string;
  logo: string;
  image: string;
  address: {
    type: string;
    addressLocality: string;
    addressCountry: string;
  };
  contactPoint: {
    type: string;
    telephone: string;
    contactType: string;
  };
  openingHours: string;
  priceRange: string;
}

export const generateStructuredData = (
  data: Partial<SEOStructuredData>
): string => {
  const defaultData: SEOStructuredData = {
    context: 'https://schema.org',
    type: 'LocalBusiness',
    name: '南丁妈妈月子中心',
    description: '专业的产后护理服务',
    url: 'https://nanding-mama.com',
    logo: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    image:
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    address: {
      type: 'PostalAddress',
      addressLocality: '中国',
      addressCountry: 'CN',
    },
    contactPoint: {
      type: 'ContactPoint',
      telephone: '17634116147',
      contactType: 'customer service',
    },
    openingHours: 'Mo-Su 00:00-23:59',
    priceRange: '¥¥¥',
  };

  const structuredData = { ...defaultData, ...data };
  return JSON.stringify(structuredData, null, 2);
};

export const generateBreadcrumbStructuredData = (
  breadcrumbs: Array<{ name: string; url: string }>
): string => {
  const breadcrumbData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  };

  return JSON.stringify(breadcrumbData, null, 2);
};

export const generateServiceStructuredData = (
  services: Array<{
    name: string;
    description: string;
    price: string;
    category: string;
  }>
): string => {
  const serviceData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: '产后护理服务',
    provider: {
      '@type': 'LocalBusiness',
      name: '南丁妈妈月子中心',
      url: 'https://nanding-mama.com',
    },
    areaServed: '中国',
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: 'https://nanding-mama.com/contact',
      serviceLocation: {
        '@type': 'Place',
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'CN',
        },
      },
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: '产后护理服务套餐',
      itemListElement: services.map(service => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.name,
          description: service.description,
          category: service.category,
        },
        price: service.price,
        priceCurrency: 'CNY',
      })),
    },
  };

  return JSON.stringify(serviceData, null, 2);
};

export const generateReviewStructuredData = (
  reviews: Array<{
    author: string;
    rating: number;
    content: string;
    date: string;
  }>
): string => {
  const reviewData = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: '南丁妈妈月子中心',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue:
        reviews.reduce((sum, review) => sum + review.rating, 0) /
        reviews.length,
      reviewCount: reviews.length,
    },
    review: reviews.map(review => ({
      '@type': 'Review',
      author: {
        '@type': 'Person',
        name: review.author,
      },
      datePublished: review.date,
      reviewRating: {
        '@type': 'Rating',
        ratingValue: review.rating,
        bestRating: '5',
      },
      reviewBody: review.content,
    })),
  };

  return JSON.stringify(reviewData, null, 2);
};

// URL optimization utilities
export const generateCanonicalUrl = (
  path: string,
  baseUrl: string = 'https://nanding-mama.com'
): string => {
  return `${baseUrl}${path}`;
};

export const generateSlug = (text: string): string => {
  return text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-');
};

// Meta tag optimization utilities
export const generateMetaTags = (options: {
  title: string;
  description: string;
  keywords?: string;
  url?: string;
  image?: string;
  type?: string;
  siteName?: string;
  locale?: string;
}) => {
  const {
    title,
    description,
    keywords = '',
    url = '',
    image = '',
    type = 'website',
    siteName = '南丁妈妈月子中心',
    locale = 'zh_CN',
  } = options;

  return {
    title: `${title} | ${siteName}`,
    description,
    keywords,
    og: {
      type,
      title: `${title} | ${siteName}`,
      description,
      image,
      url,
      siteName,
      locale,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${siteName}`,
      description,
      image,
    },
  };
};

// Performance optimization utilities
export const preloadCriticalResources = () => {
  const resources = [
    { href: '/favicon.ico', as: 'image', rel: 'preload' },
    { href: '/manifest.json', as: 'fetch', rel: 'preload' },
  ];

  resources.forEach(resource => {
    const link = document.createElement('link');
    Object.entries(resource).forEach(([key, value]) => {
      link.setAttribute(key, value);
    });
    document.head.appendChild(link);
  });
};

// Lazy loading utilities
export const setupLazyLoading = () => {
  if ('IntersectionObserver' in window) {
    const lazyElements = document.querySelectorAll(
      'img[data-src], iframe[data-src]'
    );

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const element = entry.target as HTMLElement;
            const src = element.getAttribute('data-src');
            if (src) {
              element.setAttribute('src', src);
              element.removeAttribute('data-src');
            }
            observer.unobserve(element);
          }
        });
      },
      {
        rootMargin: '50px',
      }
    );

    lazyElements.forEach(element => {
      observer.observe(element);
    });
  }
};

// Analytics and tracking utilities
export const trackPageView = (url: string, title: string) => {
  // This would integrate with Google Analytics, Baidu Analytics, etc.
  if (typeof window !== 'undefined') {
    // Example: gtag('config', 'GA_TRACKING_ID', { page_path: url });
    console.log(`Page view tracked: ${url} - ${title}`);
  }
};

export const trackEvent = (
  category: string,
  action: string,
  label?: string,
  value?: number
) => {
  if (typeof window !== 'undefined') {
    // Example: gtag('event', action, { event_category: category, event_label: label, value });
    console.log(`Event tracked: ${category} - ${action} - ${label} - ${value}`);
  }
};
