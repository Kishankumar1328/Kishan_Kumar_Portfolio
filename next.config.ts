import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  async redirects() {
    return [
      {
        source: '/kishankumar-sureshkumar-resume.pdf',
        destination: '/resume/kishankumar-sureshkumar-resume.pdf',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
