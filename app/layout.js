import "./globals.css"

// Preloaded here because a static export has no response headers to do it.
const font = "/fonts/wix-madefor-display.woff2"

const title = "Sandeep Adhikari - Full Stack Developer"

export const metadata = {
  metadataBase: new URL("https://www.sandeepadhikari.me"),
  title,
  description:
    "Full Stack Web Developer skilled in React, Next.js, Node.js, MongoDB, and modern web technologies. Building scalable, production-ready applications.",
  keywords: [
    "Full Stack Developer",
    "React Developer",
    "Next.js",
    "Node.js",
    "MongoDB",
    "MERN Stack",
    "Web Developer",
    "Portfolio",
    "Sandeep Adhikari",
  ],
  authors: [{ name: "Sandeep Adhikari" }],
  creator: "Sandeep Adhikari",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    title,
    description:
      "Full Stack Web Developer building modern, responsive web applications with React, Node.js, and MongoDB.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description:
      "Full Stack Web Developer building modern, responsive web applications.",
  },
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#0b0c0e",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preload" href={font} as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  )
}
