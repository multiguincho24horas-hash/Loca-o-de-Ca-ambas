import { useEffect } from 'react';
import { COMPANY_INFO } from '../config/siteConfig';

interface PageHeadProps {
  title: string;
  description: string;
  path?: string;
}

export function PageHead({ title, description, path = '/' }: PageHeadProps) {
  useEffect(() => {
    document.title = title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }

    if (COMPANY_INFO.canonicalDomain) {
      const cleanDomain = COMPANY_INFO.canonicalDomain.replace(/\/+$/, '');
      const canonicalHref = `${cleanDomain}${path}`;
      let canonicalLink = document.querySelector('link[rel="canonical"]');
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute('href', canonicalHref);
    }
  }, [title, description, path]);

  return null;
}
