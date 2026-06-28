import { createClient, OAuthStrategy } from "@wix/sdk";
import { items } from "@wix/data";

/**
 * Server-side Wix CMS client. Used by Astro pages at SSR time to fetch dishes,
 * dietitians, testimonials and story blocks from the Wix CMS collections —
 * with a graceful fallback to local TS data if Wix returns nothing.
 *
 * Collection IDs are the slugs you create in the Wix dashboard (CMS → Collections).
 * They're case-sensitive.
 */
export function getCmsClient() {
  const clientId = import.meta.env.WIX_CLIENT_ID || import.meta.env.PUBLIC_WIX_CLIENT_ID;
  if (!clientId) throw new Error("WIX_CLIENT_ID not configured");
  return createClient({
    modules: { items },
    auth: OAuthStrategy({ clientId }),
  });
}

export interface CmsResult<T> {
  rows: T[];
  /** True if Wix returned data; false means the page is rendering from the static TS fallback */
  fromCms: boolean;
}

/** Query a collection and map each row through `transform`. Silent fallback to `fallback` if Wix has no rows or errors. */
export async function queryCollection<T>(
  collectionId: string,
  transform: (row: any) => T,
  fallback: T[],
  opts: { limit?: number; sortField?: string; sortAsc?: boolean } = {},
): Promise<CmsResult<T>> {
  try {
    const wix = getCmsClient();
    let q = wix.items.query(collectionId).limit(opts.limit ?? 50);
    if (opts.sortField) {
      q = opts.sortAsc === false ? q.descending(opts.sortField) : q.ascending(opts.sortField);
    }
    const result = await q.find();
    const rows = result.items || [];
    if (rows.length === 0) return { rows: fallback, fromCms: false };
    return { rows: rows.map(transform), fromCms: true };
  } catch (err) {
    // Collection doesn't exist yet, or token can't read it. Fall back silently.
    return { rows: fallback, fromCms: false };
  }
}
