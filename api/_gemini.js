// Shared Gemini call: retry briefly, then fall back to other models when one is busy.
// The leading underscore stops Vercel treating this file as a route.
const MAIN = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

module.exports = async (prompt, budget) => {
  if (!process.env.GEMINI_API_KEY) throw new Error("GEMINI_API_KEY is not set in Vercel");
  const end = Date.now() + budget;
  const tries = [MAIN, MAIN, ...["gemini-3.1-flash-lite", "gemini-3.6-flash"].filter(m => m !== MAIN)];
  let last;
  for (const [n, model] of tries.entries()) {
    if (n) await new Promise(ok => setTimeout(ok, 1000 * n + Math.random() * 500));
    const left = end - Date.now();
    if (left < 3000) break;
    try {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: "application/json" } }),
        signal: AbortSignal.timeout(Math.min(left, 20000)),
      });
      const d = await r.json();
      if (!r.ok) throw Object.assign(new Error(`Gemini returned ${r.status}: ${d.error?.message}`), { status: r.status });
      return JSON.parse(d.candidates[0].content.parts.map(p => p.text || "").join(""));
    } catch (e) {
      last = e;
      // a bad key or bad request will fail the same way on every model
      if ([400, 401, 403].includes(e.status)) break;
    }
  }
  if (!last?.status || last.status === 429 || last.status >= 500)
    throw new Error("Gemini is busy right now. Please try again in a minute.");
  throw last;
};
