import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/_next/', '/_static/'],
    },
    sitemap: 'https://mebelproecte.onrender.com/sitemap.xml',
  };
}