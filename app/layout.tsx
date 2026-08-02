import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteDescription =
  "Ravindra Bhargava writes about AI infrastructure, NVIDIA H100 and A100 GPU workloads on Kubernetes, cloud-native platforms, MCP servers, and automation.";

export const metadata: Metadata = {
  metadataBase: new URL("https://ravindrabhargava.com"),
  title: {
    default: "Ravindra Bhargava | AI Infrastructure & Platform Engineering",
    template: "%s | Ravindra Bhargava",
  },
  description: siteDescription,
  keywords: [
    "Ravindra Bhargava",
    "platform engineering",
    "cloud-native",
    "Kubernetes",
    "DevSecOps",
    "AI infrastructure",
    "NVIDIA H100",
    "NVIDIA A100",
    "GPU workloads",
    "MCP servers",
    "automation",
    "GCP",
    "AWS",
    "Azure",
  ],
  authors: [{ name: "Ravindra Bhargava" }],
  creator: "Ravindra Bhargava",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Ravindra Bhargava",
    title: "Ravindra Bhargava | AI Infrastructure & Platform Engineering",
    description: siteDescription,
  },
  twitter: {
    card: "summary",
    title: "Ravindra Bhargava | AI Infrastructure & Platform Engineering",
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
