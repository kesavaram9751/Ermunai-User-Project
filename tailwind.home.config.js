const theme = require("./js/tailwind-theme.js");

module.exports = {
  ...theme,
  content: ["./*.html", "./js/ermunai-components.js", "./js/storefront-*.js", "./seo-storefront.js"],
  plugins: [require("@tailwindcss/forms"), require("@tailwindcss/container-queries")]
};
