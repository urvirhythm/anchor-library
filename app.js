const DISCIPLINES = {
  "Philosophy": [
    "Consciousness & Epistemology",
    "Arthur Schopenhauer",
    "Immanuel Kant and Hegel",
    "Stoicism"
  ],
  "Literature": [
    "The Lord of the Rings by J.R.R. Tolkien",
    "Franz Kafka Metamorphosis and The Trial",
    "One Hundred Years of Solitude",
    "Homer and Boccaccio"
  ],
  "Psychology": [
    "Depth Psychology and the Unconscious",
    "Attention, ADHD and Working Memory",
    "Phenomenology of Perception"
  ],
  "Mysticism & Traditions": [
    "Shiva and Shakti",
    "Rumi and Sufism",
    "Jiddu Krishnamurti",
    "The Untethered Soul"
  ],
  "Art & Cosmos": [
    "Sacred Art and Architecture",
    "Astrophysics and Cosmology"
  ]
};

const SEED_TOPICS = {
  "Consciousness & Epistemology": {
    wing: "Philosophy",
    accent: "#B45309",
    moodPreset: "mandala",
    soundPreset: "om",
    essence: "Consciousness is the field in which every thought, feeling, and memory appears, while epistemology asks how we know what we claim to know. Separating awareness from mental commentary helps steady attention when thoughts scatter.",
    memoryAnchors: [
      "Awareness holds thoughts; thoughts do not own awareness.",
      "Epistemology tests how we know something—via reason, senses, or direct experience.",
      "Returning to the base question keeps tangents grounded."
    ],
    philosophyVsLife: {
      wrote: "Philosophers from Descartes to Husserl treated conscious experience as the primary starting point for examining knowledge and certainty.",
      lived: "Even rigorous thinkers experienced restlessness, doubt, and everyday human friction outside their books.",
      paradox: "Understanding how awareness works on paper is different from noticing it mid-spiral."
    },
    trajectory: [
      { step: "Early Inquiry into Knowing", note: "Questions of appearance, truth, and the observer." },
      { step: "Modern Epistemology & Phenomenology", note: "Examining perception, framing, and first-person experience." },
      { step: "Everyday Attention & Metacognition", note: "Noticing when focus shifts and returning intentionally." }
    ],
    subConcepts: ["Shiva and Shakti", "Arthur Schopenhauer", "Attention, ADHD and Working Memory"],
    deepSections: [
      { heading: "1. Awareness vs. Content of Mind", content: "A thought about a past event or future worry is content; the quiet capacity noticing that thought is distinct from it." },
      { heading: "2. Epistemic Humility", content: "Knowing what we don't yet verify keeps inquiry open without forcing premature certainty." }
    ],
    videoLectures: [
      { title: "Consciousness & Epistemology Overview", trajectoryNote: "1. Perception -> 2. Justification -> 3. First-Person Awareness", searchQuery: "consciousness and epistemology philosophy lecture" }
    ],
    booksAndAudiobooks: [
      { title: "The Problems of Philosophy — Bertrand Russell", type: "Classic Text / Audio", why: "Clear introduction to appearance, reality, and how knowledge is formed." }
    ]
  },
  "Shiva and Shakti": {
    wing: "Mysticism & Traditions",
    accent: "#9D174D",
    moodPreset: "mandala",
    soundPreset: "om",
    essence: "In non-dual Shaiva thought, Shiva represents pure consciousness (Prakasha) and Shakti represents dynamic creative energy and expressive power (Vimarsha). Together they describe stillness and movement as inseparable aspects of one reality.",
    memoryAnchors: [
      "Shiva = pure consciousness; Shakti = active creative energy.",
      "Energy without grounding can feel scattered; stillness without movement can feel inert.",
      "Integration is about pairing drive with clear presence."
    ],
    philosophyVsLife: {
      wrote: "Non-dual texts describe consciousness and energy as mutually illuminating rather than warring opposites.",
      lived: "Practitioners and poets in these traditions worked with devotion, discipline, aesthetic feeling, and daily life.",
      paradox: "Moving with strong creative energy feels very different when anchored in quiet awareness."
    },
    trajectory: [
      { step: "Foundational Shaiva Sutras", note: "Early formulations of awareness, vibration, and recognition." },
      { step: "Kashmir Shaiva Synthesis", note: "Uniting metaphysics, aesthetics, and inner recognition." },
      { step: "Personal Integration", note: "Balancing momentum and calm clarity in daily life." }
    ],
    subConcepts: ["Consciousness & Epistemology", "Rumi and Sufism", "Sacred Art and Architecture"],
    deepSections: [
      { heading: "1. Consciousness and Energy Together", content: "Rather than treating energy as a problem to suppress, non-dual framing treats energy as the living expression of awareness." }
    ],
    videoLectures: [
      { title: "Shiva and Shakti: Consciousness and Energy", trajectoryNote: "1. Prakasha & Vimarsha -> 2. Non-Dual Framing -> 3. Practice", searchQuery: "Shiva Shakti consciousness energy philosophy lecture" }
    ],
    booksAndAudiobooks: [
      { title: "Kashmir Shaivism", type: "Philosophical Tradition", why: "Explores recognition, vibration, and non-dual awareness." }
    ]
  },
  "The Lord of the Rings by J.R.R. Tolkien": {
    wing: "Literature",
    accent: "#15803D",
    moodPreset: "forest",
    soundPreset: "harp",
    essence: "Tolkien's story weaves philology, myth, and moral weight around power, mortality, and mercy. The Ring tempts through control, while endurance often comes from small acts of care and loyalty.",
    memoryAnchors: [
      "Power that dominates others distorts even well-meaning hands.",
      "Mercy and patience shape outcomes in unexpected ways.",
      "Myth gives emotional shape to grief, memory, and hope."
    ],
    philosophyVsLife: {
      wrote: "Crafted grand myths, invented languages, and high stakes of light against shadow.",
      lived: "Spent decades as a quiet scholar and family man shaped by World War I memories and love of language.",
      paradox: "Sweeping myth grew out of patient academic study and a desire for quiet home life."
    },
    trajectory: [
      { step: "Philology & Old English", note: "Roots in language history and heroic verse." },
      { step: "The Hobbit & The Lord of the Rings", note: "Expanding from fairy story to mythic chronicle." },
      { step: "Broader Legendarium", note: "Creation myths, songs, and elegiac themes." }
    ],
    subConcepts: ["Homer and Boccaccio", "Arthur Schopenhauer", "Sacred Art and Architecture"],
    deepSections: [
      { heading: "1. Myth and Sub-Creation", content: "Tolkien saw storymaking as shaping secondary worlds that reflect real human truths." }
    ],
    videoLectures: [
      { title: "J.R.R. Tolkien: Myth, Language & Moral Themes", trajectoryNote: "1. Philology -> 2. The Ring -> 3. Hope & Mercy", searchQuery: "JRR Tolkien myth language philosophy lecture" }
    ],
    booksAndAudiobooks: [
      { title: "On Fairy-Stories — J.R.R. Tolkien", type: "Essay / Lecture", why: "Directly explains Tolkien's theory of myth, fantasy, and consolation." }
    ]
  },
  "Arthur Schopenhauer": {
    wing: "Philosophy",
    accent: "#4338CA",
    moodPreset: "rain",
    soundPreset: "nocturne",
    essence: "Schopenhauer argued that beneath everyday appearances lies 'Will'—ceaseless striving and desire—while art, especially music, and compassion offer temporary release from inner friction.",
    memoryAnchors: [
      "Restless wanting drives much of human dissatisfaction.",
      "Music and art quiet the constant push of desire.",
      "Compassion comes from recognizing shared vulnerability."
    ],
    philosophyVsLife: {
      wrote: "Argued for tempering desire, facing reality soberly, and valuing aesthetic contemplation.",
      lived: "Lived comfortably in Frankfurt, enjoyed good food, played flute, and kept close company with his dogs.",
      paradox: "Sober, austere ideas on desire coexisted with real enjoyment of music, comfort, and wit."
    },
    trajectory: [
      { step: "Kantian Roots", note: "Building on appearance versus thing-in-itself." },
      { step: "The World as Will and Representation", note: "Central metaphysics of striving and art." },
      { step: "Later Literary & Psychological Echoes", note: "Influence on writers and thinkers who followed." }
    ],
    subConcepts: ["Franz Kafka Metamorphosis and The Trial", "Consciousness & Epistemology", "Attention, ADHD and Working Memory"],
    deepSections: [
      { heading: "1. Why Music Stands Apart", content: "Schopenhauer treated music as expressing inner movement directly rather than copying outer objects." }
    ],
    videoLectures: [
      { title: "Arthur Schopenhauer: Will, Suffering & Music", trajectoryNote: "1. The Will -> 2. Art & Music -> 3. Compassion", searchQuery: "Arthur Schopenhauer will music philosophy lecture" }
    ],
    booksAndAudiobooks: [
      { title: "Essays and Aphorisms — Arthur Schopenhauer", type: "Essays / Audio", why: "Short, readable reflections on life, wisdom, and human habits." }
    ]
  },
  "Franz Kafka Metamorphosis and The Trial": {
    wing: "Literature",
    accent: "#0F766E",
    moodPreset: "rain",
    soundPreset: "nocturne",
    essence: "Kafka pairs matter-of-fact prose with unsettling situations—turning family duty, work pressure, and unnamed guilt into sharp studies of estrangement.",
    memoryAnchors: [
      "The Metamorphosis centers on sudden alienation and family roles.",
      "The Trial centers on opaque authority and disorientation.",
      "Deadpan realism makes surreal events feel uncomfortably close."
    ],
    philosophyVsLife: {
      wrote: "Portrayed entrapment, anxious conscience, and impersonal systems.",
      lived: "Worked a demanding insurance/legal role in Prague while writing intensely in off-hours.",
      paradox: "Polite everyday manners masked deep inner strain and sharp literary precision."
    },
    trajectory: [
      { step: "Early Stories & The Metamorphosis", note: "Intimate domestic shock and estrangement." },
      { step: "The Trial", note: "Institutional opacity and existential dread." },
      { step: "Modern Resonance", note: "Shaped how modern readers describe alienation." }
    ],
    subConcepts: ["Arthur Schopenhauer", "Attention, ADHD and Working Memory"],
    deepSections: [
      { heading: "1. Reading The Metamorphosis and The Trial Together", content: "Comparing domestic burden with institutional bewilderment shows how Kafka mapped pressure from different angles." }
    ],
    videoLectures: [
      { title: "Franz Kafka: The Metamorphosis & The Trial", trajectoryNote: "1. Alienation -> 2. Authority -> 3. Style", searchQuery: "Franz Kafka Metamorphosis The Trial lecture" }
    ],
    booksAndAudiobooks: [
      { title: "The Metamorphosis", type: "Novella / Audiobook", why: "Concise entry point into Kafka's voice and themes." }
    ]
  },
  "Rumi and Sufism": {
    wing: "Mysticism & Traditions",
    accent: "#B45309",
    moodPreset: "mandala",
    soundPreset: "bowl",
    essence: "Sufism centers on inner refinement, love, and remembrance, with Rumi's poetry using longing, stories, and imagery to point beyond rigid labels.",
    memoryAnchors: [
      "Yearning can deepen awareness rather than only hurt.",
      "Stories and metaphors often open what arguments close.",
      "Inner clarity comes through steady devotion and reflection."
    ],
    philosophyVsLife: {
      wrote: "Wrote lyrical poetry and parables of love, surrender, and awakening.",
      lived: "Was a scholar and teacher whose meeting with Shams of Tabriz shifted his creative voice.",
      paradox: "Formal scholarship and ecstatic poetry met in one life."
    },
    trajectory: [
      { step: "Sufi Foundations", note: "Inner discipline, love, and contemplation." },
      { step: "Rumi's Poetic Turn", note: "Parables, ghazals, and the Masnavi." },
      { step: "Cross-Cultural Reading", note: "Resonates with readers drawn to poetry and mysticism." }
    ],
    subConcepts: ["Shiva and Shakti", "Consciousness & Epistemology"],
    deepSections: [
      { heading: "1. Parable and Direct Insight", content: "Rumi frequently uses everyday stories to shift perspective gently." }
    ],
    videoLectures: [
      { title: "Rumi & Sufi Poetry", trajectoryNote: "1. Sufi Path -> 2. Stories -> 3. Poetic Voice", searchQuery: "Rumi Sufi poetry philosophy lecture" }
    ],
    booksAndAudiobooks: [
      { title: "Selected Poems of Rumi", type: "Poetry", why: "Accessible entry into his imagery and themes." }
    ]
  },
  "Attention, ADHD and Working Memory": {
    wing: "Psychology",
    accent: "#0F766E",
    moodPreset: "starfield",
    soundPreset: "bowl",
    essence: "An interest-driven, associative mind jumps fast when a related idea sparks curiosity—making external anchors, clear stopping points, and low-friction summaries essential.",
    memoryAnchors: [
      "Curiosity jumps are a feature of associative thinking, not a moral flaw.",
      "Low sleep shrinks working memory—externalize your trail instead of holding it all in your head.",
      "Short, structured blocks beat long walls of text."
    ],
    philosophyVsLife: {
      wrote: "Cognitive and clinical research explains executive function, working memory limits, and interest-based attention.",
      lived: "In daily life, tips only stick when they match your real energy, sleep, and environment.",
      paradox: "Knowing productivity rules doesn't help if the system itself causes friction."
    },
    trajectory: [
      { step: "Working Memory Limits", note: "Why holding too many open loops causes mental fatigue." },
      { step: "Associative Spirals", note: "How one idea triggers another across disciplines." },
      { step: "External Scaffolding", note: "Using parking lots, timers, and audio to stay grounded." }
    ],
    subConcepts: ["Consciousness & Epistemology", "Arthur Schopenhauer"],
    deepSections: [
      { heading: "1. Tethering Tangents", content: "Saving a tangent for later lets you honor curiosity without losing the thread you started with." }
    ],
    videoLectures: [
      { title: "Working Memory, Attention & Focus", trajectoryNote: "1. Cognitive Load -> 2. Context Switching -> 3. External Aids", searchQuery: "working memory attention executive function lecture" }
    ],
    booksAndAudiobooks: [
      { title: "Cognitive Psychology & Attention", type: "Topic Guide", why: "Helps design study habits around how attention actually works." }
    ]
  }
};

