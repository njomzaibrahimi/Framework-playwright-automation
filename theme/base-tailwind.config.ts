import type { Config } from "tailwindcss";
import tailwindcssReactAriaComponents from "tailwindcss-react-aria-components";

const pxToRem = (px: number) => `${px / 16}rem`;

const baseTailwindConfig: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/styles/font/index.ts",
  ],
  theme: {
    colors: {
      inherit: "inherit",
      transparent: "transparent",
      current: "currentColor",
    },
    borderRadius: {
      none: "0rem",
    },
    maxWidth: {
      none: "none",
      modal: pxToRem(520),
      toast: pxToRem(720),
    },
    spacing: {
      "0": "0rem",
    },
    backdropBlur: {},
    blur: {},
    boxShadow: {},
    rotate: {
      "0": "0deg",
      "45": "45deg",
      "90": "90deg",
      "180": "180deg",
      "270": "270deg",
      "360": "360deg",
    },
    screens: {
      // why are breakpoints in rems? read this: https://www.joshwcomeau.com/css/surprising-truth-about-pixels-and-accessibility/
      dm: pxToRem(380),
      t: pxToRem(600),
      dd: pxToRem(1280),
      dl: pxToRem(1680),
    },
    keyframes: {
      "drawer-slide-right": {
        from: {
          transform: "translateX(100%)",
        },
        to: {
          transform: "translateX(0)",
        },
      },
      "drawer-slide-left": {
        from: {
          transform: "translateX(-100%)",
        },
        to: {
          transform: "translateX(0)",
        },
      },
      "loader-spin": {
        to: {
          transform: "rotate(360deg)",
        },
      },
    },
    animation: {
      "drawer-enter-right": "drawer-slide-right 0.3s",
      "drawer-exit-right": "drawer-slide-right 0.3s reverse",
      "drawer-enter-left": "drawer-slide-left 0.3s",
      "drawer-exit-left": "drawer-slide-left 0.3s reverse",
      "loader-spin": "loader-spin 1s linear infinite",
    },
    fontSize: {
      inherit: "inherit",
    },
    fontFamily: {},
    extend: {
      flex: {
        fill: "1 0 0",
      },
      gridTemplateColumns: {
        "flower-grid": `repeat(auto-fill, minmax(${pxToRem(260)}, 1fr))`,
      },
    },
  },
  plugins: [tailwindcssReactAriaComponents],
};

export default baseTailwindConfig;
