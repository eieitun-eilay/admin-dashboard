import type { Metadata } from "next";
import "./globals.css";

import { Navbar } from "@/common/layout/Navbar";
import SideNavigation from "@/common/layout/sideBar/sideNavigation";
import QueryProvider from "@/lib/providers/queryProvider";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="flex flex-col h-screen overflow-hidden">

        <QueryProvider>
              {children}
        </QueryProvider>

      </body>
    </html>
  );
}