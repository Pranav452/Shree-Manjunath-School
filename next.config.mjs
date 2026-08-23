/** @type {import('next').NextConfig} */
const nextConfig = {
  // `eslint.ignoreDuringBuilds` was removed in Next.js 16 — linting is no
  // longer wired into `next build` at all, so there's nothing to ignore.
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
