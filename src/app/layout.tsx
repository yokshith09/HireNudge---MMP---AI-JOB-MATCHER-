import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
import { TrackerProvider } from "@/context/TrackerContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "HireNudge - AI Job-Search Copilot",
  description: "Find the best job matches and track your applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body suppressHydrationWarning className={`${inter.className} h-full antialiased bg-slate-50 text-slate-900`}>
        <TrackerProvider>
          <div className="flex min-h-screen">
            <Sidebar />
            <main className="flex-1 ml-64 p-8">
              <div className="max-w-5xl mx-auto">
                {children}
              </div>
            </main>
          </div>
        </TrackerProvider>
      </body>
    </html>
  );
}
