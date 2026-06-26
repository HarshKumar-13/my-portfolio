import type { Metadata } from "next";
import { Space_Mono, MuseoModerno } from "next/font/google";
import "./globals.css";
import { CustomCursor } from "./components/CustomCursor";

const spaceMono = Space_Mono({ 
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
  display: "swap",
});

const museoModerno = MuseoModerno({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
  variable: "--font-museomoderno",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Harsh K Gupta | UI/UX Designer & Developer",
  description: "Portfolio of Harsh K Gupta",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceMono.variable} ${museoModerno.variable}`}>
      <body className="p-6 md:p-12">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}