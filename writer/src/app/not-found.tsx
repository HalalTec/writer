import Link from "next/link";
export default function NotFound(){return <div className="py-24 text-center"><h1 className="text-3xl font-bold">Not found</h1><p className="text-gray-500 mt-3">The page or writing you're looking for doesn't exist.</p><Link href="/" className="inline-block mt-6 text-indigo-600">Return home</Link></div>}
