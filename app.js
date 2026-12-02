const DISCIPLINES = {
  "Philosophy": ["Consciousness & Epistemology", "Arthur Schopenhauer", "Immanuel Kant and Hegel", "Stoicism"],
  "Literature": ["The Lord of the Rings by J.R.R. Tolkien", "Franz Kafka Metamorphosis and The Trial", "William Blake", "Homer and Boccaccio"],
  "Psychology": ["Depth Psychology and the Unconscious", "Attention, ADHD and Working Memory", "Phenomenology of Perception"],
  "Mysticism & Traditions": ["Shiva and Shakti", "Rumi and Sufism", "Jiddu Krishnamurti", "The Untethered Soul"],
  "Art & Cosmos": ["Sacred Art and Architecture", "Astrophysics and Cosmology"]
};

const SEED_TOPICS = {
  "Consciousness & Epistemology": {
    wing: "Philosophy",
    accent: "#9A4B16",
    moodPreset: "mandala",
    essence: "Consciousness is the luminous field in which every thought, sensation, and memory appears, while epistemology asks how we know what we claim to know. Separating the quiet witness from mental chatter steadies attention.",
    memoryAnchors: [
      "Awareness holds thoughts; thoughts do not own awareness.",
      "Epistemology tests how we know something—via reason, senses, or direct experience.",
      "Every tangent links back to the observer asking the question."
    ],
    philosophyVsLife: {
      wrote: "Philosophers from Descartes to Husserl treated conscious experience as the primary starting point for examining knowledge and certainty.",
      lived: "Even rigorous thinkers experienced restlessness, doubt, and everyday human friction outside their books.",
      paradox: "Understanding awareness conceptually is different from resting in it during an anxious afternoon."
    },
    storyboard: [
      { title: "Act I: The Witness", text: "Thoughts move like weather across the sky, while awareness remains the open space holding them." },
      { title: "Act II: How We Know", text: "Epistemology asks us to check whether an idea is direct experience or inherited assumption." },
      { title: "Act III: Anchored Curiosity", text: "When you tether every tangent back to Base Camp, exploration becomes nourishing instead of exhausting." }
    ],
    trajectory: [
      { step: "Early Inquiry into Knowing", note: "Distinguishing the observer from passing appearances." },
      { step: "Modern Epistemology & Phenomenology", note: "Mapping perception, framing, and lived consciousness." },
      { step: "Everyday Metacognition", note: "Noticing attention shifts and returning gently." }
    ],
    subConcepts: ["Shiva and Shakti", "Arthur Schopenhauer", "The Lord of the Rings by J.R.R. Tolkien", "Franz Kafka Metamorphosis and The Trial"],
    quizQuestion: {
      question: "How does separating 'awareness' from 'thought content' help during an associative rabbit hole?",
      answer: "It lets you observe a sudden tangent as a passing impulse rather than an obligation to abandon your anchor."
    }
  },
  "Shiva and Shakti": {
    wing: "Mysticism & Traditions",
    accent: "#9D174D",
    moodPreset: "mandala",
    essence: "In Kashmir Shaivism, Shiva is Prakasha (pure, silent consciousness) and Shakti is Vimarsha (dynamic creative energy and feeling). Together they represent stillness and movement as inseparable.",
    memoryAnchors: [
      "Shiva = pure witness consciousness; Shakti = dynamic creative energy.",
      "Energy without grounding scatters; stillness without energy stagnates.",
      "Spanda is the sacred pulse uniting both."
    ],
    philosophyVsLife: {
      wrote: "Kashmir Shaiva thinkers like Abhinavagupta taught that art, poetry, and sensory life are vehicles for awakening.",
      lived: "Abhinavagupta combined rigorous scholarship with deep immersion in music, drama, and poetry in 10th-century Kashmir.",
      paradox: "Non-dual realization happens inside lived energy, not by fleeing life."
    },
    storyboard: [
      { title: "Act I: Prakasha & Vimarsha", text: "Like a mirror and its reflection, consciousness and creative energy depend on each other." },
      { title: "Act II: Spanda", text: "The subtle vibration between stillness and expression." },
      { title: "Act III: Integration", text: "Pairing creative momentum with calm inner presence." }
    ],
    trajectory: [
      { step: "Shiva Sutras", note: "Foundational aphorisms on consciousness." },
      { step: "Abhinavagupta's Tantraloka", note: "Synthesis of aesthetics and non-dual awareness." }
    ],
    subConcepts: ["Consciousness & Epistemology", "Rumi and Sufism"],
    quizQuestion: {
      question: "In Kashmir Shaivism, how do Prakasha (Shiva) and Vimarsha (Shakti) relate?",
      answer: "Prakasha is pure illuminating awareness, while Vimarsha is its dynamic self-reflective creative power."
    }
  }
};

