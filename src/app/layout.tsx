import Navbar from "@/components/navbar";
import "./globals.css";
import Footer from "@/components/footer";



export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-950 text-white flex flex-col min-h-screen">
        <Navbar />
        <main className="grow container mx-auto p-6">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
