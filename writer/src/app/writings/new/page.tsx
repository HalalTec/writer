import { requireUser } from "@/lib/auth";
import WritingForm from "@/components/WritingForm";
import { createWritingAction } from "@/app/actions";
export default async function NewWriting() { await requireUser(); return <><h1 className="text-2xl font-bold mb-6">New Writing</h1><WritingForm action={createWritingAction}/></>; }
