process.env.NEXT_IGNORE_INCORRECT_LOCKFILE = "1";
process.env.NEXT_TELEMETRY_DISABLED = "1";

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    // Already validated with tsc
    ignoreBuildErrors: false,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
