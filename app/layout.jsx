import "./globals.css";

export const metadata = {
  title: "Cultre Boat — Selected Work",
  description: "Selected work by Cultre Boat, a creative studio for brand strategy and digital creation in New Delhi.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
