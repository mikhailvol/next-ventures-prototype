import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import seoData from '../seoData.json';

type SeoEntry = { title?: string; description?: string; imageUrl?: string };
const data = seoData as Record<string, SeoEntry>;

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Sets per-route document title and meta tags on navigation, reading from
 * seoData.json keyed by pathname.
 */
export const SEO = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    const entry = data[pathname] ?? data['/'] ?? {};
    const origin = window.location.origin;
    const url = origin + pathname;
    if (entry.title) document.title = entry.title;
    setMeta('name', 'description', entry.description ?? '');
    setMeta('property', 'og:title', entry.title ?? '');
    setMeta('property', 'og:description', entry.description ?? '');
    setMeta('property', 'og:url', url);
    if (entry.imageUrl) setMeta('property', 'og:image', origin + entry.imageUrl);
    setCanonical(url);
  }, [pathname]);
  return null;
};
