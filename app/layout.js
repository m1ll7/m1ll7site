// app/layout.js
import "./globals.css";

export const metadata = {
  title: "M1ll7 Studio",
  description: "Milly's Studio Home",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
