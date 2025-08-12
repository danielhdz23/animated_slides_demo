"use client";

import Link from "next/link";

export default function NavBar() {
  return (
    <nav className="p-4 border-b flex gap-4 bg-black-100">
      <Link href="/">Home</Link>
      <Link href="/reveal">Reveal.js</Link>
      <Link href="/impress">Impress.js</Link>
      <Link href="/office">Office Embed</Link>
      <Link href="/google">Google Slides</Link>
      <Link href="/aspose">Aspose</Link>
    </nav>
  );
}
