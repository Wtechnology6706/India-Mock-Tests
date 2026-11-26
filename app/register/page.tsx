import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getUserForToken } from "../../lib/auth-store";
import AuthForm from "../auth/AuthForm";

export default async function RegisterPage({
  searchParams,
}: {
  searchParams?: Promise<{ redirect?: string }>;
}) {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get("northstar_session")?.value;
  const user = await getUserForToken(sessionToken);

  if (user) {
    const params = searchParams ? await searchParams : {};
    const safeRedirect = params.redirect?.startsWith("/") && !params.redirect.startsWith("//")
      ? params.redirect
      : null;
    redirect(safeRedirect || (user.role === "admin" ? "/admin" : "/dashboard"));
  }

  return <AuthForm mode="register" />;
}
