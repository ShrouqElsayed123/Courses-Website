import "./globals.css";
import Navbar2 from "../components/Navbar2";

export const metadata = {
  title: "Next App",
  description: "Demo Navbar2",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Navbar2 />

        <main>{children}</main>
      </body>
    </html>
  );
}
