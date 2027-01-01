import type { Metadata, Viewport } from "next";
import { Anton, Work_Sans } from "next/font/google";
import { DeadliftLoader } from "@/components/DeadliftLoader";
import { DisclaimerProvider } from "@/components/DisclaimerProvider";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SmoothScroll } from "@/components/SmoothScroll";
import { SITE } from "@/data/site";
import "./globals.css";

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#161513",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Online Fitness Coaching by ${SITE.coachName}`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "Online fitness coaching in India by Abhinav Joshi. Train with a workout and Indian diet plan built for fat loss, muscle gain, or general fitness.",
  openGraph: {
    title: `${SITE.name} — Train With a Plan Made For You`,
    description:
      "Online fitness coaching in India by Abhinav Joshi. Customised plans from ₹999.",
    type: "website",
    locale: "en_IN",
    siteName: SITE.name,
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
      suppressHydrationWarning
      className={`${anton.variable} ${workSans.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("fwa_loader_seen")==="1"){document.documentElement.dataset.fwaLoaderSeen="1"}}catch(e){}`,
          }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-charcoal text-bone">
        <DisclaimerProvider>
          <SmoothScroll />
          <DeadliftLoader />
          <Navbar />
          <main className="relative flex-1">{children}</main>
          <Footer />
        </DisclaimerProvider>
      </body>
    </html>
  );
}
