import localFont from "next/font/local";

// note: this font is imported locally for demonstration purposes on how to import local fonts - Poppins is already available on Google Fonts, so we could have used the `Poppins` function from `next/font/google` instead
// this font is not used anywhere in the project; it's just here to demonstrate how to import local fonts

export const fontPoppins = localFont({
  src: [
    {
      path: "../../assets/fonts/poppins/Poppins-Thin.woff2",
      weight: "100",
      style: "normal",
    },
    {
      path: "../../assets/fonts/poppins/Poppins-ThinItalic.woff2",
      weight: "100",
      style: "italic",
    },
    {
      path: "../../assets/fonts/poppins/Poppins-ExtraLight.woff2",
      weight: "200",
      style: "normal",
    },
    {
      path: "../../assets/fonts/poppins/Poppins-ExtraLightItalic.woff2",
      weight: "200",
      style: "italic",
    },
    {
      path: "../../assets/fonts/poppins/Poppins-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../assets/fonts/poppins/Poppins-LightItalic.woff2",
      weight: "300",
      style: "italic",
    },
    {
      path: "../../assets/fonts/poppins/Poppins-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../assets/fonts/poppins/Poppins-Italic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "../../assets/fonts/poppins/Poppins-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../assets/fonts/poppins/Poppins-MediumItalic.woff2",
      weight: "500",
      style: "italic",
    },
    {
      path: "../../assets/fonts/poppins/Poppins-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../assets/fonts/poppins/Poppins-SemiBoldItalic.woff2",
      weight: "600",
      style: "italic",
    },
    {
      path: "../../assets/fonts/poppins/Poppins-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../assets/fonts/poppins/Poppins-BoldItalic.woff2",
      weight: "700",
      style: "italic",
    },
    {
      path: "../../assets/fonts/poppins/Poppins-ExtraBold.woff2",
      weight: "800",
      style: "normal",
    },
    {
      path: "../../assets/fonts/poppins/Poppins-ExtraBoldItalic.woff2",
      weight: "800",
      style: "italic",
    },
    {
      path: "../../assets/fonts/poppins/Poppins-Black.woff2",
      weight: "900",
      style: "normal",
    },
    {
      path: "../../assets/fonts/poppins/Poppins-BlackItalic.woff2",
      weight: "900",
      style: "italic",
    },
  ],
});
