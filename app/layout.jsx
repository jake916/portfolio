import "./globals.css";

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "https://portfolio-six-beta-dos7m4ppxh.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Keji-Ayodeji Eniibukun",
  description:
    "Portfolio of Keji-Ayodeji Eniibukun — Full-Stack Software Developer building production software systems, web applications, and digital products.",
  openGraph: {
    title: "Keji-Ayodeji Eniibukun",
    description:
      "Portfolio of Keji-Ayodeji Eniibukun — Full-Stack Software Developer building production software systems, web applications, and digital products.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Keji-Ayodeji Eniibukun",
    description:
      "Portfolio of Keji-Ayodeji Eniibukun — Full-Stack Software Developer building production software systems, web applications, and digital products.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&family=Fragment+Mono:ital@0;1&family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#0b0b0b] text-[#f0e9f0] antialiased selection:bg-[#e5a4af]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
