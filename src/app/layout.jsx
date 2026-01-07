import "./globals.css";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import AOSProvider from "@/components/Aos";
import "aos/dist/aos.css";

export const metadata = {
  title: "Tradelio - Trading Solutions",
  description: "Your trusted partner for trading solutions",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased flex flex-col min-h-screen">
        <AOSProvider>
          <Header />
          <main className="grow">{children}</main>
          <Footer />
        </AOSProvider>
      </body>
    </html>
  );
}
