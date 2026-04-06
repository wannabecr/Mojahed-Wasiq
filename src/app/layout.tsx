import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";
import { SessionProvider } from "next-auth/react";
import { auth } from "@/lib/auth";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Flowspace – Project Management for Modern Teams",
    template: "%s | Flowspace",
  },
  description:
    "Flowspace is the all-in-one project management platform that helps modern teams move faster, collaborate effortlessly, and ship great products.",
  keywords: ["project management", "task tracker", "team collaboration", "SaaS", "productivity"],
  authors: [{ name: "Flowspace Inc." }],
  creator: "Flowspace Inc.",
  metadataBase: new URL(process.env.NEXTAUTH_URL ?? "http://localhost:3000"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "Flowspace – Project Management for Modern Teams",
    description:
      "The all-in-one platform to manage projects, track progress, and ship faster.",
    siteName: "Flowspace",
  },
  twitter: {
    card: "summary_large_image",
    title: "Flowspace – Project Management for Modern Teams",
    description:
      "The all-in-one platform to manage projects, track progress, and ship faster.",
    creator: "@flowspace",
  },
  robots: { index: true, follow: true },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-zinc-950 text-white antialiased">
        <SessionProvider session={session}>
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}
