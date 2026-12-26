import core from "eslint-config-next/core-web-vitals";
import ts from "eslint-config-next/typescript";
const config = [
  ...core,
  ...ts,
  { ignores: [".next/**", "checks/**", "next-env.d.ts", "test-results/**"] },
  { rules: { "@next/next/no-html-link-for-pages": "off" } },
];
export default config;
