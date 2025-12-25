import { redirect } from "next/navigation"
import { cookies } from "next/headers"

export default async function HomePage() {
  const cookieStore = await cookies()
  const sessionId = cookieStore.get("sessionId")

  if (sessionId) {
    redirect("/dashboard")
  } else {
    redirect("/terms")
  }
}
