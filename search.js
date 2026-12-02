export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  if (req.method === "OPTIONS") return res.status(200).end();

  const { q = "", mode = "study" } = req.query;
  const query = String(q).trim();
  if (!query) return res.status(400).json({ error: "Missing query" });

  const geminiKey = (process.env.GEMINI_API_KEY || "").trim();

  async function safeFetch(url, options = {}, timeoutMs = 4500) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch(url, { ...options, signal: controller.signal });
      clearTimeout(timer);
      if (!response.ok) return null;
      return await response.json();
    } catch {
      clearTimeout(timer);
      return null;
    }
  }

  if (mode === "music") {
    const [lrclibData, mbData, aiMusic] = await Promise.all([
      safeFetch(`https://lrclib.net/api/search?q=${encodeURIComponent(query)}`, {
        headers: { "User-Agent": "AnchorStudyApp/1.0" }
      }),
      safeFetch(`https://musicbrainz.org/ws/2/recording/?query=${encodeURIComponent(query)}&fmt=json&limit=3`, {
        headers: { "User-Agent": "AnchorStudyApp/1.0" }
      }),
      geminiKey
        ? callGemini(
            geminiKey,
            `Return ONLY valid JSON (no markdown fences) for song query "${query}":
{
  "title": "Song Title",
  "artist": "Artist Name",
  "year": "Year",
  "album": "Album",
  "genres": ["Genre 1", "Genre 2"],
  "inspiration": "Origin and inspiration story.",
  "credits": ["Role — Person"],
  "meaning": "Thematic meaning.",
  "chords": {
    "key": "Key",
    "progression": "Progression",
    "pianoNotes": ["C4-E4-G4"],
    "guitarTabs": "Chords"
  }
}`
          )
        : Promise.resolve(null)
    ]);

    const bestLyrics = Array.isArray(lrclibData) && lrclibData.length > 0 ? lrclibData[0] : null;
    const mbRec = mbData?.recordings?.[0] || null;

    return res.status(200).json({
      source: aiMusic ? "gemini" : "archive",
      title: aiMusic?.title || bestLyrics?.trackName || mbRec?.title || query,
      artist: aiMusic?.artist || bestLyrics?.artistName || mbRec?.["artist-credit"]?.[0]?.name || "Unknown Artist",
      album: aiMusic?.album || bestLyrics?.albumName || "",
      year: aiMusic?.year || "",
      genres: aiMusic?.genres || ["Music"],
      inspiration: aiMusic?.inspiration || "No AI song note returned; check GEMINI_API_KEY in Vercel.",
      credits: aiMusic?.credits || [],
      meaning: aiMusic?.meaning || "",
      chords: aiMusic?.chords || {
        key: "A Minor",
        progression: "Am - F - C - G",
        pianoNotes: ["A3-C4-E4", "F3-A3-C4", "C4-E4-G4", "G3-B3-D4"],
        guitarTabs: "Am - F - C - G"
      },
      lyrics: bestLyrics?.plainLyrics || "No synced lyrics found in LRCLIB for this query."
    });
  }

  const aiResult = geminiKey
    ? await callGemini(
        geminiKey,
        `You are a study assistant for humanities, literature, philosophy, and psychology.
The user searched: "${query}" (could be a topic, book, thinker, or half-remembered poem line).
Return ONLY valid JSON (no markdown fences) with these exact keys:
{
  "canonicalTitle": "Title",
  "detectedPoemMatch": "If a poem line/quote, identify poem & poet, else empty string",
  "wing": "Philosophy | Literature | Psychology | Mysticism | Art & Cosmos",
  "essence": "Clear 3-sentence explanation.",
  "memoryAnchors": ["Point 1", "Point 2", "Point 3"],
  "philosophyVsLife": {
    "wrote": "What they wrote or argued.",
    "lived": "How they actually lived.",
    "paradox": "Contrast between writing and life."
  },
  "trajectory": [{"step": "Stage 1", "note": "Details"}],
  "subConcepts": ["Related Topic 1", "Related Topic 2", "Related Topic 3"]
}`
      )
    : null;

  const wikiSummary = await safeFetch(
    `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(aiResult?.canonicalTitle || query)}`
  );

  return res.status(200).json({
    source: aiResult ? "gemini" : geminiKey ? "gemini-empty-fallback" : "missing-key-fallback",
    title: aiResult?.canonicalTitle || wikiSummary?.title || query,
    detectedPoemMatch: aiResult?.detectedPoemMatch || "",
    wing: aiResult?.wing || "Library",
    essence: aiResult?.essence || wikiSummary?.extract || `Result for "${query}".`,
    memoryAnchors: aiResult?.memoryAnchors || [
      `Topic: ${aiResult?.canonicalTitle || wikiSummary?.title || query}`,
      aiResult ? "Generated via Gemini." : "Gemini did not return structured data—verify GEMINI_API_KEY and redeploy."
    ],
    philosophyVsLife: aiResult?.philosophyVsLife || {
      wrote: wikiSummary?.extract || `Ideas connected to ${query}.`,
      lived: "Real-world context varies by figure and era.",
      paradox: "Written ideas and everyday life often differ."
    },
    trajectory: aiResult?.trajectory || [{ step: query, note: "Explored in search" }],
    subConcepts: aiResult?.subConcepts || ["Consciousness & Epistemology", "Arthur Schopenhauer"]
  });
}

async function callGemini(apiKey, prompt) {
  const models = ["gemini-2.5-flash", "gemini-3.5-flash-lite"];
  for (const model of models) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7000);
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.35 }
          })
        }
      );
      clearTimeout(timer);
      if (!res.ok) continue;
      const data = await res.json();
      let raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
      raw = raw.replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/\s*```$/i, "").trim();
      const firstBrace = raw.indexOf("{");
      const lastBrace = raw.lastIndexOf("}");
      if (firstBrace !== -1 && lastBrace !== -1) {
        return JSON.parse(raw.slice(firstBrace, lastBrace + 1));
      }
    } catch {
      clearTimeout(timer);
    }
  }
  return null;
}