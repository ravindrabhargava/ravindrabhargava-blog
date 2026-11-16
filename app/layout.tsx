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
  "Ravindra Bhargava is a cloud-native platform engineering and DevSecOps leader working across Kubernetes, secure automation, distributed systems, and AI infrastructure.";

const personStructuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ravindra Bhargava",
  url: "https://ravindrabhargava.dev",
  jobTitle: "Lead DevSecOps / Tech Lead",
  description: siteDescription,
  memberOf: { "@type": "Organization", name: "IEEE" },
  sameAs: ["https://github.com/ravindrabhargava"],
  knowsAbout: [
    "Cloud-native platform engineering",
    "Kubernetes",
    "DevSecOps",
    "Distributed systems",
    "AI infrastructure",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://ravindrabhargava.dev"),
  title: {
    default: "Ravindra Bhargava | Cloud-Native Platform Engineering",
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
    title: "Ravindra Bhargava | Cloud-Native Platform Engineering",
    description: siteDescription,
  },
  twitter: {
    card: "summary",
    title: "Ravindra Bhargava | Cloud-Native Platform Engineering",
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
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personStructuredData) }}
        />
      </body>
    </html>
  );
}
