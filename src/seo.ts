// Absolute base URL used for canonical/OG URLs (must be absolute for scrapers).
// Update this once the production domain is known.
export const siteUrl = "https://aodstores.com";
export const ogImageUrl = `${siteUrl}/og-image.jpg`;

export const seoConfig = {
  meta: [
    {
      charSet: "utf-8",
    },
    {
      name: "viewport",
      content: "width=device-width, initial-scale=1",
    },
    {
      title: "AOD Stores",
    },
    {
      name: "color-scheme",
      content: "light dark",
    },
    {
      name: "description",
      content:
        "AOD Stores - The premier destination for quality housewares and home essentials.",
    },
    {
      name: "keywords",
      content:
        "housewares, home goods, kitchen & dining, furniture, bedding, home decor, AOD Stores",
    },
    {
      property: "og:title",
      content: "AOD Stores",
    },
    {
      property: "og:description",
      content: "Discover quality housewares and home essentials at AOD Stores",
    },
    {
      property: "og:type",
      content: "website",
    },
    {
      property: "og:site_name",
      content: "AOD Stores",
    },
    {
      property: "og:url",
      content: siteUrl,
    },
    {
      property: "og:image",
      content: ogImageUrl,
    },
    {
      property: "og:image:width",
      content: "1200",
    },
    {
      property: "og:image:height",
      content: "630",
    },
    {
      property: "og:image:alt",
      content: "AOD Stores — quality housewares for every room",
    },
    {
      name: "twitter:card",
      content: "summary_large_image",
    },
    {
      name: "twitter:title",
      content: "AOD Stores",
    },
    {
      name: "twitter:description",
      content: "Discover quality housewares and home essentials at AOD Stores",
    },
    {
      name: "twitter:image",
      content: ogImageUrl,
    },
  ],

  // Only /favicon.svg exists in public/ today; add PNG/ICO/apple-touch
  // variants here once those assets are generated (dead links hurt SEO).
  faviconLinks: [
    {
      rel: "icon",
      type: "image/svg+xml",
      href: "/favicon.svg",
    },
    {
      rel: "shortcut icon",
      href: "/favicon.svg",
    },
  ],
};

// Type for page metadata options
export interface PageMetaOptions {
  title?: string;
  description?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogUrl?: string;
  keywords?: string;
  canonical?: string;
  twitterCard?: "summary" | "summary_large_image" | "app" | "player";
  twitterSite?: string;
  twitterCreator?: string;
  robots?: string;
}

// Utility function to create head metadata for individual pages
export function createPageMeta(options: PageMetaOptions = {}) {
  const {
    title = "AOD Stores",
    description = "AOD Stores - The premier destination for quality housewares and home essentials.",
    ogTitle = title,
    ogDescription = description,
    ogImage = ogImageUrl,
    ogUrl = siteUrl,
    keywords,
    canonical,
    twitterCard = "summary_large_image",
    twitterSite,
    twitterCreator,
    robots,
  } = options;

  return {
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title,
      },
      {
        name: "color-scheme",
        content: "light dark",
      },
      {
        name: "description",
        content: description,
      },
      ...(keywords
        ? [
            {
              name: "keywords",
              content: keywords,
            },
          ]
        : []),
      ...(robots
        ? [
            {
              name: "robots",
              content: robots,
            },
          ]
        : []),
      {
        property: "og:title",
        content: ogTitle,
      },
      {
        property: "og:description",
        content: ogDescription,
      },
      {
        property: "og:type",
        content: "website",
      },
      ...(ogImage
        ? [
            {
              property: "og:image",
              content: ogImage,
            },
            {
              property: "og:image:width",
              content: "1200",
            },
            {
              property: "og:image:height",
              content: "630",
            },
            {
              property: "og:image:alt",
              content: "AOD Stores — quality housewares for every room",
            },
          ]
        : []),
      ...(ogUrl
        ? [
            {
              property: "og:url",
              content: ogUrl,
            },
          ]
        : []),
      {
        name: "twitter:card",
        content: twitterCard,
      },
      {
        name: "twitter:title",
        content: ogTitle,
      },
      {
        name: "twitter:description",
        content: ogDescription,
      },
      ...(ogImage
        ? [
            {
              name: "twitter:image",
              content: ogImage,
            },
          ]
        : []),
      ...(twitterSite
        ? [
            {
              name: "twitter:site",
              content: twitterSite,
            },
          ]
        : []),
      ...(twitterCreator
        ? [
            {
              name: "twitter:creator",
              content: twitterCreator,
            },
          ]
        : []),
    ],
    links: [
      ...seoConfig.faviconLinks,
      ...(canonical
        ? [
            {
              rel: "canonical",
              href: canonical,
            },
          ]
        : []),
    ],
  };
}
