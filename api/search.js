export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  if (req.method === "OPTIONS") return res.status(200).end();

  const { q = "", mode = "study", guests = "", lens = "work" } = req.query;
  const query = String(q).trim();
  const headerKey = String(req.headers["x-gemini-key"] || "").trim();
  const geminiKey = headerKey || (process.env.GEMINI_API_KEY || "").trim();

  if (!query) return res.status(400).json({ error: "Missing query" });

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

  // =========================================================================
  // 1. EXECUTIVE ROUNDTABLE (ANY NAMES + ANY TOPIC)
  // =========================================================================
  if (mode === "roundtable") {
    const guestList = guests
      ? guests.split(",").map((g) => g.trim()).filter(Boolean)
      : ["Rumi", "Kabir", "Buddha"];

    const lensInstruction =
      lens === "life"
        ? "Each figure MUST speak candidly from their ACTUAL LIVED BIOGRAPHY—their human struggles, relationships, contradictions, and real-world experience rather than idealized slogans."
        : "Each figure MUST speak from their PUBLISHED WORK, POETRY, OR PHILOSOPHY—their core teachings, metaphors, and worldview.";

    const aiTable = geminiKey
      ? await callGemini(
          geminiKey,
          `Host an Executive Roundtable dialogue.
Topic placed on the table: "${query}"
Seated participants: ${guestList.join(", ")}
Lens: ${lensInstruction}

Return ONLY valid JSON (no markdown fences):
{
  "topic": "${query}",
  "lens": "${lens}",
  "voices": [
    {
      "name": "Participant Name",
      "role": "Tradition / Era",
      "take": "3-4 vivid sentences giving their authentic perspective on '${query}'.",
      "replyToTable": "1-2 sentences responding directly to another guest seated at the table."
    }
  ],
  "synthesis": "3-4 sentences synthesizing how these perspectives converge and illuminate '${query}'."
}`
        )
      : null;

    if (aiTable && Array.isArray(aiTable.voices)) {
      return res.status(200).json({ source: "gemini", ...aiTable });
    }

    return res.status(200).json({
      source: "fallback",
      topic: query,
      lens,
      voices: guestList.map((name, idx) => ({
        name,
        role: "Seated at the Table",
        take:
          lens === "life"
            ? `Speaking from lived experience rather than abstract theory, ${name} approaches "${query}" through personal vulnerability, daily friction, and hard-won clarity.`
            : `Speaking from their core teachings and creative body of work, ${name} frames "${query}" through inner awareness, devotion, and human perception.`,
        replyToTable: `Turning to ${guestList[(idx + 1) % guestList.length]}: "${query}" asks us to look past surface habits into what truly endures.`
      })),
      synthesis: `Around "${query}", bringing ${guestList.join(", ")} together shows how differing traditions illuminate blind spots in one another.`
    });
  }

  // =========================================================================
  // 2. MUSIC SANCTUARY
  // =========================================================================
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
            `Return ONLY valid JSON (no markdown fences) for song or lyric query "${query}":
{
  "title": "Exact Song Title",
  "artist": "Exact Artist",
  "year": "Year",
  "album": "Album",
  "genres": ["Genre 1", "Subgenre 2"],
  "inspiration": "2-3 sentences on the song's origin, inspiration, and recording story.",
  "credits": ["Person — Instrument/Role"],
  "meaning": "3 sentences on the poetic and emotional meaning.",
  "chords": {
    "key": "Key",
    "progression": "Chords",
    "pianoNotes": ["A3-C4-E4", "F3-A3-C4", "C4-E4-G4", "G3-B3-D4"],
    "guitarTabs": "Guitar voicings"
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
      artist: aiMusic?.artist || bestLyrics?.artistName || mbRec?.["artist-credit"]?.[0]?.name || "Artist",
      album: aiMusic?.album || bestLyrics?.albumName || "",
      year: aiMusic?.year || "",
      genres: aiMusic?.genres || ["Music"],
      inspiration: aiMusic?.inspiration || "Archival liner notes and recording history.",
      credits: aiMusic?.credits || [],
      meaning: aiMusic?.meaning || "",
      chords: aiMusic?.chords || {
        key: "A Minor",
        progression: "Am - F - C - G",
        pianoNotes: ["A3-C4-E4", "F3-A3-C4", "C4-E4-G4", "G3-B3-D4"],
        guitarTabs: "Am (x02210) -> F (133211) -> C (x32010) -> G (320003)"
      },
      lyrics: bestLyrics?.plainLyrics || "Full synced lyrics not indexed in LRCLIB for this track—use the embedded player to listen on-page."
    });
  }

  // =========================================================================
  // 3. COMPREHENSIVE RESEARCH DOSSIER + MENTAL MAP
  // =========================================================================
  const [wikiSummary, openAlex, aiResult] = await Promise.all([
    safeFetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(query)}`),
    safeFetch(`https://api.openalex.org/works?search=${encodeURIComponent(query)}&per-page=3`),
    geminiKey
      ? callGemini(
          geminiKey,
          `You are a comprehensive research librarian and ADHD-friendly teacher.
The user entered: "${query}" (which may be an entire discipline like "Literary Criticism", a thinker, a book, or a poem fragment).
Create a complete, self-contained research project dossier so the user does NOT need to leave for Google.
Return ONLY valid JSON (no markdown fences) with these exact keys:
{
  "canonicalTitle": "Exact Canonical Topic Title",
  "detectedPoemMatch": "If input is a verse/quote fragment, identify exact Poem Title and Poet; otherwise empty string",
  "wing": "Philosophy | Literature | Psychology | Mysticism | Art & Cosmos",
  "essence": "Clear, rich 4-sentence overview explaining what it is, where it started, and why it matters.",
  "memoryAnchors": ["Core pillar 1", "Core pillar 2", "Core pillar 3"],
  "dossier": {
    "origins": "2-3 sentences on where and how this field/idea began historically.",
    "contributors": "2-3 sentences naming the major thinkers, writers, or founders and what each contributed.",
    "applications": "2-3 sentences on where and how it is applied in reading, culture, or daily life today."
  },
  "philosophyVsLife": {
    "wrote": "Core theoretical principles or ideals (2-3 sentences).",
    "lived": "How its founders/practitioners actually lived or how it plays out in messy human reality (2-3 sentences).",
    "paradox": "1-sentence insight bridging theory and lived reality."
  },
  "mentalMap": [
    {"branch": "Origins", "detail": "Short 3-5 word node"},
    {"branch": "Key Voices", "detail": "Short 3-5 word node"},
    {"branch": "Core Method", "detail": "Short 3-5 word node"},
    {"branch": "Modern Use", "detail": "Short 3-5 word node"}
  ],
  "storyboard": [
    {"title": "Act I: Where It Started", "text": "2 sentences on historical roots."},
    {"title": "Act II: Major Contributors & Ideas", "text": "2 sentences on central thinkers and breakthroughs."},
    {"title": "Act III: Where It Is Applied Today", "text": "2 sentences on real-world relevance."}
  ],
  "trajectory": [
    {"step": "Foundations & Origins", "note": "Where it started"},
    {"step": "Key Contributors & Turning Points", "note": "Major figures and shifts"},
    {"step": "Modern Applications", "note": "Where it is most applied today"}
  ],
  "subConcepts": ["Connected Branch 1", "Connected Branch 2", "Connected Branch 3", "Connected Branch 4"],
  "quizQuestion": {
    "question": "1 thoughtful active-recall question on this topic",
    "answer": "Clear, concise model answer"
  }
}`
        )
      : Promise.resolve(null)
  ]);

  const papers = (openAlex?.results || []).map((w) => ({
    title: w.title,
    year: w.publication_year,
    url: w.doi || w.id
  }));

  return res.status(200).json({
    source: aiResult ? "gemini" : "wikipedia-openalex",
    title: aiResult?.canonicalTitle || wikiSummary?.title || query,
    detectedPoemMatch: aiResult?.detectedPoemMatch || "",
    wing: aiResult?.wing || "Research Dossier",
    essence: aiResult?.essence || wikiSummary?.extract || `Comprehensive overview of ${query}.`,
    memoryAnchors: aiResult?.memoryAnchors || [
      `Subject: ${aiResult?.canonicalTitle || wikiSummary?.title || query}`,
      "Explore Origins, Contributors, and Applications in the tabs below.",
      "Click any node in the Visual Mental Map on the right to branch out."
    ],
    dossier: aiResult?.dossier || {
      origins: wikiSummary?.extract || `Historical foundations of ${query}.`,
      contributors: "Key scholars, writers, and practitioners who shaped this field.",
      applications: "Applied across literature, cultural analysis, and critical inquiry."
    },
    philosophyVsLife: aiResult?.philosophyVsLife || {
      wrote: wikiSummary?.extract || `Core principles of ${query}.`,
      lived: "Real-world practice often reveals tensions that pure theory overlooks.",
      paradox: "Concepts come alive when tested against lived human experience."
    },
    mentalMap: aiResult?.mentalMap || [
      { branch: "Origins", detail: "Historical Roots" },
      { branch: "Key Voices", detail: "Major Thinkers" },
      { branch: "Core Method", detail: "Central Lens" },
      { branch: "Modern Use", detail: "Applied Today" }
    ],
    storyboard: aiResult?.storyboard || [
      { title: "Act I: Origins", text: wikiSummary?.extract?.slice(0, 220) || `Exploring ${query}.` },
      { title: "Act II: Core Ideas", text: "Examining key contributors and methods." },
      { title: "Act III: Applications", text: "Seeing how this field illuminates texts and life today." }
    ],
    trajectory: aiResult?.trajectory || [{ step: query, note: "Explored in dossier" }],
    subConcepts: aiResult?.subConcepts || ["Consciousness & Epistemology", "Arthur Schopenhauer", "The Lord of the Rings by J.R.R. Tolkien"],
    papers,
    quizQuestion: aiResult?.quizQuestion || {
      question: `What are the origins and main applications of ${aiResult?.canonicalTitle || query}?`,
      answer: aiResult?.essence || wikiSummary?.extract || "Review the 5-Second Memory Anchor above."
    }
  });
}

async function callGemini(apiKey, prompt) {
  const models = ["gemini-2.5-flash", "gemini-3.5-flash-lite"];
  for (const model of models) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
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
