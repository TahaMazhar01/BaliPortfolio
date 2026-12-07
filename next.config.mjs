const nextConfig = {
  reactStrictMode: false,
  experimental: { agentUpgrade: 'security' },
  async redirects() {
    const names = [
      "work",
      "expertise",
      "studio",
      "process",
      "contact",
      "project-pettycash",
      "project-blachecker",
      "project-voip",
      "project-qa",
      "project-hrms",
      "project-safequote",
      "project-schedio",
      "project-leadflow",
    ];
    return [
      { source: "/index.html", destination: "/", permanent: true },
      ...names.map((n) => ({
        source: `/${n}.html`,
        destination: `/${n}`,
        permanent: true,
      })),
    ];
  },
};
export default nextConfig;
