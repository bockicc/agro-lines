import { Helmet } from 'react-helmet-async';
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from './constants';

export default function SEOHead({ title, description, ogImage }) {
  const pageTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} — ${SITE_TAGLINE}`;
  const pageDesc = description || SITE_TAGLINE;

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDesc} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDesc} />
      <meta property="og:url" content={SITE_URL} />
      {ogImage && <meta property="og:image" content={`${SITE_URL}${ogImage}`} />}
    </Helmet>
  );
}
