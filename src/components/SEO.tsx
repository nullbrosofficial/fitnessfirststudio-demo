import { useEffect } from 'react';
import { businessConfig } from '../data/business';

interface SEOProps {
  title: string;
  description: string;
  includeLocalBusinessSchema?: boolean;
}

export function SEO({
  title,
  description,
  includeLocalBusinessSchema = false,
}: SEOProps) {
  useEffect(() => {
    document.title = title;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);

    const scriptId = 'ffs-local-business-schema';
    const existingScript = document.getElementById(scriptId);

    if (includeLocalBusinessSchema) {
      const schema = {
        '@context': 'https://schema.org',
        '@type': 'ExerciseGym',
        name: businessConfig.name,
        description: businessConfig.positioning,
        telephone: businessConfig.phoneDisplay,
        address: {
          '@type': 'PostalAddress',
          streetAddress: `${businessConfig.address.doorNo}, ${businessConfig.address.floor}, ${businessConfig.address.street}, ${businessConfig.address.landmark}`,
          addressLocality: businessConfig.address.area,
          addressRegion: businessConfig.address.state,
          postalCode: businessConfig.address.pincode,
          addressCountry: 'IN',
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.7',
          reviewCount: businessConfig.reviewCount,
        },
        hasMap: businessConfig.googleMapsUrl,
      };

      if (existingScript) {
        existingScript.textContent = JSON.stringify(schema);
      } else {
        const script = document.createElement('script');
        script.id = scriptId;
        script.type = 'application/ld+json';
        script.textContent = JSON.stringify(schema);
        document.head.appendChild(script);
      }
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [title, description, includeLocalBusinessSchema]);

  return null;
}
