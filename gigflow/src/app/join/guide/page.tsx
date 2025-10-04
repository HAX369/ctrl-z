import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";

export default async function JoinGuidePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?role=guide");
  redirect("/guidance");
}
