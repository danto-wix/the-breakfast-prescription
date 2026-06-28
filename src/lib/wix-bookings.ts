import { createClient, OAuthStrategy } from "@wix/sdk";
import { services, availabilityTimeSlots } from "@wix/bookings";
import { redirects } from "@wix/redirects";

/**
 * Server-side Wix client. Uses the public OAuth client ID; runs on the SSR side
 * of Astro pages and on the API route that creates booking checkout sessions.
 */
export function getWixClient() {
  const clientId = import.meta.env.WIX_CLIENT_ID || import.meta.env.PUBLIC_WIX_CLIENT_ID;
  if (!clientId) {
    throw new Error("WIX_CLIENT_ID not configured in .env.local");
  }
  return createClient({
    modules: { services, availabilityTimeSlots, redirects },
    auth: OAuthStrategy({ clientId }),
  });
}

export interface AvailableSlot {
  /** Stable ID we round-trip through the form */
  id: string;
  /** ISO datetime of slot start in clinic timezone */
  startISO: string;
  /** Display fields */
  dayLabel: string;       // "Tue · 01 Jul"
  timeLabel: string;      // "09:00 AM"
  serviceId: string;
  resourceId?: string;
  /** Full slot payload to round-trip through checkout redirect */
  raw: any;
}

const FALLBACK_SLOTS: AvailableSlot[] = (() => {
  // Generate plausible slots starting tomorrow if Wix has no service set up yet.
  // The user can still submit; the API route falls back to mailto.
  const now = new Date();
  const out: AvailableSlot[] = [];
  const slotTimes = [[9, 0], [11, 30], [14, 0], [16, 15]];
  for (let day = 1; day <= 3; day++) {
    const d = new Date(now);
    d.setDate(now.getDate() + day);
    for (const [h, m] of slotTimes) {
      const s = new Date(d);
      s.setHours(h, m, 0, 0);
      out.push({
        id: `static-${day}-${h}-${m}`,
        startISO: s.toISOString(),
        dayLabel: s.toLocaleDateString("en-AU", { weekday: "short", day: "2-digit", month: "short" }),
        timeLabel: s.toLocaleTimeString("en-AU", { hour: "2-digit", minute: "2-digit" }),
        serviceId: "",
        raw: null,
      });
      if (out.length >= 6) return out;
    }
  }
  return out;
})();

/** Fetch the cafe's default booking service + the next batch of available slots. */
export async function getAvailableSlots(maxSlots = 6): Promise<{
  slots: AvailableSlot[];
  serviceId: string | null;
  serviceName: string | null;
  usingFallback: boolean;
}> {
  try {
    const wix = getWixClient();

    // 1. Find a bookings service (first one created for this site).
    const svcRes = await wix.services.queryServices().limit(1).find();
    const svc = svcRes.items?.[0];
    if (!svc?._id) {
      return { slots: FALLBACK_SLOTS, serviceId: null, serviceName: null, usingFallback: true };
    }

    // 2. Query the next 14 days of availability for that service.
    const from = new Date();
    const to = new Date();
    to.setDate(from.getDate() + 14);

    const avail = await wix.availabilityTimeSlots.listAvailabilityTimeSlots({
      serviceIds: [svc._id],
      fromLocalDate: from.toISOString().slice(0, 19),
      toLocalDate: to.toISOString().slice(0, 19),
      slotsPerDay: 4,
    } as any);

    const tz = (svc as any).schedule?.timeZone || "Australia/Melbourne";
    const rawSlots = (avail as any).availabilityTimeSlots || [];

    const slots: AvailableSlot[] = rawSlots.slice(0, maxSlots).map((s: any, i: number) => {
      const startISO = s.localStartDate || s.startDate || new Date().toISOString();
      const start = new Date(startISO);
      return {
        id: `wix-${i}-${startISO}`,
        startISO,
        dayLabel: start.toLocaleDateString("en-AU", {
          weekday: "short",
          day: "2-digit",
          month: "short",
          timeZone: tz,
        }),
        timeLabel: start.toLocaleTimeString("en-AU", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: tz,
        }),
        serviceId: svc._id!,
        raw: s,
      };
    });

    if (slots.length === 0) {
      return {
        slots: FALLBACK_SLOTS.map((s) => ({ ...s, serviceId: svc._id! })),
        serviceId: svc._id!,
        serviceName: svc.name || "Initial consult",
        usingFallback: true,
      };
    }

    return {
      slots,
      serviceId: svc._id!,
      serviceName: svc.name || "Initial consult",
      usingFallback: false,
    };
  } catch (err) {
    console.error("[wix-bookings] availability fetch failed:", (err as Error).message);
    return { slots: FALLBACK_SLOTS, serviceId: null, serviceName: null, usingFallback: true };
  }
}

/** Create a Wix Bookings checkout redirect for the selected slot.
 * Returns the URL to redirect the browser to. */
export async function createBookingRedirect(opts: {
  slotRaw: any;
  postFlowUrl: string;
  postFlowUrlError?: string;
}): Promise<string> {
  const wix = getWixClient();
  const session = await wix.redirects.createRedirectSession({
    bookingsCheckout: {
      slotAvailability: { slot: opts.slotRaw, bookable: true },
      timezone: "Australia/Melbourne",
    },
    callbacks: {
      postFlowUrl: opts.postFlowUrl,
      ...(opts.postFlowUrlError ? { errorUrl: opts.postFlowUrlError } : {}),
    },
  });
  const url =
    (session as any).redirectSession?.fullUrl ||
    (session as any).fullUrl;
  if (!url) throw new Error("No redirect URL returned by Wix");
  return url;
}
