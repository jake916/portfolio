import "./globals.css";

export const metadata = {
  title: "Nuria · Product Designer in Paris",
  description: "Nuria is a Paris-based product designer crafting digital products, brand identities and websites for founders and teams who care about the details.",
  icons: {
    icon: "https://framerusercontent.com/images/uhkGP8Db3Oo1elIqlbJjP9Isl0.png",
  },
  openGraph: {
    title: "Nuria · Product Designer in Paris",
    description: "Nuria is a Paris-based product designer crafting digital products, brand identities and websites for founders and teams who care about the details.",
    images: ["https://framerusercontent.com/images/BxLKkUmoZ4gGxtoX1aTMJKem4.jpg"],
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
