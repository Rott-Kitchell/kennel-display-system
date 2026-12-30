import type { Metadata } from "next";
import "./globals.css";
import Header from "./_ui/Header";

export const metadata: Metadata = {
  title: "Paw Partner - Kennel Display System",
  description: "Display system for kennel information and updates",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col text-[#333]">
        <Header />
        {children}
      </body>
    </html>
  );
}
