"use client";
import { useEditor, EditorContent } from "@tiptap/react";
import { Mark, Extension, mergeAttributes } from "@tiptap/core";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import Link from "@tiptap/extension-link";
import { useState } from "react";
import { Bold, Italic, Underline as UnderlineIcon, Strikethrough, Heading2, List, ListOrdered, AlignLeft, AlignCenter, AlignRight, Link as LinkIcon, Languages } from "lucide-react";

const TextDirection = Extension.create({
  name: "textDirection",
  addGlobalAttributes() {
    return [{
      types: ["paragraph", "heading"],
      attributes: {
        dir: {
          default: null,
          parseHTML: (element) => element.getAttribute("dir"),
          renderHTML: (attributes) => attributes.dir ? { dir: attributes.dir } : {},
        },
      },
    }];
  },
});

const FontFamily = Mark.create({
  name: "fontFamily",
  addAttributes() {
    return {
      fontFamily: {
        default: null,
        parseHTML: (element) => element.style.fontFamily || null,
        renderHTML: (attributes) => attributes.fontFamily ? { style: `font-family: ${attributes.fontFamily}` } : {},
      },
    };
  },
  parseHTML() { return [{ tag: "span[style*=font-family]" }]; },
  renderHTML({ HTMLAttributes }) { return ["span", mergeAttributes(HTMLAttributes), 0]; },
});

const fonts = [
  { label: "Noto Naskh Arabic", value: "'Noto Naskh Arabic', serif" },
  { label: "Amiri", value: "'Amiri', serif" },
  { label: "Cairo", value: "'Cairo', sans-serif" },
  { label: "Tajawal", value: "'Tajawal', sans-serif" },
  { label: "Lora", value: "'Lora', serif" },
  { label: "Merriweather", value: "'Merriweather', serif" },
  { label: "Georgia", value: "Georgia, serif" },
  { label: "Arial", value: "Arial, sans-serif" },
];
const tools = [
 {label:"Bold",icon:Bold,run:(e:any)=>e.chain().focus().toggleBold().run(),active:(e:any)=>e.isActive("bold")},
 {label:"Italic",icon:Italic,run:(e:any)=>e.chain().focus().toggleItalic().run(),active:(e:any)=>e.isActive("italic")},
 {label:"Underline",icon:UnderlineIcon,run:(e:any)=>e.chain().focus().toggleUnderline().run(),active:(e:any)=>e.isActive("underline")},
 {label:"Strike",icon:Strikethrough,run:(e:any)=>e.chain().focus().toggleStrike().run(),active:(e:any)=>e.isActive("strike")},
 {label:"Heading",icon:Heading2,run:(e:any)=>e.chain().focus().toggleHeading({level:2}).run(),active:(e:any)=>e.isActive("heading",{level:2})},
 {label:"Bullet list",icon:List,run:(e:any)=>e.chain().focus().toggleBulletList().run(),active:(e:any)=>e.isActive("bulletList")},
 {label:"Numbered list",icon:ListOrdered,run:(e:any)=>e.chain().focus().toggleOrderedList().run(),active:(e:any)=>e.isActive("orderedList")},
 {label:"Align left",icon:AlignLeft,run:(e:any)=>e.chain().focus().setTextAlign("left").run(),active:(e:any)=>e.isActive({textAlign:"left"})},
 {label:"Align center",icon:AlignCenter,run:(e:any)=>e.chain().focus().setTextAlign("center").run(),active:(e:any)=>e.isActive({textAlign:"center"})},
 {label:"Align right",icon:AlignRight,run:(e:any)=>e.chain().focus().setTextAlign("right").run(),active:(e:any)=>e.isActive({textAlign:"right"})}
];

export default function TiptapEditor({initialContent,onChange}:{initialContent:string;onChange:(html:string)=>void}) {
 const [fontFamily,setFontFamily]=useState("");
 const editor=useEditor({immediatelyRender:false,extensions:[StarterKit,Underline,TextAlign.configure({types:["heading","paragraph"]}),Link.configure({openOnClick:false}),Placeholder.configure({placeholder:"Start writing in English or Arabic…"}),TextDirection,FontFamily],content:initialContent,onUpdate:({editor})=>onChange(editor.getHTML()),editorProps:{attributes:{dir:"auto"}}});
 if(!editor)return <div className="min-h-[400px] border rounded-lg p-4 text-gray-400">Loading editor…</div>;
 const setDirection=(dir:"ltr"|"rtl")=>editor.chain().focus().updateAttributes("paragraph",{dir}).updateAttributes("heading",{dir}).setTextAlign(dir==="rtl"?"right":"left").run();
 return <div className="border rounded-lg overflow-hidden bg-white"><div className="bg-gray-50 border-b p-2 flex flex-wrap items-center gap-1">{tools.map(({label,icon:Icon,run,active})=><button key={label} type="button" title={label} aria-label={label} onClick={()=>run(editor)} className={`p-2 rounded ${active(editor)?"bg-indigo-100 text-indigo-700":"text-gray-500 hover:bg-gray-100"}`}><Icon size={18}/></button>)}<span className="mx-1 h-6 border-l"/><button type="button" title="English, left to right" aria-label="English, left to right" onClick={()=>setDirection("ltr")} className="p-2 rounded text-sm text-gray-600 hover:bg-gray-100">LTR</button><button type="button" title="Arabic, right to left" aria-label="Arabic, right to left" onClick={()=>setDirection("rtl")} className="p-2 rounded text-sm text-gray-600 hover:bg-gray-100" dir="rtl">RTL</button><label className="flex items-center gap-1 ml-1 text-gray-500" title="Choose font"><Languages size={17}/><select aria-label="Font family" value={fontFamily} onChange={(event)=>{const value=event.target.value;setFontFamily(value);if(value)editor.chain().focus().command(({commands})=>commands.setMark("fontFamily",{fontFamily:value})).run();}} className="rounded border-gray-300 py-1 text-sm text-gray-700"><option value="">Font</option>{fonts.map(font=><option key={font.label} value={font.value} style={{fontFamily:font.value}}>{font.label}</option>)}</select></label><button type="button" title="Add link" aria-label="Add link" className="p-2 rounded text-gray-500 hover:bg-gray-100" onClick={()=>{const url=window.prompt("Enter URL");if(url)editor.chain().focus().setLink({href:url}).run();}}><LinkIcon size={18}/></button></div><EditorContent editor={editor} className="prose-editor p-4 focus:outline-none"/></div>;
}
