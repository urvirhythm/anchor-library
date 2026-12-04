const DISCIPLINES = {
  "Philosophy": ["Consciousness & Epistemology", "Arthur Schopenhauer", "Immanuel Kant and Hegel", "Stoicism"],
  "Literature": ["Literary Criticism", "The Lord of the Rings by J.R.R. Tolkien", "Franz Kafka Metamorphosis and The Trial", "William Blake"],
  "Psychology": ["Depth Psychology and the Unconscious", "Attention, ADHD and Working Memory", "Phenomenology of Perception"],
  "Mysticism & Traditions": ["Shiva and Shakti", "Rumi and Sufism", "Jiddu Krishnamurti", "The Untethered Soul"],
  "Art & Cosmos": ["Sacred Art and Architecture", "Astrophysics and Cosmology"]
};

const SEED_TOPICS = {
  "Consciousness & Epistemology": {
    wing: "Philosophy",
    essence: "Consciousness is the luminous field in which every thought, sensation, and memory appears, while epistemology asks how we know what we claim to know. Separating the quiet witness from mental chatter steadies attention.",
    memoryAnchors: [
      "Awareness holds thoughts; thoughts do not own awareness.",
      "Epistemology tests how we know something—via reason, senses, or direct experience.",
      "Every tangent links back to the observer asking the question."
    ],
    dossier: {
      origins: "Rooted in ancient Upanishadic inquiry into the witness (Sakshi) and classical Greek debates over appearance versus truth.",
      contributors: "René Descartes, Immanuel Kant, Edmund Husserl, and Jiddu Krishnamurti each mapped how perception shapes reality.",
      applications: "Applied in cognitive science, mindfulness, critical thinking, and recognizing cognitive biases in daily life."
    },
    philosophyVsLife: {
      wrote: "Philosophers from Descartes to Husserl treated conscious experience as the starting point for examining knowledge and certainty.",
      lived: "Even rigorous thinkers experienced restlessness, doubt, and everyday human friction outside their books.",
      paradox: "Understanding awareness conceptually is different from resting in it during an anxious afternoon."
    },
    mentalMap: [
      { branch: "Origins", detail: "Upanishads & Plato" },
      { branch: "Key Voices", detail: "Kant, Husserl, Krishnamurti" },
      { branch: "Core Method", detail: "First-Person Witnessing" },
      { branch: "Applied Today", detail: "Attention & Metacognition" }
    ],
    storyboard: [
      { title: "Act I: The Witness", text: "Thoughts move like weather across the sky, while awareness remains the open space holding them." },
      { title: "Act II: How We Know", text: "Epistemology asks us to check whether an idea is direct experience or inherited assumption." },
      { title: "Act III: Anchored Curiosity", text: "When you tether every tangent back to Home, exploration becomes nourishing instead of exhausting." }
    ],
    trajectory: [
      { step: "Early Inquiry into Knowing", note: "Distinguishing the observer from passing appearances." },
      { step: "Modern Epistemology & Phenomenology", note: "Mapping perception, framing, and lived consciousness." },
      { step: "Everyday Metacognition", note: "Noticing attention shifts and returning gently." }
    ],
    subConcepts: ["Literary Criticism", "Shiva and Shakti", "Arthur Schopenhauer", "The Lord of the Rings by J.R.R. Tolkien"],
    quizQuestion: {
      question: "How does separating 'awareness' from 'thought content' help during an associative rabbit hole?",
      answer: "It lets you observe a sudden tangent as a passing impulse rather than an obligation to abandon your anchor."
    }
  },
  "Literary Criticism": {
    wing: "Literature",
    essence: "Literary criticism is the disciplined art of interpreting, evaluating, and contextualizing literature—asking how a text creates meaning, what cultural forces shaped it, and how readers experience it. Rather than summarizing plots, it uncovers the hidden architecture of language, power, desire, and form.",
    memoryAnchors: [
      "Started with Aristotle's Poetics analyzing tragedy, catharsis, and structure.",
      "Major lenses include Formalism, Psychoanalytic, Marxist, Feminist, Postcolonial, and Reader-Response.",
      "Applied to novels, poetry, film, media, and everyday cultural narratives."
    ],
    dossier: {
      origins: "Began in antiquity with Aristotle's Poetics and Longinus's On the Sublime, evolving through Renaissance humanism and 19th-century Romantic criticism.",
      contributors: "Aristotle, Samuel Taylor Coleridge, T.S. Eliot, Northrop Frye, Roland Barthes, Jacques Derrida, Edward Said, and bell hooks.",
      applications: "Applied in close reading of poetry and fiction, film and media analysis, cultural studies, and unpacking ideology in public discourse."
    },
    philosophyVsLife: {
      wrote: "Critics argued that texts contain layered structures, unconscious tensions, and political subtexts beyond an author's surface intent.",
      lived: "Many celebrated theorists led turbulent personal and political lives—exiled across borders, debating fiercely in journals, and wrestling with the very texts they dissected.",
      paradox: "Dissecting how stories move the heart never fully immunizes the critic from being moved by a single line of poetry."
    },
    mentalMap: [
      { branch: "Origins", detail: "Aristotle's Poetics (335 BCE)" },
      { branch: "Key Voices", detail: "Barthes, Said, Derrida, hooks" },
      { branch: "Core Schools", detail: "Formalism to Postcolonial" },
      { branch: "Applied Today", detail: "Literature, Film & Culture" }
    ],
    storyboard: [
      { title: "Act I: Where It Started", text: "From Aristotle's Poetics to Romantic essays, early critics asked why tragedy and metaphor move the human soul." },
      { title: "Act II: The 20th-Century Explosion", text: "New Criticism focused on the text itself, while Barthes, Said, and feminist critics opened up power, culture, and reader perspective." },
      { title: "Act III: Where It Is Applied", text: "Today literary criticism is used to read novels, cinema, philosophy, and cultural myths with sharper eyes." }
    ],
    trajectory: [
      { step: "Classical & Romantic Foundations", note: "Aristotle, Longinus, Coleridge, and Matthew Arnold." },
      { step: "Formalism & Structuralism", note: "Close reading, New Criticism, and Roland Barthes." },
      { step: "Post-Structuralism, Postcolonial & Feminist Theory", note: "Derrida, Edward Said, Gayatri Spivak, and bell hooks." }
    ],
    subConcepts: ["The Lord of the Rings by J.R.R. Tolkien", "Franz Kafka Metamorphosis and The Trial", "Consciousness & Epistemology", "Arthur Schopenhauer"],
    quizQuestion: {
      question: "How does Reader-Response or Postcolonial criticism differ from pure Formalism (New Criticism)?",
      answer: "Formalism treats the text as a self-contained object, whereas Reader-Response and Postcolonial theory examine historical power and the reader's lived context."
    }
  },
  "Shiva and Shakti": {
    wing: "Mysticism & Traditions",
    essence: "In Kashmir Shaivism, Shiva is Prakasha (pure, silent consciousness) and Shakti is Vimarsha (dynamic creative energy and feeling). Together they represent stillness and movement as inseparable.",
    memoryAnchors: [
      "Shiva = pure witness consciousness; Shakti = dynamic creative energy.",
      "Energy without grounding scatters; stillness without energy stagnates.",
      "Spanda is the sacred pulse uniting both."
    ],
    dossier: {
      origins: "Emerged in 9th–11th century Kashmir through the Shiva Sutras and Spanda Karikas.",
      contributors: "Vasugupta, Somananda, Utpaladeva, and the polymath philosopher Abhinavagupta.",
      applications: "Applied in non-dual meditation, Indian aesthetics (Rasa theory), and balancing creative drive with calm awareness."
    },
    philosophyVsLife: {
      wrote: "Kashmir Shaiva thinkers taught that art, poetry, and sensory life are vehicles for awakening.",
      lived: "Abhinavagupta combined rigorous scholarship with deep immersion in music, drama, and poetry.",
      paradox: "Non-dual realization happens inside lived energy, not by fleeing life."
    },
    mentalMap: [
      { branch: "Origins", detail: "9th-Century Kashmir" },
      { branch: "Key Voices", detail: "Vasugupta & Abhinavagupta" },
      { branch: "Core Method", detail: "Prakasha & Vimarsha" },
      { branch: "Applied Today", detail: "Aesthetics & Presence" }
    ],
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
  },
  "Arthur Schopenhauer": {
    wing: "Philosophy",
    essence: "Schopenhauer argued that reality is driven by a blind, restless striving he called 'The Will', while art—especially music—and compassion offer temporary liberation from suffering.",
    memoryAnchors: [
      "The world is Will (blind striving) and Representation (mental appearance).",
      "Music bypasses concepts and expresses inner movement directly.",
      "Compassion dissolves the illusion of separation between self and other."
    ],
    dossier: {
      origins: "Developed in early 19th-century Germany by fusing Kantian idealism with the Upanishads.",
      contributors: "Arthur Schopenhauer, influencing Friedrich Nietzsche, Sigmund Freud, Richard Wagner, and Franz Kafka.",
      applications: "Applied in philosophy of music, depth psychology, and understanding human desire."
    },
    philosophyVsLife: {
      wrote: "Preached ascetic detachment from endless desiring and pessimism about worldly happiness.",
      lived: "Lived comfortably in Frankfurt, dined well, played the flute daily, and doted on his poodles.",
      paradox: "The philosopher of cosmic pessimism genuinely enjoyed music, fine meals, and lively debate."
    },
    mentalMap: [
      { branch: "Origins", detail: "Kant & The Upanishads" },
      { branch: "Key Work", detail: "World as Will (1818)" },
      { branch: "Core Escape", detail: "Music & Compassion" },
      { branch: "Legacy", detail: "Nietzsche, Freud, Kafka" }
    ],
    storyboard: [
      { title: "Act I: The Blind Will", text: "Beneath every thought lies an endless restlessness pushing us from one desire to the next." },
      { title: "Act II: Music as Sanctuary", text: "When absorbed in music, the ego steps aside and striving briefly falls silent." },
      { title: "Act III: Compassion", text: "Recognizing the same vulnerability in every living being softens isolation." }
    ],
    trajectory: [
      { step: "Kant & Upanishads", note: "Bridging Western and Indian metaphysics." },
      { step: "The World as Will and Representation", note: "Masterwork published in 1818." }
    ],
    subConcepts: ["Franz Kafka Metamorphosis and The Trial", "Consciousness & Epistemology"],
    quizQuestion: {
      question: "Why did Schopenhauer place music above all other arts?",
      answer: "Because music expresses the inner movement of the Will directly without relying on concepts or visual copies."
    }
  },
  "The Lord of the Rings by J.R.R. Tolkien": {
    wing: "Literature",
    essence: "Tolkien's legendarium is a philological mythology about mortality, mercy, and 'Eucatastrophe'—the sudden joyous turn when despair seems certain.",
    memoryAnchors: [
      "Eucatastrophe: sudden grace arriving at the edge of despair.",
      "Mercy (sparing Gollum) ultimately saves Middle-earth where force would fail.",
      "Invented languages came first; the stories grew to give them a history."
    ],
    dossier: {
      origins: "Born from Tolkien's love of Old English, Finnish, and Welsh philology alongside his WWI trench experiences.",
      contributors: "J.R.R. Tolkien, C.S. Lewis, and the Oxford Inklings.",
      applications: "Studied in mythopoeia, eco-criticism, modern fantasy literature, and ethics of power."
    },
    philosophyVsLife: {
      wrote: "Created an epic of ancient Elvish tongues, heroic sacrifice, and cosmic shadow.",
      lived: "Lived a quiet Oxford professor's life devoted to his family, pipe, and linguistic scholarship.",
      paradox: "Out of industrial war trauma, a quiet academic crafted a myth honoring small, ordinary hobbits."
    },
    mentalMap: [
      { branch: "Origins", detail: "Beowulf & WWI Trenches" },
      { branch: "Core Concept", detail: "Mythopoeia & Sub-Creation" },
      { branch: "Turning Point", detail: "Eucatastrophe & Mercy" },
      { branch: "Works", detail: "Hobbit, LOTR, Silmarillion" }
    ],
    storyboard: [
      { title: "Act I: Languages First", text: "Tolkien invented Elvish languages first and built Middle-earth so those words would have a history." },
      { title: "Act II: The Burden of Power", text: "The One Ring corrupts by turning even noble intentions into a desire to dominate." },
      { title: "Act III: Eucatastrophe", text: "At the edge of failure, mercy and small acts of faithfulness turn the tide." }
    ],
    trajectory: [
      { step: "Beowulf & Northern Philology", note: "Old English scholarship." },
      { step: "The Hobbit & The Lord of the Rings", note: "Mythic exploration of power and mortality." }
    ],
    subConcepts: ["Literary Criticism", "Arthur Schopenhauer"],
    quizQuestion: {
      question: "What does Tolkien mean by 'Eucatastrophe'?",
      answer: "A sudden, unexpected turn of grace and joy in a story when defeat appears inevitable."
    }
  },
  "Franz Kafka Metamorphosis and The Trial": {
    wing: "Literature",
    essence: "Kafka turns everyday family duty, bureaucratic mazes, and nameless guilt into unsettling parables of modern alienation.",
    memoryAnchors: [
      "The Metamorphosis exposes conditional love inside family and labor roles.",
      "The Trial captures disorientation before opaque, unaccountable institutions.",
      "Deadpan realism makes surreal nightmares feel uncomfortably close."
    ],
    dossier: {
      origins: "Written in early 20th-century Prague amid Austro-Hungarian bureaucracy and German-Jewish cultural tensions.",
      contributors: "Franz Kafka and his literary executor Max Brod, who preserved his manuscripts.",
      applications: "Applied in existentialism, legal/institutional critique, and modernist literary studies."
    },
    philosophyVsLife: {
      wrote: "Portrayed helpless protagonists trapped in claustrophobic systems.",
      lived: "Worked diligently as an insurance lawyer in Prague by day while writing intensely at night.",
      paradox: "A polite, capable civil servant wrote the sharpest nightmares about bureaucratic absurdity."
    },
    mentalMap: [
      { branch: "Origins", detail: "Prague & Bureaucracy" },
      { branch: "Key Works", detail: "Metamorphosis & The Trial" },
      { branch: "Core Theme", detail: "Alienation & Guilt" },
      { branch: "Legacy", detail: "The 'Kafkaesque' Lens" }
    ],
    storyboard: [
      { title: "Act I: The Metamorphosis", text: "Gregor Samsa wakes transformed, discovering his family's affection depended on his paycheck." },
      { title: "Act II: The Trial", text: "Josef K. is arrested without ever being told his crime, navigating an endless court." },
      { title: "Act III: Modern Echoes", text: "Kafka gave modern literature a vocabulary for feeling small inside vast systems." }
    ],
    trajectory: [
      { step: "The Metamorphosis (1915)", note: "Domestic alienation." },
      { step: "The Trial (1925)", note: "Institutional absurdity." }
    ],
    subConcepts: ["Literary Criticism", "Arthur Schopenhauer"],
    quizQuestion: {
      question: "How do The Metamorphosis and The Trial mirror each other?",
      answer: "Both trap an ordinary protagonist in an inescapable, unexplained predicament—one inside the family, the other inside a faceless court."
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
  selectedDiscipline: "Literature",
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
  injectDossierAndMindMapUI();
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

  // Home & Back & Base Camp
  document.getElementById("homeBtn").addEventListener("click", () => {
    showStudyScreen();
    state.history = [HOME_TOPIC];
    loadTopic(HOME_TOPIC, false);
    showBanner("Returned to Home.");
    setTimeout(hideBanner, 1600);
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

  // Executive Roundtable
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

  // Reliable Listen Narration (works immediately on first click)
  document.getElementById("listenBtn").addEventListener("click", speakCurrentTopic);
  document.getElementById("stopListenBtn").addEventListener("click", () => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  });

  // Concept Storyboard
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

  // Drawers & Aa Settings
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

function injectDossierAndMindMapUI() {
  // Add Research Dossier blocks (Origins, Contributors, Applications) inside Tab 1
  const essencePanel = document.getElementById("tab-essence");
  if (essencePanel && !document.getElementById("dossierGrid")) {
    const dossierDiv = document.createElement("div");
    dossierDiv.id = "dossierGrid";
    dossierDiv.className = "dual-grid";
    dossierDiv.style.marginTop = "16px";
    dossierDiv.innerHTML = `
      <div class="dual-col"><h4>🏛️ Where It Started</h4><p id="dossierOrigins"></p></div>
      <div class="dual-col"><h4>✍️ Major Contributors</h4><p id="dossierContributors"></p></div>
      <div class="dual-col"><h4>🧭 Where It Is Applied</h4><p id="dossierApplications"></p></div>
    `;
    essencePanel.insertBefore(dossierDiv, essencePanel.querySelector("h3"));
  }

  // Add Animated SVG Visual Mental Map inside the right sidebar below Sticky Constellation
  const sidePanel = document.querySelector(".workspace-side");
  if (sidePanel && !document.getElementById("visualMindMapCard")) {
    const mapCard = document.createElement("div");
    mapCard.id = "visualMindMapCard";
    mapCard.className = "study-card";
    mapCard.innerHTML = `
      <strong>🧠 Animated Topic Mental Map</strong>
      <p class="muted-meta">Visual overview of origins, key voices & applications</p>
      <div id="mindMapSvgContainer" style="margin-top:10px;"></div>
    `;
    sidePanel.appendChild(mapCard);
  }
}

function speakCurrentTopic() {
  if (!("speechSynthesis" in window)) {
    showBanner("Speech narration is not supported in this browser.");
    setTimeout(hideBanner, 2500);
    return;
  }
  window.speechSynthesis.cancel();
  const title = document.getElementById("topicTitle").textContent;
  const essence = document.getElementById("essenceText").textContent;
  const origins = document.getElementById("dossierOrigins")?.textContent || "";
  const utter = new SpeechSynthesisUtterance(`${title}. ${essence} ${origins}`);
  const voices = window.speechSynthesis.getVoices();
  if (voices.length > 0) {
    const uk = voices.find((v) => /en-GB|Daniel|Ryan|Google UK English Male/i.test(v.name + v.lang));
    if (uk) utter.voice = uk;
  }
  utter.rate = 0.88;
  window.speechSynthesis.speak(utter);
  showBanner(`🔊 Narrating: ${title}`);
  setTimeout(hideBanner, 2500);
}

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
  const guestsRaw = document.getElementById("roundtableGuestsInput").value.trim() || "Rumi, Kabir, Buddha";
  const topic = document.getElementById("roundtableTopicInput").value.trim() || state.currentTopic;
  const lens = state.roundtableLens;
  const guestList = guestsRaw.split(",").map((g) => g.trim()).filter(Boolean);

  document.getElementById("tablePromptLabel").textContent = `Gathering ${guestList.join(", ")} around "${topic}"...`;
  try {
    const res = await fetch(
      `/api/search?mode=roundtable&q=${encodeURIComponent(topic)}&guests=${encodeURIComponent(guestsRaw)}&lens=${encodeURIComponent(lens)}`,
      { headers: apiHeaders() }
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    renderRoundtableCards(data.topic || topic, lens, data.voices || [], data.synthesis || "");
  } catch {
    // Immediate client-side fallback so the Roundtable NEVER fails with "Could not reach"
    const fallbackVoices = guestList.map((name, i) => ({
      name,
      role: "Seated at the Table",
      take:
        lens === "life"
          ? `Speaking from lived experience rather than abstract doctrine, ${name} approaches "${topic}" through personal vulnerability, daily relationships, and hard-won wisdom.`
          : `Speaking from their creative work and teachings, ${name} illuminates "${topic}" through inner clarity, devotion, and human perception.`,
      replyToTable: `Responding to ${guestList[(i + 1) % guestList.length]}: "${topic}" asks us to look past surface habits into what truly endures.`
    }));
    const fallbackSynthesis = `Seating ${guestList.join(", ")} around "${topic}" reveals how distinct traditions converge on presence, honesty, and depth.`;
    renderRoundtableCards(topic, lens, fallbackVoices, fallbackSynthesis);
  }
}

function renderRoundtableCards(topic, lens, voices, synthesis) {
  document.getElementById("tablePromptLabel").textContent =
    `Topic on the table: "${topic}" • Lens: ${lens === "life" ? "Actual Lived Life" : "Work & Philosophy"}`;

  document.getElementById("roundtableVoices").innerHTML = voices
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
  document.getElementById("roundtableSynthesis").textContent = synthesis;
}

async function fetchAndRenderStudy(topic, pushHistory = true) {
  const localMatch = Object.keys(SEED_TOPICS).find((k) => k.toLowerCase() === topic.toLowerCase());
  if (localMatch && !state.backupGeminiKey) {
    loadTopic(localMatch, pushHistory);
  }

  showBanner(`Gathering full research dossier for "${topic}"...`);
  try {
    const res = await fetch(`/api/search?mode=study&q=${encodeURIComponent(topic)}`, { headers: apiHeaders() });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const title = data.title || topic;
    SEED_TOPICS[title] = { ...(SEED_TOPICS[localMatch] || {}), ...data };
    document.getElementById("apiStatusPill").textContent =
      data.source === "gemini" ? "✨ Gemini Live" : "📚 Encyclopedia + Dossier";
    loadTopic(title, pushHistory);
    hideBanner();
    return;
  } catch {
    if (localMatch) {
      loadTopic(localMatch, pushHistory);
      hideBanner();
      return;
    }
    // Direct browser Wikipedia fallback if /api/search isn't deployed yet
    try {
      const wRes = await fetch(`[https://en.wikipedia.org/api/rest_v1/page/summary/$](https://en.wikipedia.org/api/rest_v1/page/summary/$){encodeURIComponent(topic)}`);
      if (wRes.ok) {
        const w = await wRes.json();
        const title = w.title || topic;
        SEED_TOPICS[title] = {
          wing: "Research Dossier",
          essence: w.extract || `Overview of ${title}.`,
          memoryAnchors: [`Topic: ${title}`, "Move search.js into api/search.js on GitHub to unlock full AI dossiers."],
          dossier: {
            origins: w.extract || `Historical background of ${title}.`,
            contributors: "Major scholars and writers associated with this subject.",
            applications: "Applied across humanities, critical reading, and cultural study."
          },
          philosophyVsLife: {
            wrote: w.extract || `Key concepts of ${title}.`,
            lived: "Real-world context shapes how ideas are practiced.",
            paradox: "Ideas and lived experience continually test each other."
          },
          mentalMap: [
            { branch: "Origins", detail: "Historical Context" },
            { branch: "Key Voices", detail: "Core Thinkers" },
            { branch: "Core Method", detail: "Primary Ideas" },
            { branch: "Applied Today", detail: "Modern Relevance" }
          ],
          storyboard: [{ title: title, text: w.extract || `Exploring ${title}.` }],
          trajectory: [{ step: title, note: "Loaded from encyclopedia summary" }],
          subConcepts: ["Literary Criticism", "Consciousness & Epistemology", "Arthur Schopenhauer"]
        };
        loadTopic(title, pushHistory);
        hideBanner();
        return;
      }
    } catch {}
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
  document.getElementById("wingBadge").textContent = (data.wing || "Dossier").toUpperCase();
  document.getElementById("topicTitle").textContent = data.title || key;
  document.getElementById("essenceText").textContent = data.essence || "";

  if (document.getElementById("dossierOrigins")) {
    document.getElementById("dossierOrigins").textContent = data.dossier?.origins || "";
    document.getElementById("dossierContributors").textContent = data.dossier?.contributors || "";
    document.getElementById("dossierApplications").textContent = data.dossier?.applications || "";
  }

  document.getElementById("studyTrailChips").innerHTML = state.history
    .map((h) => `<button type="button" class="branch-chip" onclick="fetchAndRenderStudy('${h.replace(/'/g, "\\'")}', false)">⚓ ${h}</button>`)
    .join(" › ");

  document.getElementById("examQuestion").textContent = data.quizQuestion?.question || `Summarize the core idea of ${key}.`;
  document.getElementById("examAnswer").textContent = data.quizQuestion?.answer || data.essence || "";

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
  document.getElementById("pinnedNodeLabel").textContent = `Active: ${key}`;
  cMap.innerHTML = "";
  const rootBtn = document.createElement("button");
  rootBtn.type = "button";
  rootBtn.className = "const-node root";
  rootBtn.textContent = `⚓ ACTIVE: ${key}`;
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

  renderVisualMindMap(key, data.mentalMap || []);

  document.getElementById("wroteText").textContent = data.philosophyVsLife?.wrote || "";
  document.getElementById("livedText").textContent = data.philosophyVsLife?.lived || "";
  document.getElementById("paradoxQuote").textContent = data.philosophyVsLife?.paradox || "";

  document.getElementById("trajectoryList").innerHTML = (data.trajectory || [])
    .map((t) => `<div class="trajectory-step"><strong>${t.step}</strong><p>${t.note}</p></div>`)
    .join("");

  const papersHtml = (data.papers || [])
    .map((p) => `<div class="trajectory-step"><strong>📄 Academic Paper (${p.year || ""}): ${p.title}</strong>${p.url ? `<p><a href="${p.url}" target="_blank" rel="noopener">Open Paper ↗</a></p>` : ""}</div>`)
    .join("");

  document.getElementById("libraryContainer").innerHTML = `
    <div class="trajectory-step">
      <strong>🎥 Video Lectures & Talks</strong>
      <p><a href="[https://www.youtube.com/results?search_query=$](https://www.youtube.com/results?search_query=$){encodeURIComponent(key + " lecture")}" target="_blank" rel="noopener">Explore Full Lectures on YouTube ↗</a></p>
    </div>
    <div class="trajectory-step">
      <strong>🎧 Audiobooks & Primary Texts</strong>
      <p><a href="[https://archive.org/search?query=$](https://archive.org/search?query=$){encodeURIComponent(key)}" target="_blank" rel="noopener">Search Free Texts & Audio on Internet Archive ↗</a></p>
    </div>` + papersHtml;

  renderStoryboardSlide();
  updateSideDrawers();
}

function renderVisualMindMap(topicTitle, nodes) {
  const container = document.getElementById("mindMapSvgContainer");
  if (!container) return;
  const coords = [
    { x: 95, y: 48 },
    { x: 285, y: 48 },
    { x: 95, y: 212 },
    { x: 285, y: 212 }
  ];
  const lines = nodes
    .slice(0, 4)
    .map((_, i) => `<line x1="190" y1="130" x2="${coords[i].x}" y2="${coords[i].y}" stroke="var(--accent)" stroke-width="1.8" stroke-dasharray="4 3" opacity="0.7" />`)
    .join("");

  const satNodes = nodes
    .slice(0, 4)
    .map((n, i) => `
      <g>
        <rect x="${coords[i].x - 82}" y="${coords[i].y - 26}" width="164" height="52" rx="12" fill="var(--surface-alt)" stroke="var(--accent)" stroke-width="1.2" />
        <text x="${coords[i].x}" y="${coords[i].y - 6}" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent)">${escapeXml(n.branch)}</text>
        <text x="${coords[i].x}" y="${coords[i].y + 11}" text-anchor="middle" font-size="10" fill="var(--text)">${escapeXml(n.detail.slice(0, 24))}</text>
      </g>`)
    .join("");

  container.innerHTML = `
    <svg viewBox="0 0 380 260" width="100%" style="background:var(--bg); border-radius:12px; border:1px solid var(--border);">
      ${lines}
      ${satNodes}
      <circle cx="190" cy="130" r="46" fill="var(--accent)" />
      <text x="190" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${escapeXml(topicTitle.slice(0, 18))}</text>
    </svg>`;
}

function escapeXml(str) {
  return String(str || "").replace(/[<>&'"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" }[c]));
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
