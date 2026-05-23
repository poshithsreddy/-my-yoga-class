import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "My Yoga Class – Live Online Yoga with Expert Teachers | Australia",
  description:
    "Join live online yoga classes with expert teachers from the comfort of your home. 1-on-1 & group classes available 24/7. Tailored for Australia. Start your free class today.",
  keywords: "online yoga Australia, live yoga classes, yoga teacher online, yoga subscription Australia, 1 on 1 yoga",
  openGraph: {
    title: "My Yoga Class – Live Online Yoga | Australia",
    description: "Expert yoga teachers, live online. Group & 1-on-1 classes. Start with a free session.",
    url: "https://myyogaclass.com.au",
    siteName: "My Yoga Class",
    locale: "en_AU",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-AU">
      <body>
        {children}
        {/* Razorpay checkout SDK – loaded after page is interactive */}
        <Script
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
