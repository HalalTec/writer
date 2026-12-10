"use server";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { createSession, destroySession, requireUser } from "@/lib/auth";
import { makeSlug, readingTime, WRITING_TYPES } from "@/lib/utils";

const registerSchema = z.object({ name: z.string().min(1).max(255), email: z.string().email().max(255), password: z.string().min(8), confirmPassword: z.string() }).refine(v => v.password === v.confirmPassword, { path: ["confirmPassword"], message: "Passwords do not match." });
export async function registerAction(formData: FormData) {
  const parsed = registerSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) redirect("/register?error=" + encodeURIComponent(parsed.error.issues[0].message));
  const { name, email, password } = parsed.data;
  if (await prisma.user.findUnique({ where: { email } })) redirect("/register?error=" + encodeURIComponent("An account with this email already exists."));
  const user = await prisma.user.create({ data: { name, email, password: await bcrypt.hash(password, 12) } });
  await createSession(user.id); redirect("/dashboard");
}
export async function loginAction(formData: FormData) {
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await bcrypt.compare(password, user.password))) redirect("/login?error=" + encodeURIComponent("The email or password is incorrect."));
  await createSession(user.id); redirect("/dashboard");
}
export async function logoutAction() { await destroySession(); redirect("/"); }

const writingSchema = z.object({
  title: z.string().min(1).max(255), content: z.string().min(1), type: z.enum(WRITING_TYPES),
  excerpt: z.string().max(500).optional().or(z.literal("")), isPublic: z.enum(["true","false"]).optional()
});
function parseWriting(formData: FormData) {
  const parsed = writingSchema.safeParse({ title: formData.get("title"), content: formData.get("content"), type: formData.get("type"), excerpt: formData.get("excerpt") || "", isPublic: formData.get("isPublic") || "false" });
  if (!parsed.success) throw new Error(parsed.error.issues[0].message);
  return parsed.data;
}
export async function createWritingAction(formData: FormData) {
  const user = await requireUser(); const data = parseWriting(formData);
  const writing = await prisma.writing.create({ data: { userId: user.id, title: data.title, content: data.content, type: data.type, excerpt: data.excerpt || undefined, isPublic: data.isPublic === "true", slug: makeSlug(data.title), readingTime: readingTime(data.content), status: "draft" } });
  redirect(`/writings/${writing.id}/edit`);
}
export async function updateWritingAction(id: number, formData: FormData) {
  const user = await requireUser(); const data = parseWriting(formData);
  const result = await prisma.writing.updateMany({ where: { id, userId: user.id }, data: { title: data.title, content: data.content, type: data.type, excerpt: data.excerpt || null, isPublic: data.isPublic === "true", readingTime: readingTime(data.content) } });
  if (!result.count) redirect("/writings");
  revalidatePath("/writings"); revalidatePath("/dashboard"); revalidatePath(`/writings/${id}/edit`);
  redirect(`/writings/${id}/edit?success=updated`);
}
export async function publishWritingAction(id: number) {
  const user = await requireUser();
  await prisma.writing.updateMany({ where: { id, userId: user.id }, data: { status: "published", publishedAt: new Date(), isPublic: true } });
  revalidatePath("/"); revalidatePath("/explore"); redirect(`/writings/${id}/edit?success=published`);
}
export async function unpublishWritingAction(id: number) {
  const user = await requireUser();
  await prisma.writing.updateMany({ where: { id, userId: user.id }, data: { status: "draft", publishedAt: null } });
  revalidatePath("/"); revalidatePath("/explore"); redirect(`/writings/${id}/edit?success=unpublished`);
}
export async function deleteWritingAction(id: number) {
  const user = await requireUser();
  await prisma.writing.deleteMany({ where: { id, userId: user.id } });
  revalidatePath("/writings"); redirect("/writings");
}
export async function updateProfileAction(formData: FormData) {
  const user = await requireUser();
  const name = String(formData.get("name") || "").trim(); const email = String(formData.get("email") || "").trim().toLowerCase();
  if (!name || !z.string().email().safeParse(email).success) redirect("/profile?error=Enter%20a%20valid%20name%20and%20email");
  const exists = await prisma.user.findFirst({ where: { email, NOT: { id: user.id } } });
  if (exists) redirect("/profile?error=That%20email%20is%20already%20in%20use");
  await prisma.user.update({ where: { id: user.id }, data: { name, email } });
  revalidatePath("/profile"); redirect("/profile?success=updated");
}
