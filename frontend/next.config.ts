/** @type {import('next').NextConfig} */
const config = {
  env: {
    APOLLO_API_KEY: process.env.APOLLO_API_KEY,
  },
  experimental: {
    serverActions: true
  }
};

export default config;
