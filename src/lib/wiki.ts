import { LatLng } from "leaflet";

export type WikipediaPagesResponse = {
    batchcomplete?: string;
    continue?: Record<string, string>;
    query?: {
        pages?: Record<string, WikiPageRaw>;
        geosearch?: Array<{
            pageid: number;
            title: string;
            lat: number;
            lon: number;
            dist?: number;
            primary?: string;
        }>;
    };
};

export type WikiPageRaw = {
    pageid: number;
    ns?: number;
    title: string;
    index?: number;
    description?: string;
    descriptionsource?: string;
    thumbnail?: { source: string; width: number; height: number };
    pageimage?: string;
    coordinates?: Array<{
        lat: number;
        lon: number;
        primary?: string;
        globe?: string;
    }>;
};

export type Poi = {
    pageid: number;
    title: string;
    description: string;
    thumbnailUrl?: string;
    latlng: LatLng;
};

export type FetchNearbyOptions = {
    lang?: string;
    radius?: number;
    limit?: number;
    thumbSize?: number;
    signal?: AbortSignal;
};

function mergePage(a: WikiPageRaw | undefined, b: WikiPageRaw): WikiPageRaw {
    if (!a) return b;
    return {
        ...a,
        ...b,
        description: b.description ?? a.description,
        thumbnail: b.thumbnail ?? a.thumbnail,
        pageimage: b.pageimage ?? a.pageimage,
        coordinates: b.coordinates ?? a.coordinates,
        index:
            (a.index ?? b.index) !== undefined
                ? Math.min(a.index ?? 1e9, b.index ?? 1e9)
                : undefined,
    };
}

export async function fetchAllNearbyPages(
    center: LatLng,
    opts: FetchNearbyOptions = {},
): Promise<Map<number, WikiPageRaw>> {
    const {
        lang = "de",
        radius = 10_000,
        limit = 50,
        maxPages = 500,
        thumbSize = 60,
        signal,
    } = opts;

    const base = `https://${lang}.wikipedia.org/w/api.php`;

    const baseParams = new URLSearchParams({
        action: "query",
        generator: "geosearch",
        ggscoord: `${center.lat}|${center.lng}`,
        ggsradius: String(radius),
        ggslimit: String(limit),
        prop: "coordinates|pageimages|description",
        coprimary: "primary",
        colimit: "max",
        piprop: "thumbnail|name",
        pithumbsize: String(thumbSize),
        pilimit: "max",
        format: "json",
        origin: "*",
    });

    const pages = new Map<number, WikiPageRaw>();
    let cont: Record<string, string> | undefined;

    while (true) {
        const params = new URLSearchParams(baseParams);
        if (cont) {
            for (const [k, v] of Object.entries(cont)) params.set(k, v);
        }

        const res = await fetch(`${base}?${params.toString()}`, { signal });
        if (!res.ok) throw new Error(`Wikipedia request failed: ${res.status}`);

        const data = (await res.json()) as WikipediaPagesResponse;

        const batchPages = Object.values(data.query?.pages ?? {});
        for (const p of batchPages) {
            const prev = pages.get(p.pageid);
            pages.set(p.pageid, mergePage(prev, p));
            if (pages.size >= maxPages) break;
        }

        if (pages.size >= maxPages) break;

        cont = data.continue;
        if (!cont) break;
    }

    return pages;
}

export function mapPagesToPois(pages: Map<number, WikiPageRaw>): Poi[] {
    const list = Array.from(pages.values());

    return list
        .map((p) => {
            const c = p.coordinates?.[0];
            if (!c) return null;
            return {
                pageid: p.pageid,
                title: p.title,
                description: p.description ?? "",
                thumbnailUrl: p.thumbnail?.source,
                latlng: new LatLng(c.lat, c.lon),
            } as Poi;
        })
        .filter((x): x is Poi => x !== null);
}
