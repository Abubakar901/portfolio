import type { Metadata } from "next";
import { Inter } from 'next/font/google';
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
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
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="w-auto max-w-[720px] mx-auto px-4 md:px-0">
          {children}
        </div>
      </body>
    </html>
  );
}