const DEFAULT_MUSIC = {
  title: "Mythomania",
  artist: "a-ha",
  album: "True North Era / Live Archive",
  year: "2022",
  genres: ["Nordic Art Pop", "Chamber Synth-Ballad"],
  inspiration: "Written by Pål Waaktaar-Savoy, 'Mythomania' explores how people weave personal myths around memory, longing, and distance.",
  meaning: "Reflects on how two people can share the same history yet construct entirely different inner stories about it.",
  credits: ["Morten Harket — Vocals", "Pål Waaktaar-Savoy — Songwriting & Guitars", "Magne Furuholmen — Keyboards & Piano"],
  chords: {
    key: "A Minor",
    progression: "Am -> Fmaj7 -> C -> G/B",
    pianoNotes: ["A3-C4-E4", "F3-A3-C4-E4", "C4-E4-G4", "B3-D4-G4"],
    guitarTabs: "Am (x02210) -> Fmaj7 (xx3210) -> C (x32010) -> G/B (x20033)"
  },
  lyrics: "Mythomania — a-ha\n\nSearch any song or lyric line above to load lyrics, inspiration, and chords.",
  youtubeSearchQuery: "a-ha Mythomania official"
};

const HOME_TOPIC = "Consciousness & Epistemology";

let state = {
  currentTopic: HOME_TOPIC,
  history: [HOME_TOPIC],
  parkingLot: [],
  focusLock: false,
  pureStudy: false,
  selectedDiscipline: "Philosophy",
  roundtableLens: "work",
  storyboardIndex: 0,
  currentSong: DEFAULT_MUSIC,
  playerType: "youtube",
  backupGeminiKey: localStorage.getItem("anchor_gemini_key") || ""
};

let currentScene = "mandala";
let audioCtx = null;
let activeNodes = [];
let timerSeconds = 15 * 60;
let timerInterval = null;

function apiHeaders() {
  return state.backupGeminiKey ? { "x-gemini-key": state.backupGeminiKey } : {};
}

