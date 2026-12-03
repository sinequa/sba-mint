import { Audit, AuditEventType, isAuthenticated, warn } from "@sinequa/atomic";

/**
 * Logs the `Search_Exit_Logout` audit event, as the legacy search SBA did (ES-29560).
 *
 * Await it before calling `logout()`: once the session cookie is deleted the server can no longer
 * attribute the event to the user. It never rejects, so a failed audit call doesn't block the logout.
 */
export async function notifyLogout(): Promise<void> {
  if (!isAuthenticated()) return;
  try {
    await Audit.notify({ type: AuditEventType.Search_Exit_Logout });
  } catch (err) {
    warn("Search_Exit_Logout audit event failed", err);
  }
}