const ROUNDTABLE_PANEL = [
  {
    name: "Arthur Schopenhauer",
    role: "Philosopher of Will & Art",
    fromWork: (t) => `Viewed through the lens of striving and representation, "${t}" reveals how human desire and mental framing shape what we experience—while art and quiet contemplation offer a pause from constant wanting.`,
    fromLife: (t) => `Speaking as someone who lived comfortably in Frankfurt, loved music and his dogs, and argued fiercely in person: I often preached detachment while still enjoying good food, wit, and strong opinions about "${t}".`,
    reply: (t) => `I agree that habit and desire color "${t}", though I am less quick to trust pure optimism than some here.`
  },
  {
    name: "J.R.R. Tolkien",
    role: "Philologist & Mythmaker",
    fromWork: (t) => `In mythic terms, "${t}" matters most through story, language, and moral weight—especially how ordinary loyalty and sudden turning points ('eucatastrophe') meet difficult trials.`,
    fromLife: (t) => `As a quiet scholar shaped by war, family, and old languages, I looked at "${t}" through the lens of memory, home, and enduring craft rather than grand spectacle.`,
    reply: (t) => `A story about "${t}" rings truest when it respects small, faithful details rather than chasing power.`
  },
  {
    name: "Rumi",
    role: "Sufi Poet & Mystic",
    fromWork: (t) => `Through poetry and longing, "${t}" is not merely a puzzle for the intellect to solve—it is something the heart tastes, questions, and transforms through lived devotion.`,
    fromLife: (t) => `Having moved from formal learning into passionate verse after meeting Shams, I know firsthand that "${t}" can shift when an encounter breaks open old walls.`,
    reply: (t) => `Even when we argue concepts around "${t}", let the heart stay open enough to listen.`
  },
  {
    name: "Franz Kafka",
    role: "Modernist Writer",
    fromWork: (t) => `Placed under a sharper, slightly unsettling light, "${t}" often exposes hidden pressures, contradictions, and unspoken rules we take for granted every day.`,
    fromLife: (t) => `Working daytime bureaucracy in Prague and writing late at night, I experienced "${t}" through quiet anxiety, precision, and a dry sense of absurdity.`,
    reply: (t) => `Look closely at the small, awkward details of "${t}"—that is usually where the real tension hides.`
  }
];

