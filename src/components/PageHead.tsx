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

    const baseDomain = (COMPANY_INFO.canonicalDomain || window.location.origin).replace(/\/+$/, '');
    const canonicalHref = `${baseDomain}${path}`;

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalHref);

    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute('content', canonicalHref);
  }, [title, description, path]);

  return null;
}
