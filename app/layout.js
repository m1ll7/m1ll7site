// app/layout.js
import "./globals.css";
import SiteHeader from "./components/SiteHeader";

export const metadata = {
  title: "M1ll7 Studio",
  description: "Milly's Studio Home",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="page">
          <SiteHeader />
          {children}
        </div>
      </body>
    </html>
  );
}