const DEFAULT_MUSIC = {
  title: "Mythomania",
  artist: "a-ha",
  album: "True North Era / Live Archive",
  year: "2022",
  genres: ["Nordic Art Pop", "Chamber Synth-Ballad", "Melancholic Pop"],
  inspiration: "Written by Pål Waaktaar-Savoy, 'Mythomania' explores how people weave grand personal stories around memory, distance, and longing.",
  meaning: "Reflects on how two people can share a history yet remember and interpret it in sharply different ways.",
  credits: [
    "Morten Harket — Lead Vocals",
    "Pål Waaktaar-Savoy — Songwriting & Guitars",
    "Magne Furuholmen — Keyboards & Piano"
  ],
  chords: {
    key: "A Minor",
    progression: "Am -> Fmaj7 -> C -> G/B",
    pianoNotes: ["A3-C4-E4", "F3-A3-C4-E4", "C4-E4-G4", "B3-D4-G4"],
    guitarTabs: "Am (x02210) -> Fmaj7 (xx3210) -> C (x32010) -> G/B (x20033)"
  },
  lyrics: "Mythomania — a-ha\n\nSearch any song title, artist, or lyric line above to query LRCLIB and your backend for lyrics, credits, and chords.",
  youtubeSearchQuery: "a-ha Mythomania official"
};

