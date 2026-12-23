import type { Metadata } from "next";
import { Poppins, Shrikhand } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-poppins",
});
const shrikhand = Shrikhand({ weight: "400", subsets: ["latin"], variable: "--font-shrikhand" });

export const metadata: Metadata = {
  title: { default: "Harsh Sharma, developer and graphic designer", template: "%s | Harsh Sharma" },
  description:
    "Portfolio of Harsh Sharma: MERN web development and graphic design, including social media, posters and video.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // Browser extensions add their own attributes to <html> before React starts.
    // This hides that warning for this one tag; everything inside is still checked.
    <html
      lang="en"
      className={`${poppins.variable} ${shrikhand.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
