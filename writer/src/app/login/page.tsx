import Link from "next/link";
import { loginAction } from "@/app/actions";
export default async function Login({searchParams}:{searchParams:Promise<{error?:string}>}) {
 const {error}=await searchParams;
 return <div className="max-w-md mx-auto mt-10"><h1 className="text-2xl font-bold text-center mb-8">Welcome back</h1><form action={loginAction} className="bg-white border rounded-xl shadow-sm p-8 space-y-5">{error&&<p className="bg-red-50 text-red-700 p-3 rounded text-sm">{error}</p>}<div><label className="block text-sm font-medium mb-1">Email</label><input name="email" type="email" required autoComplete="email" className="w-full rounded-lg border-gray-300"/></div><div><label className="block text-sm font-medium mb-1">Password</label><input name="password" type="password" required autoComplete="current-password" className="w-full rounded-lg border-gray-300"/></div><button className="w-full bg-indigo-600 text-white py-2.5 rounded-lg font-medium">Log in</button><p className="text-center text-sm text-gray-600">Don't have an account? <Link href="/register" className="text-indigo-600">Sign up</Link></p></form></div>;
}
