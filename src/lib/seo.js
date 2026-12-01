export const siteUrl = 'https://robinm.online';

export const siteTitle = 'Robin Mahato | Full-Stack Developer';

export const siteDescription =
  'Robin Mahato is a Newcastle-based full-stack developer and final-year IT student. Explore his work in web engineering, AWS cloud deployments and Python machine learning.';

export const defaultMetadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: 'website',
    url: siteUrl,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Robin Mahato developer portfolio preview',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};
