import { getStore } from "@netlify/blobs";

const STORE_NAME = "gj-lions";
const KEY = "responses";

// GET  -> returns the full array of submitted responses
// POST -> appends one response (send the entry as JSON in the body)
export default async (req) => {
  const store = getStore({ name: STORE_NAME });

  if (req.method === "GET") {
    const data = await store.get(KEY, { type: "json" });
    return Response.json(data || []);
  }

  if (req.method === "POST") {
    let entry;
    try {
      entry = await req.json();
    } catch (e) {
      return new Response("Invalid JSON body", { status: 400 });
    }
    if (!entry || !entry.name) {
      return new Response("Missing required fields", { status: 400 });
    }
    const current = (await store.get(KEY, { type: "json" })) || [];
    current.push(entry);
    await store.setJSON(KEY, current);
    return Response.json({ ok: true });
  }

  return new Response("Method not allowed", { status: 405 });
};
