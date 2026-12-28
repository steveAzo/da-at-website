/**
 * Site switches, read from environment variables when the site is built.
 * Both are OFF unless set to "true", so a fresh deployment is safe by default.
 * After changing one in Vercel, redeploy for it to take effect.
 *
 *  SITE_FORMS_OPEN=true  Show the Join and Contact forms. Turn on only once the
 *                        backend is hosted and data protection registration is done.
 *  SITE_INDEXABLE=true   Let search engines list the site. Turn on at official launch.
 */
export const flags = {
  formsOpen: process.env.SITE_FORMS_OPEN === "true",
  indexable: process.env.SITE_INDEXABLE === "true",
};
