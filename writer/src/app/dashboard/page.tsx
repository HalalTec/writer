import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { FileText, Eye, Pencil, Plus } from "lucide-react";
export default async function Dashboard() {
 const user=await requireUser();
 const [writings,total,published,drafts]=await Promise.all([
  prisma.writing.findMany({where:{userId:user.id},orderBy:{createdAt:"desc"},take:10}),
  prisma.writing.count({where:{userId:user.id}}),
  prisma.writing.count({where:{userId:user.id,status:"published"}}),
  prisma.writing.count({where:{userId:user.id,status:"draft"}})
 ]);
 const stats=[{label:"Total Writings",value:total,icon:FileText},{label:"Published",value:published,icon:Eye},{label:"Drafts",value:drafts,icon:Pencil}];
 return <><div className="flex justify-between items-center mb-8"><div><h1 className="text-2xl font-bold">Dashboard</h1><p className="text-gray-500 mt-1">Welcome back, {user.name}.</p></div><Link href="/writings/new" className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm"><Plus size={16}/> New Writing</Link></div><div className="grid md:grid-cols-3 gap-5 mb-8">{stats.map(({label,value,icon:Icon})=><div key={label} className="bg-white rounded-xl border shadow-sm p-6 flex items-center gap-4"><Icon className="text-indigo-600" size={30}/><div><p className="text-sm text-gray-500">{label}</p><p className="text-2xl font-bold">{value}</p></div></div>)}</div><section className="bg-white border rounded-xl shadow-sm"><div className="p-6 border-b flex justify-between"><h2 className="font-semibold text-lg">Recent Writings</h2><Link href="/writings" className="text-indigo-600 text-sm">View all</Link></div><div className="p-6">{writings.length?<div className="divide-y">{writings.map(w=><div key={w.id} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4"><div><h3 className="font-medium">{w.title}</h3><p className="text-sm text-gray-500 mt-1">{w.type} · {w.status}</p></div><div className="flex gap-4 text-sm"><Link href={`/writings/${w.id}/edit`} className="text-indigo-600">Edit</Link>{w.isPublic&&<Link href={`/read/${w.slug}`} target="_blank" className="text-gray-500">View</Link>}</div></div>)}</div>:<p className="text-center text-gray-500 py-8">No writings yet. <Link href="/writings/new" className="text-indigo-600">Create your first</Link>.</p>}</div></section></>;
}
