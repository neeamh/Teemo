import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Teemo",
  description: "Create any course with one prompt!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  
  return (
    <html lang="en">
      <body className={`antialiased dark`}>
        {children}
      </body>
    </html>
  );
}
