import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MODU — Make It You",
  description:
    "Customize your cap or bag with unique removable patches. Swap, collect and share your style.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
