import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://abubakar-shaikh-portfolio.vercel.app/"),

  title: {
    default: "Abubakar Shaikh | Full Stack Developer",
    template: "%s | Abubakar Shaikh",
  },

  description:
    "Full Stack Developer with 3.5 years of experience, specializing in React, Next.js, TypeScript, and building engaging user experiences.",

  openGraph: {
    title: "Abubakar Shaikh | Full Stack Developer",
    description:
      "Explore my experience, skills, and projects in frontend and full-stack development.",
    url: "https://abubakar-shaikh-portfolio.vercel.app/",
    siteName: "Abubakar Shaikh Portfolio",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="w-[720px] mx-auto">
          {children}
        </div>
      </body>
    </html>
  );
}
