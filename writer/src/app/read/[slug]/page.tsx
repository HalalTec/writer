import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import sanitizeHtml from "sanitize-html";
import { format } from "date-fns";
import ShareButtons from "@/components/ShareButtons";
import { plainText } from "@/lib/utils";
export default async function ReadWriting({params}:{params:Promise<{slug:string}>}) {
 const {slug}=await params; const writing=await prisma.writing.findFirst({where:{slug,status:"published",isPublic:true},include:{user:{select:{name:true}}}});
 if(!writing)notFound();
 return <article className="max-w-3xl mx-auto py-8"><header className="mb-8"><div className="flex items-center gap-3 mb-4"><span className="bg-indigo-100 text-indigo-800 text-xs font-medium px-3 py-1 rounded">{writing.type}</span><span className="text-gray-500 text-sm">{writing.readingTime} min read</span></div><h1 className="text-4xl md:text-5xl font-bold mb-5">{writing.title}</h1><div className="text-gray-600">By <span className="font-medium">{writing.user.name}</span>{writing.publishedAt&&<> · {format(writing.publishedAt,"MMMM d, yyyy")}</>}</div></header>{writing.excerpt&&<p className="text-xl text-gray-600 italic mb-8 border-l-4 border-indigo-300 pl-4">{writing.excerpt}</p>}<ShareButtons title={writing.title} excerpt={writing.excerpt || plainText(writing.content)} url={`${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/read/${writing.slug}`} /><div className="prose prose-lg max-w-none prose-indigo" dangerouslySetInnerHTML={{__html:sanitizeHtml(writing.content,{allowedTags:sanitizeHtml.defaults.allowedTags.concat(["h1","h2","img"]),allowedAttributes:{...sanitizeHtml.defaults.allowedAttributes,a:["href","name","target","rel"],img:["src","alt","width","height"],"*":["class","dir"]},allowedStyles:{"*":{"text-align":[/^(left|right|center|justify)$/],"font-family":[/^[a-zA-Z0-9 ,"'_-]+$/]}},allowedSchemes:["http","https","mailto"]})}}/></article>;
}
