/* eslint-disable react/no-unknown-property */
import { fontInter } from "./inter";
import { fontPoppins } from "./poppins";
import { fontSyne } from "./syne";

export const globalFontClass = "font-primary";

export const Fonts = () => (
  <style jsx global>{`
    :root {
      --font-inter: ${fontInter.style.fontFamily};
      --font-syne: ${fontSyne.style.fontFamily};
      --font-poppins: ${fontPoppins.style.fontFamily};
    }
  `}</style>
);
