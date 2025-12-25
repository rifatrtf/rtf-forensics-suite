"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Shield } from "lucide-react"

const TERMS_VERSION = "1.0.0"
const TERMS_ACCEPTED_KEY = "rtf_terms_accepted"
const TERMS_VERSION_KEY = "rtf_terms_version"

export default function TermsPage() {
  const router = useRouter()
  const [accepted, setAccepted] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)

  const handleAccept = () => {
    if (!accepted) return

    setIsProcessing(true)

    // Store acceptance in localStorage
    localStorage.setItem(TERMS_ACCEPTED_KEY, "true")
    localStorage.setItem(TERMS_VERSION_KEY, TERMS_VERSION)
    localStorage.setItem("rtf_terms_accepted_date", new Date().toISOString())

    // Redirect to login page
    router.push("/login")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-4xl">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <img src="/logo.png" alt="RTF Analyzer" className="w-24 h-auto" />
          </div>
          <CardTitle className="text-3xl font-bold">RTF ANALYZER</CardTitle>
          <CardDescription className="text-lg">Bangladesh Police Intelligence System</CardDescription>
          <div className="mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Shield className="h-4 w-4" />
            <span>Terms & Conditions - Version {TERMS_VERSION}</span>
          </div>
        </CardHeader>

        <CardContent>
          <ScrollArea className="h-[400px] w-full rounded-md border p-6">
            <div className="space-y-6 text-sm">
              <section>
                <h3 className="text-lg font-semibold mb-3">1. Introduction and Scope</h3>
                <p className="text-muted-foreground leading-relaxed">
                  The RTF ANALYZER system is a specialized intelligence and telecommunications data analysis platform
                  operated by and for the Bangladesh Police. By accessing this system, you acknowledge that you are
                  authorized personnel and agree to comply with all applicable laws, regulations, and departmental
                  policies of the People's Republic of Bangladesh.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">2. Authorized Use Only</h3>
                <p className="text-muted-foreground leading-relaxed">
                  This system is restricted to authorized law enforcement personnel only. Unauthorized access, use,
                  modification, or disclosure of system data is strictly prohibited and may result in criminal
                  prosecution under the Information and Communication Technology Act, 2006 (amended 2013) and other
                  applicable laws of Bangladesh.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">3. Data Handling and Privacy</h3>
                <p className="text-muted-foreground leading-relaxed">
                  You acknowledge that this system processes sensitive telecommunications data, including Call Detail
                  Records (CDR), tower dump information, and geolocation intelligence. All data must be handled in
                  accordance with:
                </p>
                <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-muted-foreground">
                  <li>Bangladesh Telecommunication Regulation Act, 2001</li>
                  <li>Digital Security Act, 2018</li>
                  <li>Relevant Bangladesh Police operational guidelines</li>
                  <li>Court orders and legal warrants when applicable</li>
                </ul>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">4. User Responsibilities</h3>
                <p className="text-muted-foreground leading-relaxed mb-2">
                  As an authorized user, you are responsible for:
                </p>
                <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                  <li>Maintaining the confidentiality of your login credentials</li>
                  <li>Using the system solely for legitimate law enforcement purposes</li>
                  <li>Ensuring all data queries are legally justified and properly documented</li>
                  <li>Reporting any unauthorized access or security incidents immediately</li>
                  <li>Complying with all audit and logging requirements</li>
                </ul>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">5. Audit and Monitoring</h3>
                <p className="text-muted-foreground leading-relaxed">
                  All system activities are logged and monitored. User actions, data queries, and access patterns are
                  recorded for audit, security, and compliance purposes. These logs may be reviewed by authorized
                  supervisors and may be used as evidence in legal proceedings if necessary.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">6. Prohibited Activities</h3>
                <p className="text-muted-foreground leading-relaxed mb-2">
                  The following activities are strictly prohibited:
                </p>
                <ul className="list-disc list-inside ml-4 space-y-1 text-muted-foreground">
                  <li>Unauthorized disclosure of system data to third parties</li>
                  <li>Using system data for personal benefit or non-official purposes</li>
                  <li>Attempting to circumvent security measures or access controls</li>
                  <li>Sharing login credentials with unauthorized individuals</li>
                  <li>Downloading or exporting data without proper authorization</li>
                </ul>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">7. Session Management</h3>
                <p className="text-muted-foreground leading-relaxed">
                  User sessions are managed using secure, encrypted cookies with HTTPOnly and Secure flags. Sessions
                  expire after a period of inactivity. You must log out when finished using the system, especially when
                  using shared or public computers.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">8. Disciplinary Action</h3>
                <p className="text-muted-foreground leading-relaxed">Violation of these terms may result in:</p>
                <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-muted-foreground">
                  <li>Immediate suspension of system access</li>
                  <li>Internal departmental disciplinary proceedings</li>
                  <li>Criminal prosecution under applicable Bangladesh laws</li>
                  <li>Civil liability for damages resulting from misuse</li>
                </ul>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">9. Updates to Terms</h3>
                <p className="text-muted-foreground leading-relaxed">
                  These Terms & Conditions may be updated periodically to reflect changes in law, policy, or system
                  functionality. When terms are updated, you will be required to review and accept the new terms before
                  accessing the system. Continued use of the system constitutes acceptance of updated terms.
                </p>
              </section>

              <section>
                <h3 className="text-lg font-semibold mb-3">10. Acknowledgment</h3>
                <p className="text-muted-foreground leading-relaxed">By accepting these terms, you confirm that:</p>
                <ul className="list-disc list-inside ml-4 mt-2 space-y-1 text-muted-foreground">
                  <li>You have read and understood all terms and conditions</li>
                  <li>You are authorized to access this system</li>
                  <li>You agree to comply with all stated requirements and restrictions</li>
                  <li>You understand the legal and professional consequences of non-compliance</li>
                </ul>
              </section>

              <section className="mt-8 p-4 bg-muted rounded-lg">
                <p className="text-sm font-medium">Developed and Maintained by: Bangladesh Police</p>
                <p className="text-xs text-muted-foreground mt-1">
                  For technical support or security concerns, contact your system administrator.
                </p>
              </section>
            </div>
          </ScrollArea>
        </CardContent>

        <CardFooter className="flex flex-col gap-4">
          <div className="flex items-start gap-3 w-full">
            <Checkbox
              id="terms-accept"
              checked={accepted}
              onCheckedChange={(checked) => setAccepted(checked as boolean)}
              className="mt-1"
            />
            <label htmlFor="terms-accept" className="text-sm leading-relaxed cursor-pointer select-none">
              I have read, understood, and agree to comply with all Terms & Conditions stated above. I acknowledge that
              I am authorized personnel and will use this system solely for legitimate law enforcement purposes in
              accordance with Bangladesh law.
            </label>
          </div>

          <div className="flex gap-3 w-full">
            <Button onClick={handleAccept} disabled={!accepted || isProcessing} className="flex-1" size="lg">
              {isProcessing ? "Processing..." : "Accept and Continue to Login"}
            </Button>
          </div>

          <p className="text-xs text-center text-muted-foreground">
            Version {TERMS_VERSION} | Effective Date: January 2025
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}
