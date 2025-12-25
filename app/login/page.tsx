"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { LoginForm } from "@/components/auth/login-form"

const TERMS_ACCEPTED_KEY = "rtf_terms_accepted"
const TERMS_VERSION_KEY = "rtf_terms_version"
const CURRENT_TERMS_VERSION = "1.0.0"

export default function LoginPage() {
  const router = useRouter()

  useEffect(() => {
    const termsAccepted = localStorage.getItem(TERMS_ACCEPTED_KEY)
    const termsVersion = localStorage.getItem(TERMS_VERSION_KEY)

    if (termsAccepted !== "true" || termsVersion !== CURRENT_TERMS_VERSION) {
      router.replace("/terms")
    }
  }, [router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-muted/10 p-4">
      <div className="w-full max-w-[440px] space-y-8">
        <div className="text-center space-y-6">
          <div className="inline-flex items-center justify-center">
            <Image
              src="/logo.png"
              alt="RTF Analyzer Logo"
              width={160}
              height={160}
              priority
              className="w-[160px] h-auto"
              style={{ filter: "drop-shadow(0 4px 6px rgb(0 0 0 / 0.05))" }}
            />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">RTF ANALYZER</h1>
            <p className="text-sm text-muted-foreground mt-2">Real-Time Forensic Analysis System</p>
          </div>
        </div>

        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <LoginForm />
        </div>

        <div className="text-center pt-4 border-t border-border/50">
          <p className="text-xs text-muted-foreground">
            Developer: <span className="font-semibold text-foreground">RIFAT AHMED</span>
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Contact: <span className="font-mono">01760502222</span>
          </p>
        </div>
      </div>
    </div>
  )
}
