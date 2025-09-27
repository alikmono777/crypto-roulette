/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  headers: async () => [
    {
      source: "/(.*)",
      headers: [
        { key: "X-Frame-Options", value: "ALLOWALL" } // нужно для встраивания в Telegram webview
      ]
    }
  ]
};
module.exports = nextConfig;
