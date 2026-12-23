import Link from "next/link";
import { Unbounded, Manrope } from "next/font/google";
import { site } from "../site";
import "./globals.css";

const head = Unbounded({ subsets: ["latin"], variable: "--head" });
const body = Manrope({ subsets: ["latin"], variable: "--body" });
export const metadata = { title: `${site.name} | Video editor` };

export default function Layout({ children }) {
  return (
    <html lang="en" className={`${head.variable} ${body.variable}`}>
      <body>
        <nav>
          <Link href="/" className="logo">{site.name}</Link>
          <div>
            <Link href="/work">Work</Link>
            <Link href="/about">About</Link>
            <Link href="/#pricing">Pricing</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