const HOME_TOPIC = "Consciousness & Epistemology";

let state = {
  currentTopic: HOME_TOPIC,
  history: [HOME_TOPIC],
  parkingLot: [],
  focusLock: false,
  pureStudy: false,
  roundtableTopic: HOME_TOPIC,
  roundtableLens: "work",
  selectedDiscipline: Object.keys(DISCIPLINES)[0],
  currentSong: DEFAULT_MUSIC,
  playerType: "youtube"
};

let currentScene = "mandala";
let audioCtx = null;
let masterGain = null;
let activeNodes = [];

document.addEventListener("DOMContentLoaded", () => {
  renderDisciplineDrawer();
  renderRoundtable(state.roundtableTopic, state.roundtableLens);
  loadTopic(HOME_TOPIC, false);
  renderMusic(DEFAULT_MUSIC);
  initAtmosphereCanvas();

  // Expandable Branches Button (keeps main screen clean by default)
  document.getElementById("toggleBranchesBtn").addEventListener("click", () => {
    const panel = document.getElementById("branchesDrawerPanel");
    const btn = document.getElementById("toggleBranchesBtn");
    const isOpen = !panel.classList.contains("hidden");
    panel.classList.toggle("hidden", isOpen);
    btn.setAttribute("aria-expanded", String(!isOpen));
    btn.textContent = isOpen ? "🌿 Branches ▾" : "🌿 Branches ▴";
  });

  // Top-Bar Home Button
  document.getElementById("homeBtn").addEventListener("click", () => {
    showStudyScreen();
    loadTopic(HOME_TOPIC, true);
    showBanner("Returned to Home.");
    setTimeout(hideBanner, 1800);
  });

  // Main Search Form (always shows a result, even if /api/search isn't configured)
  document.getElementById("searchForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const q = document.getElementById("searchInput").value.trim();
    if (!q) return;
    showStudyScreen();
    if (state.focusLock) {
      addToParkingLot(q);
      return;
    }
    await fetchAndRenderStudy(q);
  });

  // Tabs
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById(`tab-${tab.dataset.tab}`).classList.add("active");
    });
  });

  // Roundtable Form & Lens Toggle
  document.getElementById("roundtableForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const val = document.getElementById("roundtableTopicInput").value.trim();
    if (!val) return;
    state.roundtableTopic = val;
    renderRoundtable(state.roundtableTopic, state.roundtableLens);
  });

  document.getElementById("lensWorkBtn").addEventListener("click", () => {
    state.roundtableLens = "work";
    document.getElementById("lensWorkBtn").classList.add("active");
    document.getElementById("lensLifeBtn").classList.remove("active");
    renderRoundtable(state.roundtableTopic, "work");
  });

  document.getElementById("lensLifeBtn").addEventListener("click", () => {
    state.roundtableLens = "life";
    document.getElementById("lensLifeBtn").classList.add("active");
    document.getElementById("lensWorkBtn").classList.remove("active");
    renderRoundtable(state.roundtableTopic, "life");
  });

  // Back & Base Camp
  document.getElementById("backBtn").addEventListener("click", () => {
    showStudyScreen();
    if (state.history.length > 1) {
      state.history.pop();
      loadTopic(state.history[state.history.length - 1], false);
    }
  });

  document.getElementById("baseCampBtn").addEventListener("click", () => {
    showStudyScreen();
    loadTopic(state.history[0] || HOME_TOPIC, true);
  });

  // Music Sanctuary
  document.getElementById("musicModeBtn").addEventListener("click", showMusicScreen);
  document.getElementById("exitMusicBtn").addEventListener("click", showStudyScreen);

  document.getElementById("musicSearchForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const q = document.getElementById("musicSearchInput").value.trim();
    if (!q) return;
    showBanner(`Searching "${q}"...`);
    try {
      const res = await fetch(`/api/search?mode=music&q=${encodeURIComponent(q)}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      state.currentSong = data;
      renderMusic(data);
      hideBanner();
    } catch {
      const fallbackSong = {
        ...DEFAULT_MUSIC,
        title: q,
        artist: "Search Preview",
        lyrics: `Showing preview for "${q}". Add GEMINI_API_KEY in Vercel Environment Variables and redeploy for full AI-assisted song notes.`
      };
      state.currentSong = fallbackSong;
      renderMusic(fallbackSong);
      showBanner(`Showing fallback music card for "${q}".`);
      setTimeout(hideBanner, 3000);
    }
  });

  document.querySelectorAll(".p-tab[data-player]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".p-tab[data-player]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.playerType = btn.dataset.player;
      renderEmbeddedPlayer(state.currentSong);
    });
  });

  // Drawers
  document.getElementById("menuBtn").addEventListener("click", () => toggleDrawer("sideMenu"));
  document.getElementById("closeMenuBtn").addEventListener("click", () => toggleDrawer("sideMenu", false));
  document.getElementById("aaBtn").addEventListener("click", () => toggleDrawer("aaDrawer"));
  document.getElementById("closeAaBtn").addEventListener("click", () => toggleDrawer("aaDrawer", false));
  document.getElementById("notesBtn").addEventListener("click", () => toggleDrawer("notesDrawer"));
  document.getElementById("closeNotesBtn").addEventListener("click", () => toggleDrawer("notesDrawer", false));

  // Aa Controls
  document.querySelectorAll("[data-set-theme]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.documentElement.setAttribute("data-theme", btn.dataset.setTheme);
    });
  });
  document.querySelectorAll("[data-set-font]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.documentElement.setAttribute("data-font", btn.dataset.setFont);
    });
  });
  document.getElementById("fontSizeSlider").addEventListener("input", (e) => {
    const val = `${e.target.value}px`;
    document.documentElement.style.setProperty("--font-size", val);
    document.getElementById("fontSizeLabel").textContent = val;
  });

  // Pure Study Mode
  document.getElementById("pureStudyToggle").addEventListener("click", () => {
    state.pureStudy = !state.pureStudy;
    document.getElementById("pureStudyToggle").textContent = `🧘 Pure Study Mode: ${state.pureStudy ? "ON" : "OFF"}`;
    if (state.pureStudy) {
      document.getElementById("sceneSelect").value = "off";
      document.getElementById("soundSelect").value = "off";
      stopAmbientSound();
    }
  });

  // Focus Lock & Sprint Timer
  document.getElementById("focusLockBtn").addEventListener("click", () => {
    state.focusLock = !state.focusLock;
    document.getElementById("focusLockBtn").textContent = `🔒 Focus Lock: ${state.focusLock ? "ON" : "OFF"}`;
    showBanner(state.focusLock ? "Focus Lock ON — clicked tangents save to your Parking Lot." : "Focus Lock OFF.");
    setTimeout(hideBanner, 2200);
  });

  let sprintInterval = null;
  document.getElementById("timerBtn").addEventListener("click", () => {
    if (sprintInterval) {
      clearInterval(sprintInterval);
      sprintInterval = null;
      document.getElementById("timerBtn").textContent = "⏱️ 15m Sprint";
      return;
    }
    let seconds = 15 * 60;
    const btn = document.getElementById("timerBtn");
    sprintInterval = setInterval(() => {
      seconds--;
      const m = Math.floor(seconds / 60);
      const s = String(seconds % 60).padStart(2, "0");
      btn.textContent = `⏱️ ${m}:${s}`;
      if (seconds <= 0) {
        clearInterval(sprintInterval);
        sprintInterval = null;
        btn.textContent = "⏱️ 15m Sprint";
        showBanner("Sprint complete!");
      }
    }, 1000);
  });

  // Reflective 0.84x Narrator
  document.getElementById("listenBtn").addEventListener("click", () => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const text = `${document.getElementById("topicTitle").textContent}. ${document.getElementById("essenceText").textContent}`;
    const utter = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const ukVoice = voices.find((v) => /en-GB|Daniel|Google UK English Male/i.test(v.name + v.lang));
    if (ukVoice) utter.voice = ukVoice;
    utter.rate = 0.84;
    utter.pitch = 0.95;
    window.speechSynthesis.speak(utter);
  });

  document.getElementById("soundSelect").addEventListener("change", (e) => playAmbientSound(e.target.value));
  document.getElementById("volumeSlider").addEventListener("input", (e) => {
    if (masterGain) masterGain.gain.value = parseFloat(e.target.value);
  });

  document.getElementById("dictateBtn").addEventListener("click", startDictation);
  document.getElementById("exportNotesBtn").addEventListener("click", () => {
    const content = `# Study Notes: ${state.currentTopic}\n\n${document.getElementById("notesArea").value}`;
    const blob = new Blob([content], { type: "text/markdown" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${state.currentTopic.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-notes.md`;
    a.click();
  });
});

function renderDisciplineDrawer() {
  const discRow = document.getElementById("disciplineButtons");
  const topicsBox = document.getElementById("disciplineTopics");
  discRow.innerHTML = "";

  Object.keys(DISCIPLINES).forEach((disc) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "disc-btn" + (state.selectedDiscipline === disc ? " active" : "");
    btn.textContent = disc;
    btn.addEventListener("click", () => {
      state.selectedDiscipline = disc;
      renderDisciplineDrawer();
    });
    discRow.appendChild(btn);
  });

  const list = DISCIPLINES[state.selectedDiscipline] || [];
  topicsBox.innerHTML = "";
  list.forEach((topic) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "branch-chip";
    chip.textContent = `${topic} ->`;
    chip.addEventListener("click", () => {
      if (state.focusLock) addToParkingLot(topic);
      else fetchAndRenderStudy(topic);
    });
    topicsBox.appendChild(chip);
  });
}

function renderRoundtable(topic, lens) {
  document.getElementById("roundtableTopicInput").value = topic;
  document.getElementById("tablePromptLabel").textContent =
    `On the table right now: "${topic}" (${lens === "life" ? "Perspective from how they lived" : "Perspective from their work & philosophy"})`;

  document.getElementById("roundtableVoices").innerHTML = ROUNDTABLE_PANEL.map((v) => {
    const statement = lens === "life" ? v.fromLife(topic) : v.fromWork(topic);
    return `
      <div class="voice-card">
        <div class="voice-role">${v.role}</div>
        <h4>${v.name}</h4>
        <p>${statement}</p>
        <div class="voice-reply"><strong>In conversation:</strong> ${v.reply(topic)}</div>
      </div>
    `;
  }).join("");

  document.getElementById("roundtableSynthesis").textContent =
    lens === "life"
      ? `Across their real lives, "${topic}" looks less like an abstract slogan and more like a personal tension shaped by temperament, work, and daily circumstances.`
      : `Bringing these voices together around "${topic}" suggests that analytical clarity, mythic imagination, inner awareness, and candid scrutiny each capture a real piece of the picture.`;
}

function showStudyScreen() {
  document.getElementById("musicView").classList.add("hidden");
  document.getElementById("studyView").classList.remove("hidden");
}

function showMusicScreen() {
  document.getElementById("studyView").classList.add("hidden");
  document.getElementById("musicView").classList.remove("hidden");
}

async function fetchAndRenderStudy(topic, pushHistory = true) {
  const matchedKey = Object.keys(SEED_TOPICS).find((k) => k.toLowerCase() === topic.toLowerCase());
  if (matchedKey) {
    loadTopic(matchedKey, pushHistory);
    return;
  }

  showBanner(`Searching for "${topic}"...`);
  try {
    const res = await fetch(`/api/search?mode=study&q=${encodeURIComponent(topic)}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const title = data.title || topic;
    SEED_TOPICS[title] = data;
    loadTopic(title, pushHistory);
    hideBanner();
  } catch {
    // Fallback to live Wikipedia summary so search ALWAYS returns content
    try {
      const wikiRes = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(topic)}`);
      if (wikiRes.ok) {
        const w = await wikiRes.json();
        const title = w.title || topic;
        SEED_TOPICS[title] = {
          wing: "Library",
          accent: "#B45309",
          moodPreset: "mandala",
          soundPreset: "om",
          essence: w.extract || `Overview for ${title}.`,
          memoryAnchors: [`Topic explored: ${title}`, "Check the Library Shelf for video lectures and books."],
          philosophyVsLife: {
            wrote: w.extract || `Key ideas associated with ${title}.`,
            lived: "Historical context and personal background vary across figures and traditions.",
            paradox: "Concepts gain depth when read alongside human context."
          },
          trajectory: [{ step: title, note: "Opened via search" }],
          subConcepts: ["Consciousness & Epistemology", "Arthur Schopenhauer"],
          deepSections: [{ heading: "Summary", content: w.extract || `Summary for ${title}.` }],
          videoLectures: [{ title: `${title} Lecture`, trajectoryNote: "Overview & context", searchQuery: `${title} lecture` }],
          booksAndAudiobooks: []
        };
        loadTopic(title, pushHistory);
        hideBanner();
        return;
      }
    } catch {}

    // Last-resort local card so search never shows an empty screen
    SEED_TOPICS[topic] = {
      wing: "Library",
      accent: "#B45309",
      moodPreset: "mandala",
      soundPreset: "om",
      essence: `Study card started for "${topic}". Once GEMINI_API_KEY is added in Vercel Environment Variables and redeployed, /api/search will generate full multi-lens notes here.`,
      memoryAnchors: [`Active query: ${topic}`, "Use the Roundtable tab to hear different lenses on this topic."],
      philosophyVsLife: {
        wrote: `Ideas and perspectives surrounding ${topic}.`,
        lived: `How ${topic} shows up in real life and everyday experience.`,
        paradox: `Ideas and lived experience often pull in different directions.`
      },
      trajectory: [{ step: topic, note: "Added to your study session" }],
      subConcepts: ["Consciousness & Epistemology"],
      deepSections: [{ heading: "Note", content: `Created card for "${topic}".` }],
      videoLectures: [{ title: `${topic} — Search Videos`, trajectoryNote: "Explore lectures", searchQuery: `${topic} explained` }],
      booksAndAudiobooks: []
    };
    loadTopic(topic, pushHistory);
    showBanner(`Opened card for "${topic}" (using local fallback).`);
    setTimeout(hideBanner, 2800);
  }
}

function loadTopic(key, pushHistory = true) {
  const data = SEED_TOPICS[key];
  if (!data) return;
  state.currentTopic = key;
  state.roundtableTopic = key;
  renderRoundtable(state.roundtableTopic, state.roundtableLens);

  if (pushHistory && state.history[state.history.length - 1] !== key) {
    state.history.push(key);
  }

  document.getElementById("backBtn").disabled = state.history.length <= 1;
  document.getElementById("wingBadge").textContent = (data.wing || "Library").toUpperCase();
  document.getElementById("topicTitle").textContent = data.title || key;
  document.getElementById("essenceText").textContent = data.essence || "";

  if (!state.pureStudy) {
    if (data.accent) document.documentElement.style.setProperty("--accent", data.accent);
    if (data.moodPreset && document.getElementById("sceneSelect").value === "auto") {
      currentScene = data.moodPreset;
    }
  }

  const poemBanner = document.getElementById("poemMatchBanner");
  if (data.detectedPoemMatch) {
    poemBanner.textContent = `📜 ${data.detectedPoemMatch}`;
    poemBanner.classList.remove("hidden");
  } else {
    poemBanner.classList.add("hidden");
  }

  document.getElementById("memoryList").innerHTML = (data.memoryAnchors || [])
    .map((m) => `<li>${m}</li>`)
    .join("");

  const grid = document.getElementById("subConceptsGrid");
  grid.innerHTML = "";
  (data.subConcepts || []).forEach((sub) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "branch-chip";
    btn.textContent = `${sub} ->`;
    btn.addEventListener("click", () => {
      if (state.focusLock) addToParkingLot(sub);
      else fetchAndRenderStudy(sub);
    });
    grid.appendChild(btn);
  });

  document.getElementById("wroteText").textContent = data.philosophyVsLife?.wrote || "";
  document.getElementById("livedText").textContent = data.philosophyVsLife?.lived || "";
  document.getElementById("paradoxQuote").textContent = data.philosophyVsLife?.paradox || "";

  document.getElementById("trajectoryList").innerHTML = (data.trajectory || [])
    .map((t) => `<div class="trajectory-step"><strong>${t.step}</strong><p>${t.note}</p></div>`)
    .join("");

  document.getElementById("deepSectionsContainer").innerHTML = (data.deepSections || [])
    .map(
      (sec) => `
      <div class="accordion-item">
        <div class="accordion-head">${sec.heading}</div>
        <div class="accordion-body">${sec.content}</div>
      </div>`
    )
    .join("");

  const videosHtml = (data.videoLectures || [])
    .map(
      (v) => `
      <div class="trajectory-step">
        <strong>🎥 Video: ${v.title}</strong>
        <p>${v.trajectoryNote || ""}</p>
        <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(v.searchQuery)}" target="_blank" rel="noopener">Search on YouTube ↗</a>
      </div>`
    )
    .join("");

  const booksHtml = (data.booksAndAudiobooks || [])
    .map(
      (b) => `
      <div class="trajectory-step">
        <strong>🎧 ${b.type}: ${b.title}</strong>
        <p>${b.why}</p>
        <a href="https://archive.org/search?query=${encodeURIComponent(b.title)}" target="_blank" rel="noopener">Search on Internet Archive ↗</a>
      </div>`
    )
    .join("");

  document.getElementById("libraryContainer").innerHTML = videosHtml + booksHtml || "<p class='muted-meta'>No extra shelf items listed yet.</p>";
  updateSideDrawers();
}

function renderMusic(song) {
  document.getElementById("songTitle").textContent = `${song.title} — ${song.artist}`;
  document.getElementById("songMeta").textContent = `${song.album || ""} ${song.year ? `(${song.year})` : ""} • ${(song.genres || []).join(", ")}`;
  document.getElementById("songInspiration").textContent = song.inspiration;
  document.getElementById("songMeaning").textContent = song.meaning;
  document.getElementById("songCredits").innerHTML = (song.credits || []).map((c) => `<li>${c}</li>`).join("");
  document.getElementById("chordProgression").textContent = `${song.chords?.key || ""} (${song.chords?.progression || ""})`;
  document.getElementById("guitarTabs").textContent = song.chords?.guitarTabs || "";
  document.getElementById("lyricsDisplay").textContent = song.lyrics || "";

  const pianoRow = document.getElementById("pianoPlayButtons");
  pianoRow.innerHTML = "";
  (song.chords?.pianoNotes || []).forEach((chord) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chord-key-btn";
    btn.textContent = `🎹 Play ${chord}`;
    btn.addEventListener("click", () => playChordPreview());
    pianoRow.appendChild(btn);
  });

  renderEmbeddedPlayer(song);
}

function renderEmbeddedPlayer(song) {
  const box = document.getElementById("embeddedPlayerBox");
  const q = encodeURIComponent(`${song.title} ${song.artist}`);
  if (state.playerType === "youtube") {
    box.innerHTML = `<iframe src="https://www.youtube.com/embed?listType=search&list=${q}" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
  } else if (state.playerType === "spotify") {
    box.innerHTML = `<iframe src="https://open.spotify.com/embed/search/${q}" allow="encrypted-media"></iframe>`;
  } else {
    box.innerHTML = `<iframe src="https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/search%3Fq%3D${q}&auto_play=false"></iframe>`;
  }
}

function stopAmbientSound() {
  activeNodes.forEach((n) => {
    try { n.stop(); n.disconnect(); } catch {}
  });
  activeNodes = [];
}

function playAmbientSound(preset) {
  stopAmbientSound();
  if (preset === "off") return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = parseFloat(document.getElementById("volumeSlider").value || 0.35);
    masterGain.connect(audioCtx.destination);

    const freqs =
      preset === "om" ? [136.1, 204.15, 272.2] :
      preset === "harp" ? [220, 277.18, 329.63] :
      preset === "nocturne" ? [146.83, 174.61, 220] :
      preset === "bowl" ? [256, 384, 512] :
      [65.41, 98.0, 146.83];

    freqs.forEach((f) => {
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.value = f;
      g.gain.value = 0.14;
      osc.connect(g);
      g.connect(masterGain);
      osc.start();
      activeNodes.push(osc);
    });
  } catch {}
}

function playChordPreview() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    [261.63, 329.63, 392.0].forEach((freq) => {
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.value = freq;
      g.gain.setValueAtTime(0.15, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1.2);
      osc.connect(g);
      g.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 1.2);
    });
  } catch {}
}

