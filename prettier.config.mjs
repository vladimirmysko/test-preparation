/** @type {import("prettier").Config & import("@ianvs/prettier-plugin-sort-imports").PluginConfig & import("prettier-plugin-tailwindcss").PluginOptions} */
const prettierConfig = {
  plugins: [
    "@ianvs/prettier-plugin-sort-imports",
    // Must be loaded last.
    "prettier-plugin-tailwindcss",
  ],
  importOrder: [
    "<BUILTIN_MODULES>",
    "",
    "^(react|react-dom|next)(/.*)?$",
    "<THIRD_PARTY_MODULES>",
    "",
    "^@/(.*)$",
    "",
    "^[.]",
  ],
  importOrderTypeScriptVersion: "5.0.0",
  tailwindStylesheet: "./src/app/globals.css",
};

export default prettierConfig;
