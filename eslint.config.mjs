import nextConfig from "eslint-config-next";

const config = [
  {
    files: ["**/*.{js,mjs,cjs,ts,jsx,tsx}"],
  },
  ...nextConfig,
  {
    ignores: [".next/**", "node_modules/**"],
  },
];

export default config;

