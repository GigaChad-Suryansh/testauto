import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TA — Watch Anything",
  description: "A YouTube-like platform with a Netflix-style interface",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#141414] text-white min-h-screen">
        {children}
      </body>
    </html>
  );
}
