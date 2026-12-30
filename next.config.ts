import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  async redirects() {
    return [
      { source: "/work/llm-evaluation", destination: "/#work", permanent: false },
      { source: "/work/mahavistaar", destination: "/#work", permanent: false },
      { source: "/work/partner-programs", destination: "/#work", permanent: false },
      { source: "/work/platform-by-karya", destination: "/#work", permanent: false },
      { source: "/work/task-lifecycle", destination: "/work/task-preview", permanent: true },
    ];
  },
};

export default nextConfig;
