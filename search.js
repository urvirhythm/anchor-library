export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  if (req.method === "OPTIONS") return res.status(200).end();

  const { q = "", mode = "study" } = req.query;
  const query = String(q).trim();
  if (!query) return res.status(400).json({ error: "Missing query" });

  const geminiKey = process.env.GEMINI_API_KEY || "";

  // Helper with strict 4.5s timeout so nothing ever hangs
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
  // MODE 1: MUSIC SANCTUARY (Lyrics via LRCLIB + Credits + Gemini Deep Dive)
  // =========================================================================
  if (mode === "music") {
    const [lrclibData, mbData, aiMusic] = await Promise.all([
      safeFetch(`https://lrclib.net/api/search?q=${encodeURIComponent(query)}`, {
        headers: { "User-Agent": "AnchorStudyApp/1.0 (https://vercel.app)" }
      }),
      safeFetch(`https://musicbrainz.org/ws/2/recording/?query=${encodeURIComponent(query)}&fmt=json&limit=3`, {
        headers: { "User-Agent": "AnchorStudyApp/1.0 (https://vercel.app)" }
      }),
      geminiKey
        ? callGemini(
            geminiKey,
            `You are a music historian and poet. The user searched: "${query}" (this may be a song title, artist, or a half-remembered lyric line).
Return ONLY valid JSON with these exact keys:
{
  "title": "Exact Song Title",
  "artist": "Exact Artist or Band",
  "year": "Release Year",
  "album": "Album Name",
  "genres": ["Genre 1", "Subgenre 2"],
  "inspiration": "2-3 vivid sentences on where the idea came from, literary/philosophical inspiration, and where it was recorded or first performed.",
  "credits": ["Member 1 — Role/Instrument", "Member 2 — Role/Instrument"],
  "meaning": "3-4 sentences unpacking the emotional and poetic meaning of the song.",
  "chords": {
    "key": "e.g., A Minor",
    "progression": "e.g., Am - F - C - G",
    "pianoNotes": ["A3-C4-E4", "F3-A3-C4", "C4-E4-G4", "G3-B3-D4"],
    "guitarTabs": "Am (x02210) -> F (133211) -> C (x32010) -> G (320003)"
  },
  "spotifySearchQuery": "Exact track artist query",
  "youtubeSearchQuery": "Exact track artist official audio"
}`
          )
        : Promise.resolve(null)
    ]);

    const bestLyrics = Array.isArray(lrclibData) && lrclibData.length > 0 ? lrclibData[0] : null;
    const mbRecording = mbData?.recordings?.[0] || null;

    return res.status(200).json({
      title: aiMusic?.title || bestLyrics?.trackName || mbRecording?.title || query,
      artist: aiMusic?.artist || bestLyrics?.artistName || mbRecording?.["artist-credit"]?.[0]?.name || "Unknown Artist",
      album: aiMusic?.album || bestLyrics?.albumName || mbRecording?.releases?.[0]?.title || "",
      year: aiMusic?.year || (mbRecording?.["first-release-date"] || "").slice(0, 4),
      genres: aiMusic?.genres || ["Art Pop", "Atmospheric"],
      inspiration: aiMusic?.inspiration || "Synthesized from archival liner notes and performance records.",
      credits: aiMusic?.credits || ["Vocals, Keys & Arrangement — Primary Recording Lineup"],
      meaning: aiMusic?.meaning || "An exploration of memory, longing, and inner perception.",
      chords: aiMusic?.chords || {
        key: "D Minor",
        progression: "Dm - Bb - F - C",
        pianoNotes: ["D3-F3-A3", "Bb2-D3-F3", "F3-A3-C4", "C3-E3-G3"],
        guitarTabs: "Dm (xx0231) -> Bb (x13331) -> F (133211) -> C (x32010)"
      },
      lyrics: bestLyrics?.plainLyrics || "Full synced lyrics not indexed in LRCLIB for this track—use the embedded player or search by lyric snippet above.",
      youtubeSearchQuery: aiMusic?.youtubeSearchQuery || `${bestLyrics?.trackName || query} ${bestLyrics?.artistName || ""} official`
    });
  }

  // =========================================================================
  // MODE 2: STUDY & POEM DETECTIVE (Gemini + Wikipedia Full Text + OpenAlex)
  // =========================================================================
  const aiStudy = geminiKey
    ? await callGemini(
        geminiKey,
        `You are an ADHD-friendly tutor and literary-philosophical guide. The user entered: "${query}" (which could be a concept, philosopher, book, or a half-remembered line from a poem).
Return ONLY valid JSON with these exact keys:
{
  "canonicalTitle": "Exact Concept, Work, or Poem Title",
  "detectedPoemMatch": "If input is a verse/quote fragment, identify exact Poem Title, Author, and quote context; otherwise empty string",
  "wing": "One of: consciousness | mysticism | philosophy | literature | cosmos",
  "moodPreset": "One of: mandala | forest | rain | starfield | botanical | arches",
  "soundPreset": "One of: om | harp | nocturne | cosmic | rain | bowl",
  "essence": "Clear, calm, metaphor-rich 3-sentence summary in the style of The School of Life.",
  "memoryAnchors": ["Short takeaway 1", "Short takeaway 2", "Short takeaway 3"],
  "philosophyVsLife": {
    "wrote": "What they wrote, preached, or idealized in their work (2-3 sentences).",
    "lived": "How they actually lived day-to-day, their quirks, contradictions, and human reality (2-3 sentences).",
    "paradox": "1-sentence insight bridging the gap between their ideas and their life."
  },
  "trajectory": [
    {"step": "Origin / Earlier Work", "note": "How it started"},
    {"step": "Core Work / Turning Point", "note": "The breakthrough"},
    {"step": "Modern Legacy", "note": "How it connects to the world today"}
  ],
  "subConcepts": ["Connected Branch 1", "Connected Branch 2", "Connected Branch 3", "Connected Branch 4"],
  "videoLectures": [
    {"title": "Comprehensive Lecture Title", "trajectoryNote": "Focus on origins & core argument", "searchQuery": "exact youtube lecture search"}
  ],
  "booksAndAudiobooks": [
    {"title": "Primary Book or Audiobook", "type": "Audiobook / Primary Text", "why": "Why this explores the branch best"}
  ]
}`
      )
    : null;

  const lookupTitle = aiStudy?.canonicalTitle || query;

  // Parallel Wikipedia Full-Text Search + OpenAlex Scholarly Articles
  const [wikiSearch, openAlex] = await Promise.all([
    safeFetch(`https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(lookupTitle)}&utf8=&format=json&origin=*`),
    safeFetch(`https://api.openalex.org/works?search=${encodeURIComponent(lookupTitle)}&per-page=3`)
  ]);

  const topWikiTitle = wikiSearch?.query?.search?.[0]?.title || lookupTitle;
  const wikiExtract = await safeFetch(
    `https://en.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&titles=${encodeURIComponent(topWikiTitle)}&format=json&origin=*`
  );

  const pages = wikiExtract?.query?.pages || {};
  const pageObj = Object.values(pages)[0] || {};
  const fullText = pageObj.extract || "";
  const sections = parseWikiSections(fullText);

  const papers = (openAlex?.results || []).map((w) => ({
    title: w.title,
    year: w.publication_year,
    url: w.doi || w.id
  }));

  return res.status(200).json({
    title: aiStudy?.canonicalTitle || topWikiTitle,
    detectedPoemMatch: aiStudy?.detectedPoemMatch || (wikiSearch?.query?.search?.[0]?.snippet ? `Closest text match: ${wikiSearch.query.search[0].title}` : ""),
    wing: aiStudy?.wing || "consciousness",
    moodPreset: aiStudy?.moodPreset || "mandala",
    soundPreset: aiStudy?.soundPreset || "om",
    essence: aiStudy?.essence || sections[0]?.content?.slice(0, 480) || "Explore the structured sections below.",
    memoryAnchors: aiStudy?.memoryAnchors || [
      `Core subject: ${topWikiTitle}`,
      "Click any connected branch below to explore without losing Base Camp.",
      "Use Listen Mode for calm, reflective narration."
    ],
    philosophyVsLife: aiStudy?.philosophyVsLife || {
      wrote: sections[0]?.content?.slice(0, 320) || "Explores foundational questions of meaning, perception, and existence.",
      lived: sections[1]?.content?.slice(0, 320) || "Shaped by the historical tensions, personal solitude, and friendships of their era.",
      paradox: "Ideas often emerge as the exact medicine a thinker needed for their own life."
    },
    trajectory: aiStudy?.trajectory || [
      { step: "Historical Roots", note: "Early influences and precursors" },
      { step: topWikiTitle, note: "Central synthesis" },
      { step: "Continuing Influence", note: "Resonance in modern thought" }
    ],
    subConcepts: aiStudy?.subConcepts || (wikiSearch?.query?.search || []).slice(1, 5).map((s) => s.title),
    deepSections: sections.slice(0, 6),
    videoLectures: aiStudy?.videoLectures || [
      {
        title: `${topWikiTitle} — Comprehensive Lecture & Analysis`,
        trajectoryNote: "1. Historical Context → 2. Core Thesis → 3. Critical Legacy",
        searchQuery: `${topWikiTitle} full lecture philosophy literature`
      }
    ],
    booksAndAudiobooks: aiStudy?.booksAndAudiobooks || [],
    papers,
    wikiUrl: `https://en.wikipedia.org/wiki/${encodeURIComponent(topWikiTitle.replace(/ /g, "_"))}`
  });
}

function parseWikiSections(text) {
  if (!text) return [{ heading: "Overview", content: "No extended encyclopedia extract available." }];
  const parts = text.split(/\n==+\s*(.*?)\s*==+\n/);
  const result = [{ heading: "Introduction & Core Context", content: parts[0].trim().slice(0, 1400) }];
  for (let i = 1; i < parts.length; i += 2) {
    const heading = parts[i];
    const content = (parts[i + 1] || "").trim();
    if (content && !/^(See also|References|External links|Further reading)$/i.test(heading)) {
      result.push({ heading, content: content.slice(0, 1400) });
    }
  }
  return result;
}

async function callGemini(apiKey, prompt) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6500);
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: "application/json", temperature: 0.4 }
        })
      }
    );
    clearTimeout(timer);
    if (!res.ok) return null;
    const data = await res.json();
    const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    return JSON.parse(raw);
  } catch {
    clearTimeout(timer);
    return null;
  }
}