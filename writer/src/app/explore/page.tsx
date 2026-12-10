import { prisma } from "@/lib/prisma";
import WritingCard from "@/components/WritingCard";
import Link from "next/link";
export default async function Explore({searchParams}:{searchParams:Promise<{page?:string}>}) {
 const {page}=await searchParams; const current=Math.max(1,Number(page)||1); const take=12;
 const [writings,total]=await Promise.all([prisma.writing.findMany({where:{status:"published",isPublic:true},orderBy:{publishedAt:"desc"},skip:(current-1)*take,take,include:{user:{select:{name:true}}}}),prisma.writing.count({where:{status:"published",isPublic:true}})]);
 const pages=Math.ceil(total/take);
 return <><div className="mb-8"><h1 className="text-3xl font-bold">Explore Writings</h1><p className="text-gray-500 mt-2">Stories and ideas from the community.</p></div>{writings.length?<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">{writings.map(w=><WritingCard key={w.id} writing={w} showAuthor/>)}</div>:<div className="bg-white border rounded-xl p-16 text-center text-gray-500">No writings published yet. Be the first to write!</div>}
 {pages>1&&<div className="flex justify-center gap-3 mt-8">{current>1&&<Link className="px-4 py-2 bg-white border rounded" href={`/explore?page=${current-1}`}>Previous</Link>}<span className="px-4 py-2 text-gray-500">Page {current} of {pages}</span>{current<pages&&<Link className="px-4 py-2 bg-white border rounded" href={`/explore?page=${current+1}`}>Next</Link>}</div>}</>;
}
