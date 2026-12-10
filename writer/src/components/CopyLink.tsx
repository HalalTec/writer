"use client";
import { useState } from "react";
import { Check, Clipboard } from "lucide-react";
export default function CopyLink({url}:{url:string}) {
 const [copied,setCopied]=useState(false);
 async function copy(){await navigator.clipboard.writeText(url);setCopied(true);window.setTimeout(()=>setCopied(false),1800);}
 return <button type="button" onClick={copy} className="text-gray-600 flex gap-1 items-center hover:text-gray-900">{copied?<Check size={16} className="text-green-600"/>:<Clipboard size={16}/>} {copied?"Copied!":"Copy link"}</button>;
}