function initAtmosphereCanvas() {
  const canvas = document.getElementById("atmosphereCanvas");
  const ctx = canvas.getContext("2d");
  const particles = Array.from({ length: 32 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: 1.5 + Math.random() * 2.2,
    vx: (Math.random() - 0.5) * 0.3,
    vy: (Math.random() - 0.5) * 0.3
  }));

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resize);
  resize();

  let angle = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const sel = document.getElementById("sceneSelect").value;
    const mode = sel === "auto" ? currentScene : sel;
    if (mode !== "off") {
      const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#B45309";
      ctx.strokeStyle = accent;
      ctx.fillStyle = accent;
      if (mode === "mandala") {
        angle += 0.002;
        ctx.save();
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate(angle);
        ctx.globalAlpha = 0.14;
        for (let i = 1; i <= 4; i++) {
          ctx.beginPath();
          ctx.arc(0, 0, i * 95, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      } else {
        ctx.globalAlpha = 0.22;
        particles.forEach((p) => {
          p.x = (p.x + p.vx + canvas.width) % canvas.width;
          p.y = (p.y + p.vy + canvas.height) % canvas.height;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        });
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
}

function toggleDrawer(id, force) {
  const el = document.getElementById(id);
  if (typeof force === "boolean") el.classList.toggle("hidden", !force);
  else el.classList.toggle("hidden");
}

function addToParkingLot(item) {
  if (!state.parkingLot.includes(item)) state.parkingLot.push(item);
  updateSideDrawers();
  showBanner(`Saved "${item}" to Parking Lot.`);
  setTimeout(hideBanner, 2200);
}

function updateSideDrawers() {
  document.getElementById("historyList").innerHTML = state.history
    .map((h) => `<li><button type="button" class="branch-chip" onclick="showStudyScreen(); fetchAndRenderStudy('${h.replace(/'/g, "\\'")}')">${h}</button></li>`)
    .join("");
  document.getElementById("parkingLotList").innerHTML = state.parkingLot.length
    ? state.parkingLot.map((p) => `<li>${p}</li>`).join("")
    : "<li>Empty</li>";
}

function startDictation() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    showBanner("Speech recognition is not available in this browser—type directly in the box.");
    setTimeout(hideBanner, 2800);
    return;
  }
  const rec = new SR();
  rec.lang = "en-US";
  rec.onresult = (e) => {
    const transcript = e.results[0][0].transcript;
    const area = document.getElementById("notesArea");
    area.value += (area.value ? "\n" : "") + "• " + transcript;
  };
  rec.start();
}

function showBanner(msg) {
  const b = document.getElementById("statusBanner");
  b.textContent = msg;
  b.classList.remove("hidden");
}

function hideBanner() {
  document.getElementById("statusBanner").classList.add("hidden");
}