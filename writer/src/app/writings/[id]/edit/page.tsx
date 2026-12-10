import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { updateWritingAction,publishWritingAction,unpublishWritingAction,deleteWritingAction } from "@/app/actions";
import WritingForm from "@/components/WritingForm";
import { Eye, Rocket, Archive } from "lucide-react";
import CopyLink from "@/components/CopyLink";
export default async function EditWriting({params,searchParams}:{params:Promise<{id:string}>;searchParams:Promise<{success?:string}>}) {
 const user=await requireUser(); const {id}=await params; const writingId=Number(id);
 if(!Number.isInteger(writingId))notFound();
 const writing=await prisma.writing.findFirst({where:{id:writingId,userId:user.id}});
 if(!writing)notFound();
 const update=updateWritingAction.bind(null,writing.id);
 const publish=publishWritingAction.bind(null,writing.id);
 const unpublish=unpublishWritingAction.bind(null,writing.id);
 const remove=deleteWritingAction.bind(null,writing.id);
 const shareUrl=`${process.env.NEXT_PUBLIC_APP_URL||"http://localhost:3000"}/read/${writing.slug}`;
 const {success}=await searchParams;
 return <><div className="flex items-center justify-between mb-6 gap-4"><h1 className="text-2xl font-bold">Edit Writing</h1><div className="flex items-center gap-4 text-sm"><a href={shareUrl} target="_blank" rel="noreferrer" className="text-indigo-600 flex gap-1 items-center"><Eye size={16}/> Preview</a>{writing.isPublic&&<CopyLink url={shareUrl}/>}</div></div>
 {success&&<p className="mb-4 rounded bg-green-50 text-green-700 p-3 text-sm">Writing {success} successfully.</p>}
 <WritingForm action={update} initial={writing}/>
 <div className="max-w-4xl flex justify-between items-center mt-5"><div>{writing.status==="draft"?<form action={publish}><button className="bg-green-600 text-white rounded-lg px-5 py-2 flex items-center gap-2"><Rocket size={16}/> Publish</button></form>:<form action={unpublish}><button className="bg-amber-600 text-white rounded-lg px-5 py-2 flex items-center gap-2"><Archive size={16}/> Unpublish</button></form>}</div><form action={remove}><button className="text-red-600 text-sm hover:underline">Delete writing</button></form></div>
 </>;
}
