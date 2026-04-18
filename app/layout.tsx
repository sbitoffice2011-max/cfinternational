import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppinsFont = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: {
    default:
      "CF International – Student Visa & Job Visa Experts | IELTS Preparation Courses",
    template: "%s | CF International",
  },
  description:
    "CF International: Your trusted partner for student visas, job visas, and IELTS preparation. Get expert guidance for university admissions, visa documentation, and career opportunities abroad.",
  keywords: [
    "student visa",
    "job visa",
    "IELTS preparation",
    "study abroad",
    "visa consultation",
    "university admission",
    "work visa",
    "immigration services",
    "IELTS courses",
    "overseas education",
    "visa documentation",
    "career abroad",
    "Bangladesh study abroad",
    "IELTS Bangladesh",
    "visa assistance Bangladesh",
  ].join(", "),
  authors: [{ name: "CF International" }],
  creator: "CF International",
  publisher: "CF International",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  metadataBase: new URL("https://www.cfinternational.com.bd"),

  // Alternates
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/en-US",
      "bn-BD": "/bn-BD", // Added Bengali for Bangladesh
    },
  },

  // Open Graph for social media
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.cfinternational.com.bd",
    siteName: "CF International",
    title:
      "CF International – Student Visa & Job Visa Experts | IELTS Preparation",
    description:
      "Expert visa consultation and IELTS preparation services for students and professionals seeking opportunities abroad.",
    images: [
      {
        url: "https://www.cfinternational.com.bd/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "CF International - Visa & Education Services",
      },
      {
        url: "https://www.cfinternational.com.bd/og-image-bangladesh.jpg",
        width: 1200,
        height: 630,
        alt: "CF International - Bangladesh Visa & IELTS Services",
      },
    ],
  },

  // Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "CF International – Visa Experts & IELTS Preparation",
    description:
      "Your trusted partner for student visas, job visas, and IELTS preparation courses in Bangladesh.",
    images: ["https://www.cfinternational.com.bd/twitter-image.jpg"],
    creator: "@cfinternationalbd",
    site: "@cfinternationalbd",
  },

  // Robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
      noimageindex: false,
    },
  },

  // Verification
  verification: {
    google: "your-google-verification-code", // Add your Google Search Console code
    // bing: "your-bing-verification-code", // Added Bing verification
  },

  // Icons
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },

  // Manifest
  manifest: "/site.webmanifest",
  themeColor: "#2563eb", // Blue color matching your brand
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  },

  // Other metadata
  category: "education",
  classification: "Visa Services, IELTS Preparation, Education Consultancy",
  bookmarks: ["https://www.cfinternational.com.bd"],
  archives: ["https://www.cfinternational.com.bd/blog"],
  assets: ["https://www.cfinternational.com.bd/assets"],
  referrer: "origin-when-cross-origin",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppinsFont.className} antialiased`}>{children}</body>
    </html>
  );
}
