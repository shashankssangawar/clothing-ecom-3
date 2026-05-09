import BentoGrid from "@/components/BentoGrid";
import { db } from "@/lib/db";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import ProductGrid from "@/components/ProductGrid";

export default async function Home() {
  // We simulate fetching server-side initially (it actually uses idb client-side in components, 
  // but let's pre-fetch categories/banners here using idb is client-only. 
  // Wait, IDB is browser only. We shouldn't fetch from IDB in a Next.js server component directly if it's SSR.
  // Actually, since Next.js app router uses server components by default, we cannot use IndexedDB on the server.
  // I will make the homepage a client component or wrap the data fetching in a client component.
  return <ClientHome />;
}

// Client wrapper since IDB is browser-only
import ClientHome from "./ClientHome";
