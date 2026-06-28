import type { APIRoute } from "astro";
import { getAvailableSlots, createBookingRedirect } from "../../lib/wix-bookings";
import { captureConsultSubmission } from "../../lib/wix-crm";

export const prerender = false;

/** POST /api/create-booking
 *  Body (form-encoded or JSON): { slotId, name, email, phone?, goalFocus?, notes? }
 *  Returns: 303 redirect to Wix checkout, OR { ok, redirectUrl } JSON if Accept: application/json
 */
export const POST: APIRoute = async ({ request, url: reqUrl }) => {
  // Wix's edge strips protocol info — force https everywhere except local dev
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host") || reqUrl.host;
  const proto = host.startsWith("localhost") || host.startsWith("127.") ? "http" : "https";
  const url = new URL(`${proto}://${host}${reqUrl.pathname}`);

  let body: Record<string, string> = {};

  const ct = request.headers.get("content-type") || "";
  try {
    if (ct.includes("application/json")) {
      body = await request.json();
    } else {
      const form = await request.formData();
      form.forEach((v, k) => {
        body[k] = body[k] ? `${body[k]}, ${v}` : String(v);
      });
    }
  } catch {
    return json({ ok: false, error: "Bad request body" }, 400);
  }

  const slotId = body.slotId;
  const name = body.name?.trim();
  const email = body.email?.trim();
  if (!slotId || !name || !email) {
    return json(
      { ok: false, error: "Missing required field (slot, name, or email)." },
      400,
    );
  }

  try {
    const { slots, usingFallback } = await getAvailableSlots(20);
    const picked = slots.find((s) => s.id === slotId);

    if (!picked) {
      return json(
        { ok: false, error: "That slot is no longer available. Reload and pick another." },
        409,
      );
    }

    const slotLabel = `${picked.dayLabel} · ${picked.timeLabel}`;

    // Capture every consult submission as a Wix CRM contact so the cafe team
    // sees it in Dashboard → Contacts/Inbox. Runs regardless of which mode we end up in.
    const capture = await captureConsultSubmission({
      name,
      email,
      phone: body.phone,
      service: body.service,
      goalFocus: body.goalFocus,
      preferredMornings: body.preferredMornings,
      notes: body.notes,
      slotLabel,
    });
    if (!capture.ok) {
      console.warn("[wix-crm] could not capture, continuing:", capture.error);
    }
    // Echo the CRM error into the JSON response (debug aid; can remove later)
    const crmDebug = { capturedToCrm: capture.ok, contactId: capture.contactId, crmError: capture.error };

    // Wix Bookings service configured → redirect to Wix checkout
    if (!usingFallback && picked.raw && picked.serviceId) {
      const postFlowUrl = new URL("/book?confirmed=1", url).toString();
      const redirectUrl = await createBookingRedirect({
        slotRaw: picked.raw,
        postFlowUrl,
      });
      return wantsJson(request)
        ? json({ ok: true, redirectUrl, mode: "wix", ...crmDebug })
        : Response.redirect(redirectUrl, 303);
    }

    // Fallback: confirm locally — but the contact IS in Wix CRM now
    console.log("[booking] received (CRM capture only):", { name, email, slotId, contactId: capture.contactId });
    const params = new URLSearchParams({
      ok: "1",
      name,
      when: slotLabel,
    });
    const localSuccess = new URL("/book?" + params.toString(), url).toString();
    return wantsJson(request)
      ? json({ ok: true, redirectUrl: localSuccess, mode: "crm", ...crmDebug })
      : Response.redirect(localSuccess, 303);
  } catch (err) {
    const msg = (err as Error).message || "Unknown error";
    console.error("[booking] create-booking failed:", msg);
    return json({ ok: false, error: msg }, 500);
  }
};

function wantsJson(req: Request) {
  return (req.headers.get("accept") || "").includes("application/json");
}

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json" },
  });
}
