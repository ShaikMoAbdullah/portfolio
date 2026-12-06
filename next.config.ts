import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  async redirects() {
    return [
      { source: "/work/llm-evaluation", destination: "/work/partner-programs", permanent: true },
      { source: "/work/mahavistaar", destination: "/work/partner-programs", permanent: true },
      { source: "/work/task-lifecycle", destination: "/work/task-preview", permanent: true },
    ];
  },
};

export default nextConfig;
