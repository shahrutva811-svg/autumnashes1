import { getStore } from "@netlify/blobs";

const STORE_NAME = "gj-lions";
const KEY = "playing-xi";

// GET  -> returns the Playing XI map, e.g. { "2026-08-14": [{name:"..."}...] }
// POST -> replaces the whole map (send the full map as JSON in the body)
export default async (req) => {
  const store = getStore({ name: STORE_NAME });

  if (req.method === "GET") {
    const data = await store.get(KEY, { type: "json" });
    return Response.json(data || {});
  }

  if (req.method === "POST") {
    let map;
    try {
      map = await req.json();
    } catch (e) {
      return new Response("Invalid JSON body", { status: 400 });
    }
    if (!map || typeof map !== "object" || Array.isArray(map)) {
      return new Response("Body must be an object keyed by date", { status: 400 });
    }
    await store.setJSON(KEY, map);
    return Response.json({ ok: true });
  }

  return new Response("Method not allowed", { status: 405 });
};
