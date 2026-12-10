import { requireUser } from "@/lib/auth";
import { updateProfileAction } from "@/app/actions";
export default async function Profile({searchParams}:{searchParams:Promise<{error?:string;success?:string}>}) {
 const user=await requireUser(); const {error,success}=await searchParams;
 return <div className="max-w-2xl"><h1 className="text-2xl font-bold mb-6">Profile</h1><form action={updateProfileAction} className="bg-white rounded-xl border shadow-sm p-6 space-y-6">{error&&<p className="bg-red-50 text-red-700 rounded p-3 text-sm">{error}</p>}{success&&<p className="bg-green-50 text-green-700 rounded p-3 text-sm">Profile updated.</p>}<div><label className="block text-sm font-medium mb-1">Name</label><input name="name" required defaultValue={user.name} className="w-full rounded-lg border-gray-300"/></div><div><label className="block text-sm font-medium mb-1">Email</label><input name="email" type="email" required defaultValue={user.email} className="w-full rounded-lg border-gray-300"/></div><button className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium">Save Changes</button></form></div>;
}
