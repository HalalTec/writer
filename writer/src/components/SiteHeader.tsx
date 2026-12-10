import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { logoutAction } from "@/app/actions";
export default async function SiteHeader() {
  const user = await getCurrentUser();
  return <header className="bg-white border-b"><div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
    <Link href="/" className="font-bold text-xl text-indigo-700">Writer</Link>
    <nav className="flex items-center gap-5 text-sm">
      <Link href="/explore" className="hover:text-indigo-600">Explore</Link>
      {user ? <><Link href="/dashboard" className="hover:text-indigo-600">Dashboard</Link><Link href="/writings" className="hover:text-indigo-600">My Writings</Link><Link href="/profile" className="hover:text-indigo-600">Profile</Link><form action={logoutAction}><button className="text-gray-600 hover:text-red-600">Log out</button></form></> : <><Link href="/login" className="hover:text-indigo-600">Log in</Link><Link href="/register" className="rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700">Get started</Link></>}
    </nav>
  </div></header>;
}
