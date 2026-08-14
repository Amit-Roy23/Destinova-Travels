import React, { useEffect } from 'react';

interface SEOHeadProps {
  title?: string;
  description?: string;
}

export const SEOHead: React.FC<SEOHeadProps> = ({
  title = 'Destinova Travels - Explore Premier Tour Packages & Global Escapes',
  description = 'Book luxury domestic and international tour packages with Destinova Travels. Custom itineraries, hassle-free booking, and 24/7 expert travel guidance.',
}) => {
  useEffect(() => {
    document.title = title.includes('Destinova') ? title : `${title} | Destinova Travels`;

    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', description);
  }, [title, description]);

  return null;
};
