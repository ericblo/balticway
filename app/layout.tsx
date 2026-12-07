import type { Metadata, Viewport } from "next"
import { Playfair_Display, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import Script from "next/script"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
})

export const metadata: Metadata = {
  title: "The Baltic Way — A Human Chain Across History",
  description:
    "On August 23, 1989, two million people joined hands to form a 675km human chain across Estonia, Latvia, and Lithuania. Visualize its scale from any city in the world.",
  generator: "v0.app",
}

export const viewport: Viewport = {
  themeColor: "#0f1a2e",
  width: "device-width",
  initialScale: 1,
}

// Amplitude analytics: page views, sessions and clicks. It loads only on ericblo.com, so local copies and direct *.vercel.app visits aren't counted.
const amplitudeSnippet = `
(function () {
  if (!/(^|\\.)ericblo\\.com$/.test(location.hostname)) return;
  var key = '02de41719874ec00ad0fc3c40b1419ae';
  var s = document.createElement('script');
  s.src = 'https://cdn.amplitude.com/script/' + key + '.js';
  s.async = true;
  s.onload = function () {
    window.amplitude.init(key, { fetchRemoteConfig: true, autocapture: true });
  };
  document.head.appendChild(s);
})();
`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        <Script id="amplitude" strategy="afterInteractive">{amplitudeSnippet}</Script>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
