import { useEffect } from 'react';
import { siteConfig } from '../../constants/seo';

function upsertMeta(selector, attributes) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    document.head.appendChild(element);
  }

  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value);
  });
}

function upsertLink(selector, attributes) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('link');
    document.head.appendChild(element);
  }

  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value);
  });
}

function upsertScript(id, content) {
  let element = document.head.querySelector(`#${id}`);
  if (!element) {
    element = document.createElement('script');
    element.type = 'application/ld+json';
    element.id = id;
    document.head.appendChild(element);
  }

  element.textContent = JSON.stringify(content);
}

export function Seo({ title, description, path = '/', image, noindex = false, structuredData }) {
  useEffect(() => {
    const origin = window.location.origin;
    const pageTitle = title ? siteConfig.titleTemplate.replace('%s', title) : siteConfig.defaultTitle;
    const pageDescription = description || siteConfig.description;
    const canonicalUrl = new URL(path, origin).toString();
    const imageUrl = new URL(image || siteConfig.image, origin).toString();

    document.title = pageTitle;

    upsertMeta('meta[name="description"]', { name: 'description', content: pageDescription });
    upsertMeta('meta[name="robots"]', { name: 'robots', content: noindex ? 'noindex, nofollow' : 'index, follow' });
    upsertLink('link[rel="canonical"]', { rel: 'canonical', href: canonicalUrl });

    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: pageTitle });
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: pageDescription });
    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: siteConfig.type });
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: imageUrl });
    upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: siteConfig.name });
    upsertMeta('meta[property="og:locale"]', { property: 'og:locale', content: siteConfig.locale });

    upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' });
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: pageTitle });
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: pageDescription });
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: imageUrl });

    if (structuredData) {
      upsertScript('seo-structured-data', structuredData);
    } else {
      const script = document.head.querySelector('#seo-structured-data');
      if (script) script.remove();
    }
  }, [description, image, noindex, path, structuredData, title]);

  return null;
}
