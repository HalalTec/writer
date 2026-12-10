"use client";
import { useState } from "react";
import TiptapEditor from "@/components/TiptapEditor";
import { WRITING_TYPES } from "@/lib/utils";
type Initial={title?:string;content?:string;type?:string;excerpt?:string|null;isPublic?:boolean};
export default function WritingForm({action,initial={}}:{action:(data:FormData)=>void|Promise<void>;initial?:Initial}) {
 const [content,setContent]=useState(initial.content||"");
 return <form action={action} className="max-w-4xl space-y-6">
  <div className="bg-white rounded-xl border shadow-sm p-6 space-y-6">
   <div><label className="block text-sm font-medium mb-1">Title</label><input name="title" required maxLength={255} defaultValue={initial.title||""} placeholder="Enter your title..." className="w-full rounded-lg border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"/></div>
   <div><label className="block text-sm font-medium mb-1">Type</label><select name="type" defaultValue={initial.type||"article"} className="w-full rounded-lg border-gray-300 focus:border-indigo-500 focus:ring-indigo-500">{WRITING_TYPES.map(t=><option key={t} value={t}>{t[0].toUpperCase()+t.slice(1)}</option>)}</select></div>
   <div><label className="block text-sm font-medium mb-1">Content</label><TiptapEditor initialContent={initial.content||""} onChange={setContent}/><input type="hidden" name="content" value={content}/></div>
   <div><label className="block text-sm font-medium mb-1">Excerpt (optional)</label><textarea name="excerpt" rows={3} maxLength={500} defaultValue={initial.excerpt||""} placeholder="Brief summary of your writing..." className="w-full rounded-lg border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"/></div>
   <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="isPublic" value="true" defaultChecked={initial.isPublic||false} className="rounded border-gray-300 text-indigo-600"/> Make public when published</label>
  </div>
  <div className="flex justify-end"><button className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700">Save as Draft</button></div>
 </form>;
}
