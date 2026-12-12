import { Instrument_Serif } from "next/font/google";
import "./globals.css";
import PageIntro from "./page-intro";

const serif = Instrument_Serif({ weight: "400", style: ["normal", "italic"], subsets: ["latin"], variable: "--font-serif" });

export const metadata = {
  title: "Cultre Boat — Selected Work",
  description: "Selected work by Cultre Boat, a creative studio for brand strategy and digital creation in New Delhi.",
};

// Tints the phone browser's address bar to the site's paper colour.
export const viewport = {
  themeColor: "#F7ECE6",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={serif.variable}>
      <body>
        {children}
        <PageIntro />
      </body>
    </html>
  );
}
