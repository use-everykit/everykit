import { type FC } from 'react';

import { SITE_URL } from '@/catalog';

interface Crumb {
  readonly name: string;
  readonly path: string;
}

interface PageHeadProps {
  /** Without the name of the site, which is added at the end. */
  readonly title: string;
  readonly description: string;
  readonly path: string;
  /** From the top down to this page. */
  readonly crumbs?: readonly Crumb[];
}

interface BreadcrumbItem {
  readonly '@type': 'ListItem';
  readonly position: number;
  readonly name: string;
  readonly item: string;
}

interface BreadcrumbList {
  readonly '@type': 'BreadcrumbList';
  readonly itemListElement: readonly BreadcrumbItem[];
}

const HOME: Crumb = { name: 'Everykit', path: '/' };

const SITE = { '@type': 'WebSite', name: 'Everykit', url: `${SITE_URL}/`, inLanguage: 'en' };

/** What search engines show above a result in place of the bare address. */
const breadcrumbs = (crumbs: readonly Crumb[]): BreadcrumbList => ({
  '@type': 'BreadcrumbList',
  itemListElement: [HOME, ...crumbs].map(({ name, path }, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name,
    item: SITE_URL + path,
  })),
});

const structuredData = ({ title, description, path, crumbs = [] }: PageHeadProps): string => {
  const article = {
    '@type': 'TechArticle',
    headline: title,
    description,
    url: SITE_URL + path,
    image: `${SITE_URL}/preview.png`,
    inLanguage: 'en',
    isPartOf: SITE,
  };
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': path === '/' ? [{ ...SITE, description }] : [article, breadcrumbs(crumbs)],
  });
};

/** React moves the title and the tags into the head of the page. */
const PageHead: FC<PageHeadProps> = (props) => {
  const { title, description, path } = props;
  const fullTitle = path === '/' ? title : `${title} | Everykit`;

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={path === '/' ? 'website' : 'article'} />
      <meta property="og:site_name" content="Everykit" />
      <meta property="og:locale" content="en_US" />
      <meta name="twitter:card" content="summary_large_image" />
      {SITE_URL !== '' && (
        <>
          <link rel="canonical" href={SITE_URL + path} />
          <meta property="og:url" content={SITE_URL + path} />
          <meta property="og:image" content={`${SITE_URL}/preview.png`} />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta
            property="og:image:alt"
            content="Everykit, UI components for React Native and Expo"
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: structuredData(props) }}
          />
        </>
      )}
    </>
  );
};

export { PageHead, type Crumb };