document.addEventListener("DOMContentLoaded", () => {
  if (state.backupGeminiKey) {
    document.getElementById("backupKeyInput").value = state.backupGeminiKey;
  }
  renderDisciplineDrawer();
  loadTopic(HOME_TOPIC, false);
  renderMusic(DEFAULT_MUSIC);
  runRoundtable();
  initAtmosphereCanvas();

  // Single Expandable Branches Toggle
  document.getElementById("toggleBranchesBtn").addEventListener("click", () => {
    const panel = document.getElementById("branchesDrawerPanel");
    const btn = document.getElementById("toggleBranchesBtn");
    const open = panel.classList.contains("hidden");
    panel.classList.toggle("hidden", !open);
    btn.setAttribute("aria-expanded", String(open));
    btn.textContent = open
      ? "🌿 Branches (Philosophy, Literature, Psychology, Mysticism...) ▴"
      : "🌿 Branches (Philosophy, Literature, Psychology, Mysticism...) ▾";
  });

  // Top-Bar Navigation
  document.getElementById("homeBtn").addEventListener("click", () => {
    showStudyScreen();
    loadTopic(HOME_TOPIC, true);
  });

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

  document.getElementById("snapRootBtn").addEventListener("click", () => {
    loadTopic(state.history[0] || HOME_TOPIC, true);
  });

  document.getElementById("roundtableNavBtn").addEventListener("click", () => {
    showStudyScreen();
    document.getElementById("frontRoundtableSection").scrollIntoView({ behavior: "smooth" });
  });

  // Main Search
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

  // Dynamic Any-Name Roundtable
  document.getElementById("roundtableForm").addEventListener("submit", (e) => {
    e.preventDefault();
    runRoundtable();
  });

  document.getElementById("lensWorkBtn").addEventListener("click", () => {
    state.roundtableLens = "work";
    document.getElementById("lensWorkBtn").classList.add("active");
    document.getElementById("lensLifeBtn").classList.remove("active");
    runRoundtable();
  });

  document.getElementById("lensLifeBtn").addEventListener("click", () => {
    state.roundtableLens = "life";
    document.getElementById("lensLifeBtn").classList.add("active");
    document.getElementById("lensWorkBtn").classList.remove("active");
    runRoundtable();
  });

  // Timer & Focus Lock & Exam Mode
  document.getElementById("timerStartBtn").addEventListener("click", () => {
    const btn = document.getElementById("timerStartBtn");
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
      btn.textContent = "Start";
      return;
    }
    btn.textContent = "Pause";
    timerInterval = setInterval(() => {
      timerSeconds--;
      updateTimerDisplay();
      if (timerSeconds <= 0) {
        clearInterval(timerInterval);
        timerInterval = null;
        btn.textContent = "Start";
        showBanner("Sprint complete! Take a music break or review your Parking Lot.");
      }
    }, 1000);
  });

  document.getElementById("timerResetBtn").addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
    timerSeconds = 15 * 60;
    document.getElementById("timerStartBtn").textContent = "Start";
    updateTimerDisplay();
  });

  document.getElementById("focusLockBtn").addEventListener("click", () => {
    state.focusLock = !state.focusLock;
    document.getElementById("focusLockBtn").textContent = `🔒 Focus Lock: ${state.focusLock ? "ON" : "OFF"}`;
  });

  document.getElementById("parkingLotBtn").addEventListener("click", () => toggleDrawer("sideMenu", true));

  document.getElementById("examModeBtn").addEventListener("click", () => {
    const card = document.getElementById("examCard");
    card.classList.toggle("hidden");
    document.getElementById("examAnswer").classList.add("hidden");
  });
  document.getElementById("closeExamBtn").addEventListener("click", () => document.getElementById("examCard").classList.add("hidden"));
  document.getElementById("revealAnswerBtn").addEventListener("click", () => document.getElementById("examAnswer").classList.remove("hidden"));

  // British Narrator 0.84x & Concept Storyboard
  document.getElementById("listenBtn").addEventListener("click", () => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const text = `${document.getElementById("topicTitle").textContent}. ${document.getElementById("essenceText").textContent}`;
    const utter = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const uk = voices.find((v) => /en-GB|Daniel|Ryan|Google UK English Male/i.test(v.name + v.lang));
    if (uk) utter.voice = uk;
    utter.rate = 0.84;
    window.speechSynthesis.speak(utter);
  });

  document.getElementById("stopListenBtn").addEventListener("click", () => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  });

  document.getElementById("storyboardBtn").addEventListener("click", () => {
    const box = document.getElementById("storyboardPlayer");
    box.classList.toggle("hidden");
    state.storyboardIndex = 0;
    renderStoryboardSlide();
  });
  document.getElementById("sbPrevBtn").addEventListener("click", () => {
    state.storyboardIndex = Math.max(0, state.storyboardIndex - 1);
    renderStoryboardSlide();
  });
  document.getElementById("sbNextBtn").addEventListener("click", () => {
    const slides = SEED_TOPICS[state.currentTopic]?.storyboard || [];
    state.storyboardIndex = Math.min(slides.length - 1, state.storyboardIndex + 1);
    renderStoryboardSlide();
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
      const res = await fetch(`/api/search?mode=music&q=${encodeURIComponent(q)}`, { headers: apiHeaders() });
      const data = await res.json();
      state.currentSong = data;
      renderMusic(data);
    } catch {}
    hideBanner();
  });

  document.querySelectorAll(".p-tab[data-player]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".p-tab[data-player]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.playerType = btn.dataset.player;
      renderEmbeddedPlayer(state.currentSong);
    });
  });

  // Drawers & Aa Settings & Backup Key
  document.getElementById("menuBtn").addEventListener("click", () => toggleDrawer("sideMenu"));
  document.getElementById("closeMenuBtn").addEventListener("click", () => toggleDrawer("sideMenu", false));
  document.getElementById("aaBtn").addEventListener("click", () => toggleDrawer("aaDrawer"));
  document.getElementById("closeAaBtn").addEventListener("click", () => toggleDrawer("aaDrawer", false));
  document.getElementById("notesBtn").addEventListener("click", () => toggleDrawer("notesDrawer"));
  document.getElementById("closeNotesBtn").addEventListener("click", () => toggleDrawer("notesDrawer", false));

  document.querySelectorAll("[data-set-theme]").forEach((btn) => {
    btn.addEventListener("click", () => document.documentElement.setAttribute("data-theme", btn.dataset.setTheme));
  });
  document.querySelectorAll("[data-set-font]").forEach((btn) => {
    btn.addEventListener("click", () => document.documentElement.setAttribute("data-font", btn.dataset.setFont));
  });
  document.getElementById("fontSizeSlider").addEventListener("input", (e) => {
    document.documentElement.style.setProperty("--font-size", `${e.target.value}px`);
    document.getElementById("fontSizeLabel").textContent = `${e.target.value}px`;
  });

  document.getElementById("saveKeyBtn").addEventListener("click", async () => {
    state.backupGeminiKey = document.getElementById("backupKeyInput").value.trim();
    localStorage.setItem("anchor_gemini_key", state.backupGeminiKey);
    toggleDrawer("aaDrawer", false);
    await fetchAndRenderStudy(state.currentTopic, false);
  });

  document.getElementById("pureStudyToggle").addEventListener("click", () => {
    state.pureStudy = !state.pureStudy;
    document.getElementById("pureStudyToggle").textContent = `🧘 Pure Study Mode: ${state.pureStudy ? "ON" : "OFF"}`;
    if (state.pureStudy) {
      document.getElementById("sceneSelect").value = "off";
      document.getElementById("soundSelect").value = "off";
      stopAmbientSound();
    }
  });

  document.getElementById("soundSelect").addEventListener("change", (e) => playAmbientSound(e.target.value));

  document.getElementById("dictateBtn").addEventListener("click", startDictation);
  document.getElementById("exportNotesBtn").addEventListener("click", () => {
    const blob = new Blob([`# ${state.currentTopic}\n\n${document.getElementById("notesArea").value}`], { type: "text/markdown" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "anchor-study-notes.md";
    a.click();
  });
});

