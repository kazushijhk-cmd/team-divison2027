export async function onRequestGet({ env }) {
  const raw = await env.TEAM_KV.get("app_state");
  return new Response(raw || JSON.stringify({ members: null, history: [] }), {
    headers: { "Content-Type": "application/json" }
  });
}

export async function onRequestPost({ request, env }) {
  const pass = request.headers.get("X-Admin-Pass");
  if (pass !== "freaks2026") {
    return new Response("Unauthorized", { status: 401 });
  }
  const body = await request.text();
  await env.TEAM_KV.put("app_state", body);
  return new Response(JSON.stringify({ ok: true }), {
    headers: { "Content-Type": "application/json" }
  });
}