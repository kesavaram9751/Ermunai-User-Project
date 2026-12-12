/*
 * Ermunai storefront design tokens.
 * Single source of truth for colours, fonts and spacing.
 *  - In a browser it sets window.tailwind.config (kept for any page that still uses the Tailwind CDN).
 *  - tailwind.home.config.js require()s it to build css/storefront.css (npm run build:css), used by every storefront page.
 */
(function (root) {
  var theme = {
    darkMode: "class",
    theme: {
      extend: {
        colors: {
          /* Brand */
          forest: "#1c3b1d",
          primary: "#2d5a27",
          "primary-container": "#23481f",
          "on-primary": "#ffffff",
          "on-primary-container": "#e8f0de",
          "primary-fixed": "#dbe8cf",
          "primary-fixed-dim": "#b9d1a6",
          "on-primary-fixed": "#10240f",
          "on-primary-fixed-variant": "#23481f",
          "inverse-primary": "#b9d1a6",
          "surface-tint": "#2d5a27",
          secondary: "#4d7a3c",
          "secondary-container": "#e3edd8",
          "on-secondary": "#ffffff",
          "on-secondary-container": "#23481f",
          "secondary-fixed": "#e3edd8",
          "secondary-fixed-dim": "#c4dab3",
          "on-secondary-fixed": "#10240f",
          "on-secondary-fixed-variant": "#2d5a27",
          "success-leaf": "#4d7a3c",
          accent: "#b5622e",
          "accent-soft": "#f6e7da",
          gold: "#c79a3b",
          tertiary: "#b5622e",
          "tertiary-container": "#8f4a20",
          "on-tertiary": "#ffffff",
          "on-tertiary-container": "#fbeee4",
          "tertiary-fixed": "#f6e7da",
          "tertiary-fixed-dim": "#e9c6ab",
          "on-tertiary-fixed": "#3a1a08",
          "on-tertiary-fixed-variant": "#8f4a20",
          "earth-dark": "#3b2a1e",

          /* Surfaces */
          cream: "#faf7f0",
          sage: "#eef3e7",
          background: "#faf7f0",
          surface: "#faf7f0",
          "surface-bright": "#faf7f0",
          "surface-cream": "#fffdf8",
          "surface-dim": "#e6e1d4",
          "surface-variant": "#ece7db",
          "surface-container-lowest": "#ffffff",
          "surface-container-low": "#f5f2ea",
          "surface-container": "#f0ece2",
          "surface-container-high": "#ebe6da",
          "surface-container-highest": "#e4ded0",
          "inverse-surface": "#2b3027",
          "inverse-on-surface": "#f3f1ea",

          /* Text & lines */
          "on-background": "#1f2a1c",
          "on-surface": "#1f2a1c",
          "on-surface-variant": "#5a6655",
          outline: "#8b9486",
          "outline-variant": "#e0dbcd",
          "glass-stroke": "rgba(45, 90, 39, 0.12)",

          /* Feedback */
          error: "#b3261e",
          "on-error": "#ffffff",
          "error-container": "#fbe3e1",
          "on-error-container": "#7a1410"
        },
        fontFamily: {
          sans: ['"Plus Jakarta Sans"', "Inter", "system-ui", "Arial", "sans-serif"],
          display: ['"Fraunces"', "Georgia", '"Times New Roman"', "serif"],
          serif: ['"Fraunces"', "Georgia", "serif"]
        },
        borderRadius: {
          DEFAULT: "0.375rem",
          lg: "0.625rem",
          xl: "0.875rem",
          "2xl": "1.125rem",
          "3xl": "1.5rem",
          full: "9999px"
        },
        spacing: {
          "margin-desktop": "64px",
          gutter: "28px",
          unit: "8px",
          "margin-mobile": "20px",
          "stack-md": "40px",
          "stack-lg": "88px",
          "container-max": "1280px"
        },
        boxShadow: {
          soft: "0 10px 30px -12px rgba(28, 59, 29, 0.18)",
          card: "0 1px 2px rgba(28, 59, 29, 0.06), 0 8px 24px -12px rgba(28, 59, 29, 0.16)",
          lift: "0 24px 48px -20px rgba(28, 59, 29, 0.28)"
        }
      }
    }
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = theme;
  } else if (root && root.tailwind) {
    root.tailwind.config = theme;
  }
})(typeof window !== "undefined" ? window : undefined);
