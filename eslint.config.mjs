import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

eslintConfig.push({
  // custom rules
  rules: {
    "react-hooks/exhaustive-deps": "off", // untuk menghindari peringatan pada useEffect (dependency array)
    "react/jsx-key": "off", // untuk menghindari peringatan pada elemen list tanpa key
    "@typescript-eslint/no-explicit-any": "off", // untuk mengizinkan penggunaan tipe 'any' di TypeScript, karena kita menggunakan "midtrans" yang belum ada definisi tipenya
    "@typescript-eslint/no-unused-vars": "off", // untuk menghindari peringatan variabel yang tidak digunakan
  },
});

export default eslintConfig;
