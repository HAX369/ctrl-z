import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";

export default async function JoinFreelancerPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login?role=freelancer");
  redirect("/my");
}
