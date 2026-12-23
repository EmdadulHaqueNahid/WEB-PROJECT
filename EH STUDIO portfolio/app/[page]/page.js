import Link from "next/link";
import { Clapperboard } from "lucide-react";

export const dynamicParams = false;
export const generateStaticParams = () => ["work", "about", "contact"].map((page) => ({ page }));

export default async function Soon({ params }) {
  const { page } = await params;
  return (
    <main className="soon">
      <Clapperboard size={56} />
      <h1>Coming soon</h1>
      <p>The {page} page is still in the edit.</p>
      <Link href="/" className="btn">Back to home</Link>
    </main>
  );
}