function updateTimerDisplay() {
  const m = String(Math.floor(timerSeconds / 60)).padStart(2, "0");
  const s = String(timerSeconds % 60).padStart(2, "0");
  document.getElementById("timerDisplay").textContent = `⏳ ${m}:${s}`;
}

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

  topicsBox.innerHTML = "";
  (DISCIPLINES[state.selectedDiscipline] || []).forEach((topic) => {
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

async function runRoundtable() {
  const guests = document.getElementById("roundtableGuestsInput").value.trim() || "Arthur Schopenhauer, J.R.R. Tolkien, Rumi, Franz Kafka";
  const topic = document.getElementById("roundtableTopicInput").value.trim() || state.currentTopic;
  const lens = state.roundtableLens;

  document.getElementById("tablePromptLabel").textContent = `Gathering ${guests} around "${topic}"...`;
  try {
    const res = await fetch(
      `/api/search?mode=roundtable&q=${encodeURIComponent(topic)}&guests=${encodeURIComponent(guests)}&lens=${encodeURIComponent(lens)}`,
      { headers: apiHeaders() }
    );
    const data = await res.json();
    document.getElementById("apiStatusPill").textContent = data.source === "gemini" ? "✨ Gemini Connected" : `Mode: ${data.source}`;
    document.getElementById("tablePromptLabel").textContent =
      `Topic on the table: "${data.topic}" • Lens: ${lens === "life" ? "Actual Lived Life" : "Work & Philosophy"}`;

    document.getElementById("roundtableVoices").innerHTML = (data.voices || [])
      .map(
        (v) => `
        <div class="voice-card">
          <div class="voice-role">${v.role}</div>
          <h4>${v.name}</h4>
          <p>${v.take}</p>
          <div class="voice-reply"><strong>Table Dialogue:</strong> ${v.replyToTable}</div>
        </div>`
      )
      .join("");
    document.getElementById("roundtableSynthesis").textContent = data.synthesis || "";
  } catch {
    document.getElementById("tablePromptLabel").textContent = "Could not reach Roundtable endpoint.";
  }
}

async function fetchAndRenderStudy(topic, pushHistory = true) {
  showBanner(`Exploring "${topic}" with Gemini & Library archives...`);
  try {
    const res = await fetch(`/api/search?mode=study&q=${encodeURIComponent(topic)}`, { headers: apiHeaders() });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const title = data.title || topic;
    SEED_TOPICS[title] = data;
    document.getElementById("apiStatusPill").textContent =
      data.source === "gemini" ? "✨ Gemini Live" : "⚠️ Check GEMINI_API_KEY in Aa or Vercel";
    loadTopic(title, pushHistory);
  } catch {
    if (SEED_TOPICS[topic]) loadTopic(topic, pushHistory);
  }
  hideBanner();
}

function loadTopic(key, pushHistory = true) {
  const data = SEED_TOPICS[key];
  if (!data) return;
  state.currentTopic = key;
  if (pushHistory && state.history[state.history.length - 1] !== key) {
    state.history.push(key);
  }

  document.getElementById("backBtn").disabled = state.history.length <= 1;
  document.getElementById("wingBadge").textContent = (data.wing || "Library").toUpperCase();
  document.getElementById("topicTitle").textContent = data.title || key;
  document.getElementById("essenceText").textContent = data.essence || "";

  // Study Trail
  document.getElementById("studyTrailChips").innerHTML = state.history
    .map((h) => `<button type="button" class="branch-chip" onclick="fetchAndRenderStudy('${h.replace(/'/g, "\\'")}', false)">⚓ ${h}</button>`)
    .join(" › ");

  // Exam Question
  document.getElementById("examQuestion").textContent = data.quizQuestion?.question || `Summarize the core idea of ${key}.`;
  document.getElementById("examAnswer").textContent = data.quizQuestion?.answer || data.essence || "";

  // Poem Match Banner
  const poemBanner = document.getElementById("poemMatchBanner");
  if (data.detectedPoemMatch) {
    poemBanner.textContent = `📜 ${data.detectedPoemMatch}`;
    poemBanner.classList.remove("hidden");
  } else {
    poemBanner.classList.add("hidden");
  }

  document.getElementById("memoryList").innerHTML = (data.memoryAnchors || []).map((m) => `<li>${m}</li>`).join("");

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

  // Sticky Tethered Constellation
  const cMap = document.getElementById("constellationMap");
  document.getElementById("pinnedNodeLabel").textContent = `Pinned: ${key}`;
  cMap.innerHTML = "";
  const rootBtn = document.createElement("button");
  rootBtn.type = "button";
  rootBtn.className = "const-node root";
  rootBtn.textContent = `⚓ ROOT: ${key}`;
  cMap.appendChild(rootBtn);

  (data.subConcepts || []).forEach((sub) => {
    const node = document.createElement("button");
    node.type = "button";
    node.className = "const-node";
    node.textContent = `○ ${sub}`;
    node.addEventListener("click", () => {
      if (state.focusLock) addToParkingLot(sub);
      else fetchAndRenderStudy(sub);
    });
    cMap.appendChild(node);
  });

  document.getElementById("wroteText").textContent = data.philosophyVsLife?.wrote || "";
  document.getElementById("livedText").textContent = data.philosophyVsLife?.lived || "";
  document.getElementById("paradoxQuote").textContent = data.philosophyVsLife?.paradox || "";

  document.getElementById("trajectoryList").innerHTML = (data.trajectory || [])
    .map((t) => `<div class="trajectory-step"><strong>${t.step}</strong><p>${t.note}</p></div>`)
    .join("");

  document.getElementById("libraryContainer").innerHTML = `
    <div class="trajectory-step">
      <strong>🎥 Video Lectures & Talks</strong>
      <p><a href="[https://www.youtube.com/results?search_query=$](https://www.youtube.com/results?search_query=$){encodeURIComponent(key + " lecture philosophy literature")}" target="_blank" rel="noopener">Explore Full Lectures on YouTube ↗</a></p>
    </div>
    <div class="trajectory-step">
      <strong>🎧 Audiobooks & Open Texts</strong>
      <p><a href="[https://archive.org/search?query=$](https://archive.org/search?query=$){encodeURIComponent(key)}" target="_blank" rel="noopener">Search Free Texts & Audio on Internet Archive ↗</a></p>
    </div>`;

  renderStoryboardSlide();
  updateSideDrawers();
}

function renderStoryboardSlide() {
  const slides = SEED_TOPICS[state.currentTopic]?.storyboard || [];
  if (!slides.length) return;
  const s = slides[state.storyboardIndex] || slides[0];
  document.getElementById("sbTitle").textContent = s.title;
  document.getElementById("sbText").textContent = s.text;
  document.getElementById("sbCounter").textContent = `Slide ${state.storyboardIndex + 1} of ${slides.length}`;
}

function showStudyScreen() {
  document.getElementById("musicView").classList.add("hidden");
  document.getElementById("studyView").classList.remove("hidden");
}

function showMusicScreen() {
  document.getElementById("studyView").classList.add("hidden");
  document.getElementById("musicView").classList.remove("hidden");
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
    box.innerHTML = `<iframe src="[https://www.youtube.com/embed?listType=search&list=$](https://www.youtube.com/embed?listType=search&list=$){q}" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
  } else if (state.playerType === "spotify") {
    box.innerHTML = `<iframe src="[https://open.spotify.com/embed/search/$](https://open.spotify.com/embed/search/$){q}" allow="encrypted-media"></iframe>`;
  } else {
    box.innerHTML = `<iframe src="[https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/search%3Fq%3D$](https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/search%3Fq%3D$){q}&auto_play=false"></iframe>`;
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
    const gain = audioCtx.createGain();
    gain.gain.value = 0.25;
    gain.connect(audioCtx.destination);
    const freqs = preset === "om" ? [136.1, 204.15] : preset === "harp" ? [220, 329.63] : [174.61, 261.63];
    freqs.forEach((f) => {
      const osc = audioCtx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = f;
      osc.connect(gain);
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
      g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1.1);
      osc.connect(g);
      g.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 1.1);
    });
  } catch {}
}

function initAtmosphereCanvas() {
  const canvas = document.getElementById("atmosphereCanvas");
  const ctx = canvas.getContext("2d");
  const particles = Array.from({ length: 30 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: 1.5 + Math.random() * 2,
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
      const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#9A4B16";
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
  document.getElementById("parkingCount").textContent = String(state.parkingLot.length);
  updateSideDrawers();
  showBanner(`Saved "${item}" to Parking Lot.`);
  setTimeout(hideBanner, 2200);
}

function updateSideDrawers() {
  document.getElementById("historyList").innerHTML = state.history
    .map((h) => `<li><button type="button" class="branch-chip" onclick="showStudyScreen(); fetchAndRenderStudy('${h.replace(/'/g, "\\'")}', false)">${h}</button></li>`)
    .join("");
  document.getElementById("parkingLotList").innerHTML = state.parkingLot.length
    ? state.parkingLot.map((p) => `<li>${p}</li>`).join("")
    : "<li>Empty</li>";
}

function startDictation() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return;
  const rec = new SR();
  rec.lang = "en-US";
  rec.onresult = (e) => {
    const area = document.getElementById("notesArea");
    area.value += (area.value ? "\n" : "") + "• " + e.results[0][0].transcript;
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