import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import Navbar from "./components/navbar";
import Footer from "./components/footer";

export const metadata = {
  title: "StudyHub",
  description: "A learning management platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* suppressHydrationWarning bypasses minor SSR/client mismatches */}
      <body
        className="d-flex flex-column min-vh-100 bg-light"
        suppressHydrationWarning={true}
      >
        <Navbar />
        <main className="flex-grow-1 container py-4">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
