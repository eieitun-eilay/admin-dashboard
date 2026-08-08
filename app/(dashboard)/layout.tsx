import type { Metadata } from "next";
import "./globals.css";

import { Navbar } from "@/common/layout/Navbar";
import SideNavigation from "@/common/layout/sideBar/sideNavigation";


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

          <Navbar />

          <div className="flex flex-1 overflow-hidden">

            {/* Sidebar */}
            <SideNavigation />

            {/* Main Content Area */}
            <main className="flex-1 bg-gray-100 overflow-y-auto p-6">
              {children}
            </main>

          </div>

      </body>
    </html>
  );
}