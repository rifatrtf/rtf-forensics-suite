import { query } from "./db"
import { getSession } from "./session"

export async function logAudit(
  action: string,
  details: string,
  ipAddress?: string,
  entityType?: string,
  entityId?: number,
) {
  const session = await getSession()

  try {
    await query(
      `INSERT INTO audit_logs (user_id, action, entity_type, entity_id, ip_address, changes, status, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, NOW())`,
      [
        session?.userId || null,
        action,
        entityType || null,
        entityId || null,
        ipAddress || "unknown",
        JSON.stringify({ details }),
        "success",
      ],
    )
  } catch (error) {
    console.error("Failed to create audit log:", error)
  }
}

export async function logLoginHistory(
  userId: number,
  ipAddress: string,
  userAgent: string,
  status: "success" | "failed",
  sessionId?: string,
  failureReason?: string,
) {
  try {
    await query(
      `INSERT INTO login_history (user_id, ip_address, user_agent, login_status, session_id, failure_reason, login_time)
       VALUES ($1, $2, $3, $4, $5, $6, NOW())`,
      [userId, ipAddress, userAgent, status, sessionId || null, failureReason || null],
    )
  } catch (error) {
    console.error("Failed to log login history:", error)
  }
}
