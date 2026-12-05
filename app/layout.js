import "./globals.css";
import "./theme.css";
import { Instrument_Serif, Manrope } from "next/font/google";

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata = {
  title: "Edsel Paul Ortiz — Web Developer",
  description:
    "Edsel Paul Ortiz is a web developer from Davao, Philippines, available for freelance projects.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#121212",
};

// Runs before the page paints so the wrong theme never flashes.
// Defaults to dark unless the visitor picked a theme with the toggle.
const themeScript = `
(function () {
  var t = null;
  try { t = localStorage.getItem("theme"); } catch (e) {}
  if (!t) t = "dark";
  document.documentElement.setAttribute("data-theme", t);
})();
`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${instrument.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
