import { submittedContact } from "@wix/crm";
import { createClient, OAuthStrategy } from "@wix/sdk";

// Resolve the client ID across dev/prod (.env.local for dev, runtime env in Wix Cloud).
function resolveClientId(): string | undefined {
  return (
    import.meta.env.WIX_CLIENT_ID ||
    import.meta.env.PUBLIC_WIX_CLIENT_ID ||
    (typeof process !== "undefined" ? process.env?.WIX_CLIENT_ID || process.env?.PUBLIC_WIX_CLIENT_ID : undefined)
  );
}

export interface ConsultSubmission {
  name: string;
  email: string;
  phone?: string;
  service?: string;
  goalFocus?: string;
  preferredMornings?: string;
  notes?: string;
  slotLabel?: string;
}

/** Build the contact-info payload (Wix CRM v3 shape) once. */
function buildContactInfo(input: ConsultSubmission) {
  const [first, ...rest] = (input.name || "").trim().split(/\s+/);
  const last = rest.join(" ");

  return {
    info: {
      name: { first: first || input.name, last: last || undefined },
      emails: { items: [{ tag: "MAIN", email: input.email }] },
      ...(input.phone ? { phones: { items: [{ tag: "MOBILE", phone: input.phone }] } } : {}),
    },
    contactComposerSource: "OTHER",
  } as any;
}

/**
 * Capture a consult submission as a Wix CRM contact. Tries the contextual
 * client (Wix Astro auto-injects per-request auth) and falls back to a manual
 * OAuth client constructed from WIX_CLIENT_ID — that covers both prod and dev.
 */
export async function captureConsultSubmission(input: ConsultSubmission): Promise<{ ok: boolean; contactId?: string; error?: string }> {
  const payload = buildContactInfo(input);

  let contextualErr: string | undefined;
  let manualErr: string | undefined;

  // ── Attempt 1: contextual SDK (production: Wix Astro auto-context) ──
  try {
    const res: any = await submittedContact.appendOrCreateContact(payload);
    const contactId = res?.identifier || res?.contactId || res?._id;
    return { ok: true, contactId };
  } catch (err) {
    contextualErr = (err as Error).message || String(err);
  }

  // ── Attempt 2: explicit OAuth client ──
  try {
    const clientId = resolveClientId();
    if (!clientId) throw new Error("WIX_CLIENT_ID not configured");
    const wix = createClient({
      modules: { submittedContact },
      auth: OAuthStrategy({ clientId }),
    });
    const res: any = await wix.submittedContact.appendOrCreateContact(payload);
    const contactId = res?.identifier || res?.contactId || res?._id;
    return { ok: true, contactId };
  } catch (err) {
    manualErr = (err as Error).message || String(err);
  }

  const combined = `contextual: ${contextualErr || "—"} | manual: ${manualErr || "—"}`;
  console.error("[wix-crm] capture failed:", combined);
  return { ok: false, error: combined };
}
