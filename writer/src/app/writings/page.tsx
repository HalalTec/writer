import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import WritingCard from "@/components/WritingCard";
export default async function MyWritings() {
 const user=await requireUser();
 const writings=await prisma.writing.findMany({where:{userId:user.id},orderBy:{createdAt:"desc"}});
 return <><div className="flex items-center justify-between mb-8"><div><h1 className="text-3xl font-bold">My Writings</h1><p className="text-gray-500 mt-1">Manage your stories, articles and notes.</p></div><Link href="/writings/new" className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm">+ New Writing</Link></div>{writings.length?<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">{writings.map(w=><div key={w.id} className="space-y-2"><WritingCard writing={w}/><div className="flex justify-end"><Link href={`/writings/${w.id}/edit`} className="text-sm text-indigo-600">Edit writing →</Link></div></div>)}</div>:<div className="bg-white border rounded-xl p-16 text-center text-gray-500">You haven't created any writings yet. <Link href="/writings/new" className="text-indigo-600">Create your first writing.</Link></div>}</>;
}
