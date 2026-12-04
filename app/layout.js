import "./globals.css";

export const metadata = {
  title: "Edsel Paul Ortiz — Web Developer",
  description:
    "Edsel Paul Ortiz is a web developer from Davao, Philippines, available for freelance projects.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#111111",
};

// Runs before the page paints so the wrong theme never flashes.
const themeScript = `
(function () {
  var t = null;
  try { t = localStorage.getItem("theme"); } catch (e) {}
  if (!t) t = window.matchMedia && matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", t);
})();
`;

export default function RootLayout({ children }) {
  return (
    // suppressHydrationWarning: the script above sets data-theme before React loads
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
