import Link from "next/link";
import { format } from "date-fns";
type Writing = { id:number; title:string; slug:string; type:string; excerpt:string|null; readingTime:number; isPublic:boolean; publishedAt:Date|null; user?:{name:string} };
const colors:Record<string,string> = {story:"bg-purple-100 text-purple-800",article:"bg-blue-100 text-blue-800",journal:"bg-green-100 text-green-800",poem:"bg-pink-100 text-pink-800",essay:"bg-amber-100 text-amber-800"};
export default function WritingCard({writing,showAuthor=false}:{writing:Writing;showAuthor?:boolean}) {
 return <article className="bg-white rounded-xl border shadow-sm hover:shadow-md transition-shadow p-6">
  <div className="flex items-center justify-between mb-3"><span className={`text-xs font-medium px-2.5 py-1 rounded ${colors[writing.type]||"bg-gray-100"}`}>{writing.type}</span><span className="text-xs text-gray-400">{writing.isPublic?"Public":"Private"}</span></div>
  <h3 className="text-lg font-semibold mb-2"><Link href={writing.isPublic && writing.publishedAt ? `/read/${writing.slug}` : `/writings/${writing.id}/edit`} className="hover:text-indigo-600">{writing.title}</Link></h3>
  <p className="text-gray-600 text-sm mb-5 line-clamp-3">{writing.excerpt}</p>
  <div className="flex items-center justify-between text-xs text-gray-500"><span>{writing.readingTime} min read</span>{showAuthor&&<span>By {writing.user?.name}</span>}<span>{writing.publishedAt?format(new Date(writing.publishedAt),"MMM d, yyyy"):"Draft"}</span></div>
 </article>;
}
