const nextConfig = {
  reactStrictMode: false,
  async redirects() {
    const names = [
      "work",
      "expertise",
      "studio",
      "contact",
      "project-frontier",
      "project-hrms",
      "project-safequote",
      "project-schedio",
      "project-school",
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
