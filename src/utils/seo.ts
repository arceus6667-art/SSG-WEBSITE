export interface SeoOptions {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  canonicalPath?: string;
}

export function updatePageSeo({
  title,
  description,
  ogTitle,
  ogDescription,
  canonicalPath,
}: SeoOptions) {
  // Update document title
  document.title = title;

  // Helper to set or create meta tag
  const setMetaTag = (attrName: 'name' | 'property', attrValue: string, content: string) => {
    let element = document.querySelector(`meta[${attrName}="${attrValue}"]`);
    if (!element) {
      element = document.createElement('meta');
      element.setAttribute(attrName, attrValue);
      document.head.appendChild(element);
    }
    element.setAttribute('content', content);
  };

  // Standard Meta Description
  setMetaTag('name', 'description', description);

  // OpenGraph Meta
  setMetaTag('property', 'og:title', ogTitle || title);
  setMetaTag('property', 'og:description', ogDescription || description);
  setMetaTag('property', 'og:type', 'website');

  // Twitter Cards
  setMetaTag('name', 'twitter:title', ogTitle || title);
  setMetaTag('name', 'twitter:description', ogDescription || description);

  // Canonical Link
  if (canonicalPath && typeof window !== 'undefined') {
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    const fullUrl = `${window.location.origin}${canonicalPath}`;
    linkCanonical.setAttribute('href', fullUrl);
  }
}
