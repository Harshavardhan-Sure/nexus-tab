/* ============================================
   Nexus Tab — v2.1 Refactored & Optimized
   ============================================ */

// ══════════════════════════════════════════════════════════════════════
//  CONSTANTS & DERIVED DATA
// ══════════════════════════════════════════════════════════════════════
let ALL_ENGINES = ENGINE_CATEGORIES.flatMap(cat => cat.engines);
let PREFIX_MAP = new Map(ALL_ENGINES.map(e => [e.prefix, e]));

const ENGINE_ACCENT_COLORS = {
  google: '#4285F4',
  duckduckgo: '#DE5833',
  brave: '#FB542B',
  startpage: '#6573FF',
  gdrive: '#34A853',
  translate: '#4285F4',
  gmail: '#EA4335',
  gphotos: '#FBBC05',
  chatgpt: '#10A37F',
  perplexity: '#20B2AA',
  claude: '#D97757',
  gemini: '#4893FC',
  grok: '#d0cec8',
  you: '#7857FF',
  googleai: '#34A853',
  deepseek: '#4D6BFE',
  stackoverflow: '#F48024',
  github: '#d0cec8',
  mdn: '#83d0f2',
  devdocs: '#6DB33F',
  npm: '#CB3837',
  pypi: '#3775A9',
  dockerhub: '#2496ED',
  caniuse: '#C75000',
  crates: '#DFA53A',
  huggingface: '#FFD21E',
  wikipedia: '#d0cec8',
  arxiv: '#B31B1B',
  youtube: '#FF0000',
  netflix: '#E50914',
  primevideo: '#00A8E1',
  ytmusic: '#FF0000',
  letterboxd: '#00E054',
  amazon: '#FF9900',
  reddit: '#FF4500',
  maps: '#1A73E8',
  wellfound: '#EC4899',
  internshala: '#00A5EC',
};

// ══════════════════════════════════════════════════════════════════════
//  STATE
// ══════════════════════════════════════════════════════════════════════
let activeEngineId = '';
let settings = {};
let quickLinks = [];
let recentSearches = [];
let customEngines = [];
let usageData = {};
let detectedPrefix = null;
let dropdownIndex = -1;
let dropdownItems = [];
let suggestDebounceTimer = null;
let isIncognito = false;
let notesInitialized = false;
let todos = [];
let workspaces = [];
let habits = [];
let snippets = [];
let expandedWorkspaces = new Set();
let engineCatalogOpen = false;
let commandIndex = -1;
let commandItems = [];
let lastCopyableHintValue = null;

// Timer & Ambient Mixer
let timerInterval = null;
let timerSeconds = 25 * 60;
let timerPreset = 25;
let timerRunning = false;
let ambientState = { activeTrack: null, volume: 40, autoPlay: false };
let ambientPlaying = false;
let ambientCtx = null;
let ambientMasterGain = null;
let ambientActiveNodes = [];

// ══════════════════════════════════════════════════════════════════════
//  DOM CACHE (populated once)
// ══════════════════════════════════════════════════════════════════════
const $ = (id) => document.getElementById(id);
const el = (tag, className, text) => {
  const e = document.createElement(tag);
  if (className) e.className = className;
  if (text != null) e.textContent = text;
  return e;
};
let dom;

function cacheDom() {
  dom = {
    searchInput:    $('searchInput'),
    searchWrapper:  $('searchWrapper'),
    enginePrefix:   $('enginePrefix'),
    engineChips:    $('engineChips'),
    engineLabel:    $('engineLabel'),
    dropdown:       $('autocompleteDropdown'),
    hintBar:        $('hintBar'),
    clockSection:   $('clockSection'),
    clockTime:      $('clockTime'),
    clockDate:      $('clockDate'),
    greetingSection: $('greetingSection'),
    greeting:       $('greeting'),
    quickLinks:     $('quickLinks'),
    recentSearches: $('recentSearches'),
    recentItems:    $('recentItems'),
    clearRecent:    $('clearRecent'),
    quoteSection:   $('quoteSection'),
    quoteText:      $('quoteText'),
    quoteAuthor:    $('quoteAuthor'),
    focusBtn:       $('focusBtn'),
    helpBtn:        $('helpBtn'),
    settingsBtn:    $('settingsBtn'),
    settingsPanel:  $('settingsPanel'),
    settingsOverlay:$('settingsOverlay'),
    settingsClose:  null,
    settingsTabs:   null,
    colorPicker:    null,
    notesToggle:    $('notesToggle'),
    notesPanel:     $('notesPanel'),
    notesTextarea:  $('notesTextarea'),
    notesPreviewToggle: $('notesPreviewToggle'),
    notesPreview:       $('notesPreview'),
    notesToggleText:    $('notesToggleText'),
    timerToggle:    $('timerToggle'),
    timerPanel:     $('timerPanel'),
    timerDisplay:   $('timerDisplay'),
    timerStartBtn:  $('timerStartBtn'),
    timerResetBtn:  $('timerResetBtn'),
    incognitoBadge: $('incognitoBadge'),
    quickLinkModal: $('quickLinkModal'),
    engineModal:    $('engineModal'),
    quickLinksManager:    null,
    customEnginesManager: null,
    usageStats:     null,
    toggleLightMode:null,
    bgInput:        null,
    uploadBgBtn:    null,
    clearBgBtn:     null,
    bgDimInput:     null,
    bgBlurInput:    null,
    bgPositionSelect:null,
    bgPositionDropdown: null,
    bgPositionSelectTrigger: null,
    bgPositionSelectLabel: null,
    bgPositionOptions: null,
    densityControl: null,
    customBg:       $('customBg'),
    todoToggle:     $('todoToggle'),
    todoPanel:      $('todoPanel'),
    todoList:       $('todoList'),
    todoForm:       $('todoForm'),
    todoInput:      $('todoInput'),
    widgetDock:     $('widgetDock'),
    commandOverlay: $('commandOverlay'),
    commandInput:   $('commandInput'),
    commandResults: $('commandResults'),
    helpOverlay:    $('helpOverlay'),
    helpClose:      $('helpClose'),
    helpStartBtn:   $('helpStartBtn'),
    weatherWidget:              $('weatherWidget'),
    weatherSummary:             $('weatherSummary'),
    weatherIcon:                $('weatherIcon'),
    weatherTemp:                $('weatherTemp'),
    weatherCity:                $('weatherCity'),
    weatherFeels:               $('weatherFeels'),
    weatherHumidity:            $('weatherHumidity'),
    weatherWind:                $('weatherWind'),
    weatherForecast:            $('weatherForecast'),
    toggleWeather:              null,
    weatherLocationInput:       null,
    weatherLocationSearchBtn:   null,
    weatherLocationStatus:      null,
    weatherUnitControl:         null,
    customNameInput:            null,
    bgAttribution:              $('bgAttribution'),
    attributionLink:            $('attributionLink'),
    workspaceToggle:  $('workspaceToggle'),
    workspacePanel:   $('workspacePanel'),
    workspaceList:    $('workspaceList'),
    workspaceSaveForm:  $('workspaceSaveForm'),
    workspaceSaveInput: $('workspaceSaveInput'),
    workspaceEmpty:     $('workspaceEmpty'),
    worldClockWidget:   $('worldClockWidget'),
    worldClockSummary:  $('worldClockSummary'),
    worldClockPrimary:  $('worldClockPrimary'),
    worldClockList:     $('worldClockList'),
    worldClockDropdown: $('worldClockDropdown'),
    worldClockSelectTrigger: $('worldClockSelectTrigger'),
    worldClockSelectLabel:   $('worldClockSelectLabel'),
    worldClockMenu:     $('worldClockMenu'),
    worldClockSearch:   $('worldClockSearch'),
    worldClockOptions:  $('worldClockOptions'),
    worldClockAddBtn:   $('worldClockAddBtn'),
    todoDateWrap:       $('todoDateWrap'),
    todoDateInput:      $('todoDateInput'),
    todoDateBtn:        $('todoDateBtn'),
    todoCalendarPopover:$('todoCalendarPopover'),
    calMonthLabel:      $('calMonthLabel'),
    calPrevBtn:         $('calPrevBtn'),
    calNextBtn:         $('calNextBtn'),
    calDays:            $('calDays'),
    habitToggle:        $('habitToggle'),
    habitPanel:         $('habitPanel'),
    habitProgress:      $('habitProgress'),
    habitList:          $('habitList'),
    habitEmpty:         $('habitEmpty'),
    habitForm:          $('habitForm'),
    habitInput:         $('habitInput'),
    snippetsToggle:     $('snippetsToggle'),
    snippetsPanel:      $('snippetsPanel'),
    snippetsSearch:     $('snippetsSearch'),
    snippetsList:       $('snippetsList'),
    snippetsEmpty:      $('snippetsEmpty'),
    snippetsForm:       $('snippetsForm'),
    snippetLabelInput:  $('snippetLabelInput'),
    snippetValueInput:  $('snippetValueInput'),
    ambientAutoPlay:    $('ambientAutoPlay'),
    ambientTracks:      $('ambientTracks'),
    ambientVolume:      $('ambientVolume'),
  };
}

// ══════════════════════════════════════════════════════════════════════
//  INITIALIZATION — phased for fast first-paint
// ══════════════════════════════════════════════════════════════════════
function init() {
  cacheDom();
  detectIncognito();
  loadAllData();

  // Phase 1: Critical path — what the user sees immediately
  applyAccentColor();
  applyTheme();
  applyLayoutDensity();
  applyBackgroundControls();
  loadBackground();
  startClock();
  renderGreeting();
  updateLabel();
  updateSearchEnginePrefix();
  renderChips();
  renderQuickLinks();
  renderTodos();
  renderHabits();
  renderSnippets();
  initWorldClocks();
  applyVisibilitySettings();
  initWeather();
  initAmbientMixer();
  initCurrencyRates();
  bindEvents();
  dom.searchInput.focus();
  document.body.classList.add('fouc-ready');

  // Phase 2: Deferred — non-critical, off-screen, or lazy
  requestAnimationFrame(() => {
    renderQuote();

    handleInitialHash();
    maybeShowOnboarding();

    // Register PWA service worker (only in standard tab context, not inside extension)
    if ('serviceWorker' in navigator && window.location.protocol !== 'chrome-extension:') {
      navigator.serviceWorker.register('./sw.js')
        .then(reg => console.log('Nexus Tab PWA: Service Worker registered successfully on scope', reg.scope))
        .catch(err => console.error('Nexus Tab PWA: Service Worker registration failed:', err));
    }
  });
}

// ══════════════════════════════════════════════════════════════════════
//  DATA PERSISTENCE
// ══════════════════════════════════════════════════════════════════════
function safeGetJSON(key, fallback) {
  if (isIncognito) return fallback;
  try {
    const val = localStorage.getItem(key);
    return val !== null ? JSON.parse(val) : fallback;
  } catch { return fallback; }
}

function safeGetArray(key, fallback) {
  const value = safeGetJSON(key, fallback);
  return Array.isArray(value) ? value : fallback;
}

function safeGetObject(key, fallback) {
  const value = safeGetJSON(key, fallback);
  return value && typeof value === 'object' && !Array.isArray(value) ? value : fallback;
}

function safeGetRaw(key, fallback) {
  if (isIncognito) return fallback;
  try {
    const val = localStorage.getItem(key);
    return val !== null ? val : fallback;
  } catch { return fallback; }
}

function safeSetJSON(key, value) {
  if (isIncognito) return;
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

function safeSetRaw(key, value) {
  if (isIncognito) return;
  try { localStorage.setItem(key, value); } catch {}
}

function removeStoredValue(key) {
  try { localStorage.removeItem(key); } catch {}
}

function loadStoredState() {
  return {
    settings: { ...DEFAULT_SETTINGS, ...safeGetObject(STORAGE_KEYS.settings, {}) },
    quickLinks: safeGetArray(STORAGE_KEYS.quickLinks, DEFAULT_QUICK_LINKS),
    recentSearches: safeGetArray(STORAGE_KEYS.recentSearches, []),
    customEngines: safeGetArray(STORAGE_KEYS.customEngines, []),
    usageData: safeGetObject(STORAGE_KEYS.usage, {}),
    todos: safeGetArray(STORAGE_KEYS.todos, []),
    workspaces: safeGetArray(STORAGE_KEYS.workspaces, []),
    habits: safeGetArray(STORAGE_KEYS.habits, []),
    snippets: safeGetArray(STORAGE_KEYS.snippets, []),
  };
}

function loadSavedEngineId() {
  const savedEngine = safeGetRaw(STORAGE_KEYS.engine, null);
  return savedEngine && ALL_ENGINES.some(e => e.id === savedEngine) ? savedEngine : DEFAULT_ENGINE;
}

function loadAllData() {
  const storedState = loadStoredState();
  settings = storedState.settings;
  quickLinks = storedState.quickLinks.map(link => ({ ...link }));
  recentSearches = storedState.recentSearches;
  customEngines = storedState.customEngines;
  usageData = storedState.usageData;
  todos = storedState.todos;
  workspaces = storedState.workspaces;
  habits = storedState.habits;
  snippets = storedState.snippets;
  loadCustomEngines();
  activeEngineId = loadSavedEngineId();
}

function saveSettings()       { safeSetJSON(STORAGE_KEYS.settings, settings); }
function saveQuickLinks()     { safeSetJSON(STORAGE_KEYS.quickLinks, quickLinks); }
function saveRecentSearches() { safeSetJSON(STORAGE_KEYS.recentSearches, recentSearches); }
function saveUsage()          { safeSetJSON(STORAGE_KEYS.usage, usageData); }
function saveEngine(id)       { safeSetRaw(STORAGE_KEYS.engine, id); }
function saveCustomEngines()  { safeSetJSON(STORAGE_KEYS.customEngines, customEngines); }
function saveTodos()          { safeSetJSON(STORAGE_KEYS.todos, todos); }
function saveWorkspaces()     { safeSetJSON(STORAGE_KEYS.workspaces, workspaces); }
function saveHabits()         { safeSetJSON(STORAGE_KEYS.habits, habits); }
function saveSnippets()       { safeSetJSON(STORAGE_KEYS.snippets, snippets); }

// ══════════════════════════════════════════════════════════════════════
//  INCOGNITO DETECTION
// ══════════════════════════════════════════════════════════════════════
function detectIncognito() {
  try {
    if (chrome?.extension?.inIncognitoContext) {
      isIncognito = true;
      dom.incognitoBadge.style.display = 'flex';
      document.body.classList.add('incognito-active');
    }
  } catch {}
}

// ══════════════════════════════════════════════════════════════════════
//  ACCENT COLOR & WALLPAPER COLOR EXTRACTION
// ══════════════════════════════════════════════════════════════════════
function normalizeHexColor(val) {
  if (!val) return null;
  val = val.trim();
  if (!val.startsWith('#')) val = '#' + val;
  if (/^#[0-9a-fA-F]{6}$/.test(val)) return val.toLowerCase();
  if (/^#[0-9a-fA-F]{3}$/.test(val)) {
    return ('#' + val[1] + val[1] + val[2] + val[2] + val[3] + val[3]).toLowerCase();
  }
  return null;
}

function applyAccentColor() {
  const rawHex = settings.accentHex || ACCENT_COLORS[settings.accentColor] || '#3ecf8e';
  const hex = normalizeHexColor(rawHex) || '#3ecf8e';
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);

  const root = document.documentElement.style;
  root.setProperty('--accent', hex);
  root.setProperty('--accent-dim', `rgba(${r},${g},${b},0.12)`);
  root.setProperty('--accent-glow', `rgba(${r},${g},${b},0.25)`);
  root.setProperty('--text-accent', hex);
  root.setProperty('--border-active', hex);

  // Check if current color matches a preset swatch
  const isPreset = Object.values(ACCENT_COLORS).includes(hex.toLowerCase());

  document.querySelectorAll('.color-swatch').forEach(s => {
    s.classList.toggle('active', s.dataset.color === settings.accentColor && isPreset);
  });

  // Sync custom color input & hex text input
  const customInput = $('customColorInput');
  if (customInput) {
    customInput.value = hex;
    customInput.classList.toggle('active', !isPreset);
  }

  const customHexInput = $('customColorHexInput');
  if (customHexInput && document.activeElement !== customHexInput) {
    customHexInput.value = hex.toUpperCase();
  }
}

function updateExtractBgButtonVisibility() {
  const btn = $('extractBgColorBtn');
  if (!btn) return;
  const hasBg = settings.hasBackground || settings.useUnsplash;
  btn.style.display = hasBg ? 'inline-flex' : 'none';
}

function extractColorFromImage(imageUrl) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'Anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const sampleSize = 64;
        canvas.width = sampleSize;
        canvas.height = sampleSize;
        ctx.drawImage(img, 0, 0, sampleSize, sampleSize);
        const imgData = ctx.getImageData(0, 0, sampleSize, sampleSize).data;

        // Bucket colors by hue and pick one with good saturation & balanced lightness
        let bestR = 62, bestG = 207, bestB = 142; // fallback emerald
        let maxScore = -1;

        for (let i = 0; i < imgData.length; i += 16) { // step by 4 pixels (16 values)
          const r = imgData[i];
          const g = imgData[i + 1];
          const b = imgData[i + 2];
          const a = imgData[i + 3];
          if (a < 128) continue;

          // RGB to HSL
          const rf = r / 255, gf = g / 255, bf = b / 255;
          const max = Math.max(rf, gf, bf), min = Math.min(rf, gf, bf);
          const l = (max + min) / 2;
          const d = max - min;
          const s = max === min ? 0 : (l > 0.5 ? d / (2 - max - min) : d / (max + min));

          // Favor medium-bright, saturated vibrant colors suitable for UI accents
          // Penalize too dark (<0.25) or too washed out (>0.85) or grayscale (s < 0.2)
          if (s < 0.2 || l < 0.25 || l > 0.85) continue;
          const score = s * 1.5 + (1 - Math.abs(l - 0.55));
          if (score > maxScore) {
            maxScore = score;
            bestR = r;
            bestG = g;
            bestB = b;
          }
        }

        const toHex = (n) => n.toString(16).padStart(2, '0');
        resolve(`#${toHex(bestR)}${toHex(bestG)}${toHex(bestB)}`);
      } catch (err) {
        reject(err);
      }
    };
    img.onerror = () => reject(new Error('Failed to load image for color extraction'));
    img.src = imageUrl;
  });
}

async function extractColorFromBackground() {
  let url = null;
  if (settings.useUnsplash) {
    url = getDailyUnsplashWallpaper();
  } else if (settings.hasBackground) {
    try {
      url = await readBackgroundImage();
    } catch (e) {
      console.error(e);
    }
  }

  if (!url) {
    flashHint('No background image active', 'warning');
    return;
  }

  try {
    flashHint('Sampling palette...', 'info', 1200);
    const hex = await extractColorFromImage(url);
    if (hex) {
      settings.accentColor = 'custom';
      settings.accentHex = hex;
      saveSettings();
      applyAccentColor();
      updateSearchEnginePrefix();
      renderChips();
      flashHint(`Matched wallpaper accent (${hex.toUpperCase()})`, 'success');
    }
  } catch (err) {
    console.error('Wallpaper color extraction failed', err);
    flashHint('Could not extract color from background', 'error');
  }
}

function getEngineAccent(engine) {
  return engine?.color
    || ENGINE_ACCENT_COLORS[engine?.id]
    || settings.accentHex
    || ACCENT_COLORS[settings.accentColor]
    || '#d27a57';
}

function getEngineFaviconHost(engine) {
  try {
    return new URL(engine.url).hostname;
  } catch {
    return '';
  }
}

function createEngineIcon(engine, cssClass) {
  const svgMarkup = typeof ENGINE_SVGS !== 'undefined' && ENGINE_SVGS[engine.id];
  if (svgMarkup) {
    const wrap = el('span', cssClass || 'chip-favicon-svg');
    wrap.innerHTML = svgMarkup;
    return wrap;
  }
  const img = document.createElement('img');
  img.className = cssClass === 'engine-prefix-svg' ? 'engine-prefix-favicon' : 'chip-favicon';
  img.alt = '';
  img.loading = 'lazy';
  try { img.src = FAVICON_BASE + new URL(engine.url).hostname; } catch {}
  return img;
}

function updateSearchEnginePrefix() {
  const engine = ALL_ENGINES.find(e => e.id === activeEngineId);
  if (!engine || !dom?.enginePrefix) return;

  document.documentElement.style.setProperty('--engine-color', getEngineAccent(engine));
  dom.searchInput.setAttribute('aria-label', `Search with ${engine.label}`);

  const fallback = (engine.label || engine.prefix || '?').charAt(0).toUpperCase();
  dom.enginePrefix.textContent = '';

  const svgMarkup = typeof ENGINE_SVGS !== 'undefined' && ENGINE_SVGS[engine.id];
  if (svgMarkup) {
    const wrap = el('span', 'engine-prefix-svg');
    wrap.innerHTML = svgMarkup;
    dom.enginePrefix.appendChild(wrap);
    return;
  }

  const host = getEngineFaviconHost(engine);
  if (!host) {
    dom.enginePrefix.textContent = fallback;
    return;
  }

  const img = document.createElement('img');
  img.className = 'engine-prefix-favicon';
  img.alt = '';
  img.decoding = 'async';
  img.src = FAVICON_BASE + host;
  img.addEventListener('error', () => {
    dom.enginePrefix.textContent = fallback;
  }, { once: true });
  dom.enginePrefix.appendChild(img);
}

// ══════════════════════════════════════════════════════════════════════
//  CUSTOM ENGINES
// ══════════════════════════════════════════════════════════════════════
function loadCustomEngines() {
  const idx = ENGINE_CATEGORIES.findIndex(c => c.category === 'Custom');
  if (idx >= 0) ENGINE_CATEGORIES.splice(idx, 1);

  if (customEngines.length > 0) {
    ENGINE_CATEGORIES.push({
      category: 'Custom',
      engines: customEngines.map(ce => ({
        id: `custom-${ce.prefix}`,
        label: ce.name,
        prefix: ce.prefix,
        url: ce.url,
      })),
    });
  }

  ALL_ENGINES = ENGINE_CATEGORIES.flatMap(cat => cat.engines);
  PREFIX_MAP = new Map(ALL_ENGINES.map(e => [e.prefix, e]));
}

// ══════════════════════════════════════════════════════════════════════
//  GREETING
// ══════════════════════════════════════════════════════════════════════
function getGreeting() {
  const hour = new Date().getHours();
  const day = new Date().getDay();
  const name = settings.customName || 'Harsha';

  if (Math.random() < 0.2) {
    const generics = [`Welcome, ${name}!`, `What’s on your mind, ${name}?`];
    return generics[Math.floor(Math.random() * generics.length)];
  }

  const greetings = [];

  if (hour >= 5 && hour < 12) {
    greetings.push(`Good morning, ${name}!`);
  } else if (hour >= 12 && hour < 18) {
    greetings.push(`Good afternoon, ${name}!`);
  } else if (hour >= 18 && hour < 23) {
    greetings.push(`Good evening, ${name}!`, `Evening, ${name}!`);
  } else if (hour >= 23) {
    greetings.push('Hello, night owl!');
  } else {
    greetings.push(`Good night, ${name}!`);
  }

  if (day === 1 && hour < 16) greetings.push(`Happy Monday, ${name}!`);
  else if (day === 2) greetings.push(`Happy Tuesday, ${name}!`);
  else if (day === 5 && hour < 16) greetings.push(`Happy Friday, ${name}!`);
  else if (day === 5 && hour >= 16) greetings.push(`Happy Weekend, ${name}!`);
  else if (day === 0 || day === 6) greetings.push(`Happy Weekend, ${name}!`);

  return greetings[Math.floor(Math.random() * greetings.length)];
}

function renderGreeting() {
  dom.greeting.textContent = getGreeting();
}

// ══════════════════════════════════════════════════════════════════════
//  QUICK LINKS
// ══════════════════════════════════════════════════════════════════════
let qlDragIndex = -1;

function renderQuickLinks() {
  dom.quickLinks.innerHTML = '';
  const frag = document.createDocumentFragment();

  quickLinks.forEach((link, index) => {
    const a = el('a', 'quick-link');
    a.href = link.url;
    a.title = link.name;
    a.draggable = true;
    a.dataset.qlIndex = index;

    // Drag-and-drop handlers
    a.addEventListener('dragstart', (e) => {
      qlDragIndex = index;
      a.classList.add('is-dragging');
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', String(index));
    });
    a.addEventListener('dragend', () => {
      a.classList.remove('is-dragging');
      document.querySelectorAll('.quick-link.drag-over').forEach(el => el.classList.remove('drag-over'));
      qlDragIndex = -1;
    });
    a.addEventListener('dragover', (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      a.classList.add('drag-over');
    });
    a.addEventListener('dragleave', () => {
      a.classList.remove('drag-over');
    });
    a.addEventListener('drop', (e) => {
      e.preventDefault();
      a.classList.remove('drag-over');
      const fromIndex = qlDragIndex;
      const toIndex = index;
      if (fromIndex >= 0 && fromIndex !== toIndex) {
        const [moved] = quickLinks.splice(fromIndex, 1);
        quickLinks.splice(toIndex, 0, moved);
        saveQuickLinks();
        renderQuickLinks();
      }
    });

    const iconWrap = el('div', 'quick-link-icon');
    const img = document.createElement('img');
    try { img.src = FAVICON_BASE + new URL(link.url).hostname; } catch { img.src = ''; }
    img.alt = '';
    img.loading = 'lazy';
    iconWrap.appendChild(img);

    const removeBtn = el('button', 'quick-link-remove', '×');
    removeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      quickLinks.splice(index, 1);
      saveQuickLinks();
      renderQuickLinks();
    });

    a.append(removeBtn, iconWrap, el('span', 'quick-link-label', link.name));
    frag.appendChild(a);
  });

  const addBtn = el('button', 'quick-link-add');
  addBtn.innerHTML = '<div class="quick-link-add-icon">+</div><span class="quick-link-add-label">Add</span>';
  addBtn.addEventListener('click', () => openQuickLinkModal());
  frag.appendChild(addBtn);

  dom.quickLinks.appendChild(frag);
}

// ══════════════════════════════════════════════════════════════════════
//  DAILY QUOTE
// ══════════════════════════════════════════════════════════════════════
function renderQuote() {
  const q = getDailyQuote();
  dom.quoteText.textContent = `"${q.text}"`;
  dom.quoteAuthor.textContent = `— ${q.author}`;
}

// ══════════════════════════════════════════════════════════════════════
//  VISIBILITY SETTINGS
// ══════════════════════════════════════════════════════════════════════
const TOGGLE_MAP = {
  toggleFocusMode:       'focusMode',
  toggleClock:           'showClock',
  toggleWeather:         'showWeather',
  toggleWorldClock:      'showWorldClock',
  toggleGreeting:        'showGreeting',
  toggleQuickLinks:     'showQuickLinks',
  toggleRecentSearches: 'showRecentSearches',
  toggleSuggestions:    'showSuggestions',
  toggleQuote:          'showQuote',
  toggleEngineChips:    'showEngineChips',
  toggleWidgetDock:     'showWidgetDock',
  toggleHistoryResults: 'showHistoryResults',
  toggleTopSitesResults:'showTopSitesResults',
  toggleUnsplash:        'useUnsplash',
  toggle24hClock:        'use24hClock',
};

function applyFocusMode() {
  const isFocus = Boolean(settings.focusMode);
  document.body.classList.toggle('focus-mode', isFocus);
  if (dom.focusBtn) {
    dom.focusBtn.classList.toggle('active', isFocus);
    dom.focusBtn.setAttribute('aria-pressed', isFocus ? 'true' : 'false');
    dom.focusBtn.title = isFocus ? 'Exit Focus Mode (Alt+F)' : 'Focus Mode (Alt+F)';
  }
}

function toggleFocusMode(forceState) {
  const nextState = typeof forceState === 'boolean' ? forceState : !settings.focusMode;
  settings.focusMode = nextState;
  saveSettings();
  applyFocusMode();
  applyVisibilitySettings();
  flashHint(nextState ? 'Focus mode enabled (Zen)' : 'Focus mode disabled', 'info', 1800);
}

function applyVisibilitySettings() {
  applyFocusMode();

  if (dom.clockSection) {
    dom.clockSection.style.display = settings.showClock ? '' : 'none';
  }
  if (dom.weatherWidget) {
    dom.weatherWidget.style.display = settings.showWeather ? 'flex' : 'none';
  }
  if (dom.worldClockWidget) {
    dom.worldClockWidget.style.display = settings.showWorldClock ? 'flex' : 'none';
  }
  dom.greetingSection.style.display = settings.showGreeting ? '' : 'none';
  dom.quickLinks.style.display   = settings.showQuickLinks ? '' : 'none';
  dom.quoteSection.style.display = settings.showQuote ? '' : 'none';
  dom.engineChips.style.display  = settings.showEngineChips ? '' : 'none';
  dom.widgetDock.style.display   = settings.showWidgetDock ? '' : 'none';

  Object.entries(TOGGLE_MAP).forEach(([elId, key]) => {
    const el = $(elId);
    if (el) el.checked = Boolean(settings[key]);
  });

  if (dom.customNameInput) {
    dom.customNameInput.value = settings.customName || '';
  }

  syncRecentSearchesVisibility();
}

function applyLayoutDensity() {
  document.body.dataset.density = settings.layoutDensity || 'balanced';
  dom.densityControl?.querySelectorAll('button').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.density === document.body.dataset.density);
  });
}

function applyBackgroundControls() {
  const dim = Number.isFinite(Number(settings.backgroundDim)) ? Number(settings.backgroundDim) : DEFAULT_SETTINGS.backgroundDim;
  const blur = Number.isFinite(Number(settings.backgroundBlur)) ? Number(settings.backgroundBlur) : DEFAULT_SETTINGS.backgroundBlur;
  const position = settings.backgroundPosition || DEFAULT_SETTINGS.backgroundPosition;

  document.documentElement.style.setProperty('--background-dim', `${dim / 100}`);
  document.documentElement.style.setProperty('--background-blur', `${blur}px`);
  document.documentElement.style.setProperty('--background-position', position);

  if (dom.bgDimInput) dom.bgDimInput.value = dim;
  if (dom.bgBlurInput) dom.bgBlurInput.value = blur;
  if (dom.bgPositionSelect) dom.bgPositionSelect.value = position;
  syncBgPositionDropdownUI(position);
}

function syncBgPositionDropdownUI(position) {
  if (dom.bgPositionSelectLabel) {
    dom.bgPositionSelectLabel.textContent = position.charAt(0).toUpperCase() + position.slice(1);
  }
  if (dom.bgPositionOptions) {
    dom.bgPositionOptions.querySelectorAll('.nexus-select-option').forEach(opt => {
      const isSelected = opt.dataset.value === position;
      opt.classList.toggle('selected', isSelected);
      opt.setAttribute('aria-selected', isSelected ? 'true' : 'false');
    });
  }
}

function closeBgPositionDropdown() {
  if (!dom.bgPositionDropdown) return;
  dom.bgPositionDropdown.classList.remove('open');
  dom.bgPositionSelectTrigger?.setAttribute('aria-expanded', 'false');
}

// ══════════════════════════════════════════════════════════════════════
//  CHIP RENDERING — with pre-computed maxUsage
// ══════════════════════════════════════════════════════════════════════
const COMPACT_ENGINE_IDS = [
  'google',
  'chatgpt',
  'perplexity',
  'github',
  'youtube',
  'reddit',
  'maps',
];

function createEngineChip(engine, maxCount) {
  const chip = el('button', 'engine-chip');
  chip.setAttribute('role', 'radio');
  chip.setAttribute('data-engine', engine.id);

  const isActive = engine.id === activeEngineId;
  chip.setAttribute('aria-checked', isActive ? 'true' : 'false');
  chip.setAttribute('tabindex', isActive ? '0' : '-1');

  chip.appendChild(createEngineIcon(engine, 'chip-favicon-svg'));
  chip.appendChild(document.createTextNode(engine.label));
  chip.appendChild(el('span', 'chip-prefix', engine.prefix));

  const count = usageData[engine.id] || 0;
  if (count > 0 && maxCount > 0) {
    const bar = el('div', 'chip-usage-bar');
    bar.style.transform = `scaleX(${count / maxCount})`;
    chip.appendChild(bar);
  }

  chip.addEventListener('click', () => selectEngine(engine.id));
  return chip;
}

function getCompactEngines(limit = 7) {
  const byId = new Map(ALL_ENGINES.map(engine => [engine.id, engine]));
  const compact = [];
  const seen = new Set();
  const addEngine = (engine) => {
    if (!engine || seen.has(engine.id) || compact.length >= limit) return;
    compact.push(engine);
    seen.add(engine.id);
  };

  addEngine(byId.get(activeEngineId));

  Object.entries(usageData)
    .sort((a, b) => b[1] - a[1])
    .forEach(([engineId]) => addEngine(byId.get(engineId)));

  COMPACT_ENGINE_IDS.forEach(engineId => addEngine(byId.get(engineId)));
  ALL_ENGINES.forEach(addEngine);

  return compact;
}

function createEngineGroup(category, maxCount) {
  const group = el('div', 'engine-group');
  group.appendChild(el('span', 'category-label', category.category));

  const chipsRow = el('div', 'engine-group-chips');
  category.engines.forEach(engine => {
    chipsRow.appendChild(createEngineChip(engine, maxCount));
  });

  group.appendChild(chipsRow);
  return group;
}

function createMoreButtonIcon(isOpen) {
  const icon = el('span', 'engine-more-icon');
  icon.setAttribute('aria-hidden', 'true');
  icon.innerHTML = isOpen
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m18 15-6-6-6 6"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="5" r="2"/><circle cx="12" cy="5" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="12" cy="19" r="2"/><circle cx="19" cy="19" r="2"/></svg>';
  return icon;
}

function renderChips() {
  dom.engineChips.innerHTML = '';
  const fragment = document.createDocumentFragment();
  const usageValues = Object.values(usageData);
  const maxCount = usageValues.length > 0 ? Math.max(...usageValues) : 0;

  const compactRow = el('div', 'engine-compact-row');
  getCompactEngines().forEach(engine => {
    compactRow.appendChild(createEngineChip(engine, maxCount));
  });

  const moreBtn = el('button', 'engine-more-btn');
  moreBtn.type = 'button';
  moreBtn.setAttribute('aria-expanded', engineCatalogOpen ? 'true' : 'false');
  moreBtn.append(createMoreButtonIcon(engineCatalogOpen), document.createTextNode(engineCatalogOpen ? 'Less' : 'More'));
  moreBtn.addEventListener('click', () => {
    engineCatalogOpen = !engineCatalogOpen;
    renderChips();
    dom.searchInput.focus();
  });
  compactRow.appendChild(moreBtn);
  fragment.appendChild(compactRow);

  if (engineCatalogOpen) {
    const catalog = el('div', 'engine-catalog visible');
    ENGINE_CATEGORIES.forEach(category => {
      if (category.engines.length > 0) {
        catalog.appendChild(createEngineGroup(category, maxCount));
      }
    });
    fragment.appendChild(catalog);
  }

  document.body.classList.toggle('catalog-open', engineCatalogOpen);
  dom.engineChips.appendChild(fragment);
}

// ══════════════════════════════════════════════════════════════════════
//  ENGINE SELECTION
// ══════════════════════════════════════════════════════════════════════
function selectEngine(engineId) {
  if (activeEngineId === engineId) return;
  activeEngineId = engineId;
  saveEngine(engineId);
  renderChips();
  updateLabel();
  updateSearchEnginePrefix();
  dom.searchInput.focus();
}

function updateLabel() {
  const engine = ALL_ENGINES.find(e => e.id === activeEngineId);
  if (engine) dom.engineLabel.textContent = `SEARCH WITH ${engine.label.toUpperCase()}`;
}

// ══════════════════════════════════════════════════════════════════════
//  RECENT SEARCHES
// ══════════════════════════════════════════════════════════════════════
function addRecentSearch(query, engineId) {
  recentSearches = recentSearches.filter(r => r.query !== query);
  recentSearches.unshift({ query, engineId, time: Date.now() });
  if (recentSearches.length > 8) recentSearches.length = 8;
  saveRecentSearches();
}

function syncRecentSearchesVisibility() {
  if (
    settings.showRecentSearches &&
    recentSearches.length > 0 &&
    dom.searchInput.value.trim() === '' &&
    document.activeElement === dom.searchInput
  ) {
    renderRecentSearches();
  } else {
    hideRecentSearches();
  }
}

function renderRecentSearches() {
  if (!settings.showRecentSearches || recentSearches.length === 0) {
    dom.recentSearches.style.display = 'none';
    return;
  }

  dom.recentItems.innerHTML = '';
  const frag = document.createDocumentFragment();

  recentSearches.forEach((item, index) => {
    const chip = el('div', 'recent-item');

    const engine = ALL_ENGINES.find(e => e.id === item.engineId);
    if (engine) chip.appendChild(el('span', 'recent-item-engine', engine.prefix));

    chip.appendChild(document.createTextNode(item.query));

    const remove = el('button', 'recent-item-remove', '×');
    remove.addEventListener('click', (e) => {
      e.stopPropagation();
      recentSearches.splice(index, 1);
      saveRecentSearches();
      renderRecentSearches();
    });
    chip.appendChild(remove);

    chip.addEventListener('click', () => {
      dom.searchInput.value = item.query;
      if (item.engineId && ALL_ENGINES.some(engine => engine.id === item.engineId)) {
        activeEngineId = item.engineId;
      }
      executeSearch();
    });

    frag.appendChild(chip);
  });

  dom.recentItems.appendChild(frag);
  dom.recentSearches.style.display = '';
}

function hideRecentSearches() {
  dom.recentSearches.style.display = 'none';
}

// ══════════════════════════════════════════════════════════════════════
//  USAGE ANALYTICS
// ══════════════════════════════════════════════════════════════════════
function trackUsage(engineId) {
  usageData[engineId] = (usageData[engineId] || 0) + 1;
  saveUsage();
}

function renderUsageStats() {
  dom.usageStats.innerHTML = '';
  const sorted = Object.entries(usageData).sort((a, b) => b[1] - a[1]).slice(0, 5);

  if (sorted.length === 0) {
    dom.usageStats.innerHTML = '<p style="font-size:0.75rem;color:var(--text-muted)">No searches yet.</p>';
    return;
  }

  const maxVal = sorted[0][1];
  const frag = document.createDocumentFragment();

  sorted.forEach(([engineId, count]) => {
    const engine = ALL_ENGINES.find(e => e.id === engineId);
    if (!engine) return;

    const row = el('div', 'usage-stat-row');
    const barInner = el('div', 'usage-stat-bar');
    barInner.style.width = `${(count / maxVal) * 100}%`;
    const barBg = el('div', 'usage-stat-bar-bg');
    barBg.appendChild(barInner);
    row.append(el('span', 'usage-stat-label', engine.label), barBg, el('span', 'usage-stat-count', String(count)));
    frag.appendChild(row);
  });

  dom.usageStats.appendChild(frag);
}

// ══════════════════════════════════════════════════════════════════════
//  GOOGLE SEARCH SUGGESTIONS
// ══════════════════════════════════════════════════════════════════════
function fetchSuggestions(query) {
  if (!settings.showSuggestions || query.length < 2) return;

  clearTimeout(suggestDebounceTimer);
  suggestDebounceTimer = setTimeout(async () => {
    const currentQuery = query;
    const [bookmarks, historyItems, topSites, suggestions] = await Promise.all([
      searchBookmarks(currentQuery),
      searchHistory(currentQuery),
      searchTopSites(currentQuery),
      fetchGoogleSuggestions(currentQuery),
    ]);

    // Only render if input hasn't changed since the request was made
    if (dom.searchInput.value.trim() !== currentQuery) return;
    if (bookmarks.length > 0 || historyItems.length > 0 || topSites.length > 0 || suggestions.length > 0) {
      showCombinedDropdown({ bookmarks, historyItems, topSites, suggestions });
    }
  }, 250);
}

function searchBookmarks(query) {
  return new Promise(resolve => {
    try {
      if (!chrome?.bookmarks?.search) { resolve([]); return; }
      chrome.bookmarks.search(query, results => {
        const filtered = (results || [])
          .filter(b => b.url) // Only actual bookmarks, not folders
          .slice(0, 3);       // Smart limit cap at 3
        resolve(filtered);
      });
    } catch { resolve([]); }
  });
}

function searchHistory(query) {
  return new Promise(resolve => {
    if (!settings.showHistoryResults) { resolve([]); return; }
    try {
      if (!chrome?.history?.search) { resolve([]); return; }
      const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000; // Smart limit last 7 days
      chrome.history.search({ text: query, maxResults: 3, startTime: sevenDaysAgo }, results => {
        resolve((results || []).filter(item => item.url).slice(0, 3));
      });
    } catch { resolve([]); }
  });
}

function searchTopSites(query) {
  return new Promise(resolve => {
    if (!settings.showTopSitesResults) { resolve([]); return; }
    try {
      if (!chrome?.topSites?.get) { resolve([]); return; }
      const needle = query.toLowerCase();
      chrome.topSites.get(results => {
        const filtered = (results || [])
          .filter(item => item.url && `${item.title} ${item.url}`.toLowerCase().includes(needle))
          .slice(0, 3); // Cap at 3 for blended symmetry
        resolve(filtered);
      });
    } catch { resolve([]); }
  });
}

async function fetchGoogleSuggestions(query) {
  try {
    const resp = await fetch(
      `https://suggestqueries.google.com/complete/search?client=chrome&q=${encodeURIComponent(query)}`
    );
    if (!resp.ok) return [];
    const data = await resp.json();
    return Array.isArray(data[1]) ? data[1].slice(0, 5) : []; // Cap at 5 suggestions
  } catch { return []; }
}

function createUrlDropdownItem(entry, type, badgeText, badgeClass) {
  const item = el('div', `dropdown-item ${type}-item`);

  // Favicon Wrapper
  const favWrapper = el('span', 'dropdown-favicon');
  const favImg = document.createElement('img');
  favImg.alt = '';
  favImg.loading = 'lazy';
  try {
    favImg.src = FAVICON_BASE + new URL(entry.url).hostname;
  } catch {
    favImg.src = '';
  }
  favWrapper.appendChild(favImg);

  // Soft Badge
  const badgeSpan = el('span', `dropdown-badge ${badgeClass}`, badgeText);

  // Label
  const labelSpan = el('span', 'dropdown-label', entry.title || entry.url);

  // Hostname URL
  const urlSpan = el('span', 'dropdown-url');
  try { urlSpan.textContent = new URL(entry.url).hostname; } catch { urlSpan.textContent = ''; }

  item.append(favWrapper, badgeSpan, labelSpan, urlSpan);
  item.addEventListener('click', () => {
    hideDropdown();
    window.location.href = entry.url;
  });

  dropdownItems.push({ type: 'url', url: entry.url });
  return item;
}

function showCombinedDropdown({ bookmarks = [], historyItems = [], topSites = [], suggestions = [] }) {
  dropdownItems = [];
  dropdownIndex = -1;
  dom.dropdown.innerHTML = '';
  const frag = document.createDocumentFragment();

  // Blended & Prioritized List: Bookmarks -> Top Sites -> History -> Google suggestions
  bookmarks.forEach(item => {
    frag.appendChild(createUrlDropdownItem(item, 'bookmark', 'Bookmark', 'badge-bookmark'));
  });

  topSites.forEach(item => {
    frag.appendChild(createUrlDropdownItem(item, 'top-site', 'Top Site', 'badge-topsite'));
  });

  historyItems.forEach(item => {
    frag.appendChild(createUrlDropdownItem(item, 'history', 'History', 'badge-history'));
  });

  suggestions.forEach(text => {
    const item = el('div', 'dropdown-item suggestion-item');
    
    // Suggestion Search Icon
    const favWrapper = el('span', 'dropdown-favicon');
    favWrapper.textContent = '🔍';
    favWrapper.style.fontSize = '0.7rem';
    
    // Suggestion Badge
    const badgeSpan = el('span', 'dropdown-badge badge-suggest', 'Search');
    
    // Suggestion Text
    const labelSpan = el('span', 'dropdown-label', text);

    item.append(favWrapper, badgeSpan, labelSpan);
    item.addEventListener('click', () => {
      dom.searchInput.value = text;
      hideDropdown();
      executeSearch();
    });

    dropdownItems.push({ type: 'suggestion', text });
    frag.appendChild(item);
  });

  dom.dropdown.appendChild(frag);
  dom.dropdown.classList.add('dropdown-visible');
}

// ══════════════════════════════════════════════════════════════════════
//  COMMAND & PREFIX DETECTION
// ══════════════════════════════════════════════════════════════════════
function parseInput(rawValue) {
  const value = rawValue.trimStart();
  if (!value) return { type: 'plain', query: '' };

  const setMatch = value.match(/^set\s+(\S+)\s*$/i);
  if (setMatch) return { type: 'set-command', prefix: setMatch[1].toLowerCase() };
  if (/^set\s*$/i.test(value)) return { type: 'set-partial' };

  const spaceIndex = value.indexOf(' ');
  if (spaceIndex === -1) {
    const lower = value.toLowerCase();
    if (PREFIX_MAP.has(lower)) return { type: 'prefix-only', prefix: lower, engine: PREFIX_MAP.get(lower) };
    const matches = ALL_ENGINES.filter(e =>
      e.prefix.startsWith(lower) || e.label.toLowerCase().startsWith(lower)
    );
    if (matches.length > 0 && lower.length <= 5) return { type: 'partial-prefix', text: lower, matches };
    return { type: 'plain', query: value };
  }

  const firstWord = value.substring(0, spaceIndex).toLowerCase();
  const restQuery = value.substring(spaceIndex + 1);

  if (PREFIX_MAP.has(firstWord)) {
    return { type: 'prefixed-query', prefix: firstWord, engine: PREFIX_MAP.get(firstWord), query: restQuery };
  }

  return { type: 'plain', query: value };
}

function safeEval(str) {
  let pos = 0;
  const chars = str.replace(/\s+/g, '');
  
  function peek() {
    return pos < chars.length ? chars[pos] : null;
  }
  
  function consume(char) {
    if (peek() === char) {
      pos++;
      return true;
    }
    return false;
  }
  
  function parseExpression() {
    let result = parseTerm();
    while (true) {
      if (consume('+')) {
        result += parseTerm();
      } else if (consume('-')) {
        result -= parseTerm();
      } else {
        break;
      }
    }
    return result;
  }
  
  function parseTerm() {
    let result = parseFactor();
    while (true) {
      if (consume('*')) {
        result *= parseFactor();
      } else if (consume('/')) {
        const divisor = parseFactor();
        if (divisor === 0) throw new Error("Division by zero");
        result /= divisor;
      } else {
        break;
      }
    }
    return result;
  }
  
  function parseFactor() {
    if (consume('(')) {
      const result = parseExpression();
      if (!consume(')')) {
        throw new Error("Missing closing parenthesis");
      }
      return result;
    }
    
    let sign = 1;
    if (consume('-')) {
      sign = -1;
    } else if (consume('+')) {
      sign = 1;
    }
    
    let start = pos;
    while (pos < chars.length && /[\d\.]/.test(chars[pos])) {
      pos++;
    }
    
    if (start === pos) {
      throw new Error("Expected a number");
    }
    
    const numStr = chars.substring(start, pos);
    const value = parseFloat(numStr);
    if (isNaN(value)) {
      throw new Error("Invalid number");
    }
    return sign * value;
  }
  
  const val = parseExpression();
  if (pos < chars.length) {
    throw new Error("Unexpected trailing characters");
  }
  return val;
}

function handleInputChange() {
  const value = dom.searchInput.value;
  
  // Inline Calculator (CSP Safe using safeEval)
  if (/^[\d\s\+\-\*\/\(\)\.]+$/.test(value) && /[+\-*/]/.test(value)) {
    try {
      const result = safeEval(value);
      if (!isNaN(result) && result !== Infinity && value.trim() !== result.toString()) {
        const formatted = Number.isInteger(result) ? String(result) : String(parseFloat(result.toFixed(6)));
        showHint(`= ${formatted}  (click to copy)`, 'success', formatted);
        hideDropdown();
        hideRecentSearches();
        clearPrefixHighlight();
        return;
      }
    } catch {}
  }

  // Inline Converter (Units, Currency, Timezones)
  const conversion = evaluateInlineConversion(value);
  if (conversion) {
    showHint(`= ${conversion.display}  (click to copy)`, 'success', conversion.copyValue);
    hideDropdown();
    hideRecentSearches();
    clearPrefixHighlight();
    return;
  }

  const parsed = parseInput(value);

  detectedPrefix = null;

  switch (parsed.type) {
    case 'set-command':
      showHint(
        PREFIX_MAP.has(parsed.prefix)
          ? `Press Enter to set ${PREFIX_MAP.get(parsed.prefix).label} as default`
          : `Unknown prefix "${parsed.prefix}"`,
        PREFIX_MAP.has(parsed.prefix) ? 'command' : 'error'
      );
      hideDropdown();
      hideRecentSearches();
      break;

    case 'set-partial':
      showHint('Type a prefix to set as default (e.g. "set gh")', 'info');
      showDropdown(ALL_ENGINES.slice(0, 8), 'set');
      hideRecentSearches();
      break;

    case 'prefix-only':
      detectedPrefix = parsed.prefix;
      showHint(`Search ${parsed.engine.label}...`, 'prefix');
      hideDropdown();
      updatePrefixHighlight();
      hideRecentSearches();
      break;

    case 'partial-prefix':
      showDropdown(parsed.matches, 'search');
      hideHint();
      hideRecentSearches();
      break;

    case 'prefixed-query':
      detectedPrefix = parsed.prefix;
      showHint(`Press Enter to search ${parsed.engine.label}`, 'prefix');
      hideDropdown();
      updatePrefixHighlight();
      hideRecentSearches();
      break;

    default:
      hideDropdown();
      clearPrefixHighlight();
      if (value.trim().length === 0) {
        hideHint();
        syncRecentSearchesVisibility();
      } else {
        hideHint();
        hideRecentSearches();
        fetchSuggestions(value.trim());
      }
      break;
  }
}

// ── Prefix Highlight ─────────────────────────────────────────────────
function updatePrefixHighlight() {
  dom.searchWrapper.classList.add('has-prefix');
  // Swap the search bar icon to the detected prefix engine
  if (detectedPrefix && PREFIX_MAP.has(detectedPrefix)) {
    const engine = PREFIX_MAP.get(detectedPrefix);
    const savedActive = activeEngineId;
    activeEngineId = engine.id;
    updateSearchEnginePrefix();
    activeEngineId = savedActive;
  }
}

function clearPrefixHighlight() {
  dom.searchWrapper.classList.remove('has-prefix');
  // Restore icon back to the actual default engine
  updateSearchEnginePrefix();
}

// Stacking Toast Notifications
function showToast(message, type = 'info', duration = 3000) {
  const container = $('toastContainer') || document.body;
  
  // Create toast element
  const toast = el('div', `toast toast-${type}`);
  
  // Add icon
  const iconSpan = el('span', 'toast-icon');
  let iconSvg = '';
  if (type === 'success') {
    iconSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"></polyline></svg>';
  } else if (type === 'error') {
    iconSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';
  } else if (type === 'warning') {
    iconSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>';
  } else {
    // Info
    iconSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>';
  }
  iconSpan.innerHTML = iconSvg;
  
  // Add content
  const contentSpan = el('span', 'toast-content', message);
  
  // Add close button
  const closeBtn = el('button', 'toast-close', '×');
  closeBtn.type = 'button';
  closeBtn.title = 'Dismiss';
  
  toast.append(iconSpan, contentSpan, closeBtn);
  container.appendChild(toast);
  
  // Slide out and remove helper
  const dismissToast = () => {
    if (toast.classList.contains('toast-exit')) return;
    toast.classList.add('toast-exit');
    toast.addEventListener('animationend', () => {
      toast.remove();
    });
  };
  
  closeBtn.addEventListener('click', dismissToast);
  
  // Auto dismiss timeout
  setTimeout(dismissToast, duration);
}

// ── Hint Bar ─────────────────────────────────────────────────────────
function showHint(message, type = 'info', copyValue = null) {
  if (!dom.hintBar) return;
  lastCopyableHintValue = copyValue;
  dom.hintBar.textContent = message;
  dom.hintBar.className = `hint-bar hint-${type} hint-visible${copyValue ? ' hint-copyable' : ''}`;
  dom.hintBar.title = copyValue ? `Copy "${copyValue}"` : '';
}

function hideHint() {
  if (!dom.hintBar) return;
  lastCopyableHintValue = null;
  dom.hintBar.className = 'hint-bar';
  dom.hintBar.textContent = '';
  dom.hintBar.title = '';
}

// Map flashHint to showToast for backward compatibility
function flashHint(message, type = 'info', duration = 3000) {
  showToast(message, type, duration);
}

// ══════════════════════════════════════════════════════════════════════
//  AUTOCOMPLETE DROPDOWN
// ══════════════════════════════════════════════════════════════════════
function showDropdown(engines, mode = 'search') {
  dropdownItems = engines.slice(0, 8);
  dropdownIndex = -1;
  dom.dropdown.innerHTML = '';
  const fragment = document.createDocumentFragment();

  dropdownItems.forEach((engine, index) => {
    const item = el('div', 'dropdown-item');
    item.setAttribute('data-index', index);
    item.setAttribute('role', 'option');
    item.id = `dropdown-option-${index}`;

    item.append(
      el('span', 'dropdown-prefix', engine.prefix),
      el('span', 'dropdown-label', engine.label),
      el('span', 'dropdown-action', mode === 'set' ? 'set default' : 'search')
    );

    item.addEventListener('click', () => {
      if (mode === 'set') {
        selectEngine(engine.id);
        dom.searchInput.value = '';
        flashHint(`${engine.label} set as default!`, 'success');
      } else {
        dom.searchInput.value = engine.prefix + ' ';
        dom.searchInput.focus();
        handleInputChange();
      }
      hideDropdown();
    });

    fragment.appendChild(item);
  });

  dom.dropdown.appendChild(fragment);
  dom.dropdown.classList.add('dropdown-visible');
  dom.searchInput.setAttribute('aria-expanded', 'true');
}

function hideDropdown() {
  dom.dropdown.classList.remove('dropdown-visible');
  dom.searchInput.setAttribute('aria-expanded', 'false');
  dom.searchInput.removeAttribute('aria-activedescendant');
  dropdownItems = [];
  dropdownIndex = -1;
}

function navigateDropdown(direction) {
  if (dropdownItems.length === 0) return false;
  const items = dom.dropdown.querySelectorAll('.dropdown-item');
  dropdownIndex = direction === 'down'
    ? (dropdownIndex + 1) % dropdownItems.length
    : (dropdownIndex <= 0 ? dropdownItems.length - 1 : dropdownIndex - 1);
  items.forEach((item, i) => item.classList.toggle('dropdown-item-active', i === dropdownIndex));
  if (dropdownIndex >= 0) {
    dom.searchInput.setAttribute('aria-activedescendant', `dropdown-option-${dropdownIndex}`);
  } else {
    dom.searchInput.removeAttribute('aria-activedescendant');
  }
  return true;
}

function selectDropdownItem() {
  if (dropdownIndex < 0 || dropdownIndex >= dropdownItems.length) return false;
  const selected = dropdownItems[dropdownIndex];
  if (selected.type === 'url' || selected.type === 'bookmark') {
    hideDropdown();
    window.location.href = selected.url;
  } else if (selected.type === 'suggestion') {
    dom.searchInput.value = selected.text;
    hideDropdown();
    executeSearch();
  } else {
    dom.searchInput.value = selected.prefix + ' ';
    dom.searchInput.focus();
    hideDropdown();
    handleInputChange();
  }
  return true;
}

// ══════════════════════════════════════════════════════════════════════
//  SEARCH EXECUTION
// ══════════════════════════════════════════════════════════════════════
function getBaseEngineUrl(searchUrl) {
  try {
    const url = new URL(searchUrl);
    url.search = '';
    url.hash = '';
    
    let path = url.pathname;
    const searchKeywords = new Set([
      'search', 'results', 'app', 'new', 'input', 'do', 'scholar', 
      'Special:Search', 'pins', 'phrases', 'sch', 'i.html', 'ps', 'app'
    ]);
    
    const segments = path.split('/').filter(seg => seg && !searchKeywords.has(seg) && !seg.startsWith('keywords-'));
    url.pathname = segments.length > 0 ? '/' + segments.join('/') + '/' : '/';
    return url.toString();
  } catch (e) {
    const qIndex = searchUrl.indexOf('?');
    if (qIndex !== -1) {
      return searchUrl.substring(0, qIndex);
    }
    const hIndex = searchUrl.indexOf('#');
    if (hIndex !== -1) {
      return searchUrl.substring(0, hIndex);
    }
    return searchUrl;
  }
}

function executeSearch(multiSearch = false) {
  const value = dom.searchInput.value.trimStart();
  if (!value) return;

  const parsed = parseInput(value);

  switch (parsed.type) {
    case 'set-command':
      if (PREFIX_MAP.has(parsed.prefix)) {
        const engine = PREFIX_MAP.get(parsed.prefix);
        selectEngine(engine.id);
        dom.searchInput.value = '';
        flashHint(`✓ ${engine.label} is now your default!`, 'success', 2500);
        hideDropdown();
        clearPrefixHighlight();
      } else {
        flashHint(`Unknown prefix "${parsed.prefix}"`, 'error');
      }
      return;

    case 'prefix-only':
      trackUsage(parsed.engine.id);
      window.location.href = getBaseEngineUrl(parsed.engine.url);
      return;

    case 'prefixed-query': {
      trackUsage(parsed.engine.id);
      const query = parsed.query.trim();
      if (!query) {
        window.location.href = getBaseEngineUrl(parsed.engine.url);
        return;
      }
      addRecentSearch(query, parsed.engine.id);
      const url = parsed.engine.url + encodeURIComponent(query);
      multiSearch ? openMultiSearch(query, parsed.engine.id) : (window.location.href = url);
      return;
    }

    default: {
      const engine = ALL_ENGINES.find(e => e.id === activeEngineId);
      if (!engine) return;
      const query = parsed.query || value;
      trackUsage(engine.id);
      addRecentSearch(query, engine.id);
      const url = engine.url + encodeURIComponent(query);
      multiSearch ? openMultiSearch(query, engine.id) : (window.location.href = url);
      return;
    }
  }
}

// ══════════════════════════════════════════════════════════════════════
//  MULTI-SEARCH
// ══════════════════════════════════════════════════════════════════════
function openMultiSearch(query, primaryEngineId) {
  const q = encodeURIComponent(query);
  const primary = ALL_ENGINES.find(e => e.id === primaryEngineId);
  
  // Find which category the primary engine belongs to
  let categoryEngines = [];
  for (const cat of ENGINE_CATEGORIES) {
    if (cat.engines.some(e => e.id === primaryEngineId)) {
      categoryEngines = cat.engines.map(e => e.id);
      break;
    }
  }

  // Use other engines in the same category
  let secondaryIds = categoryEngines.filter(id => id !== primaryEngineId);

  // Fallback to defaults if the category has no other engines (like a lone Custom engine)
  if (secondaryIds.length === 0) {
    secondaryIds = ['google', 'chatgpt', 'perplexity'].filter(id => id !== primaryEngineId);
  }

  // Open secondaries FIRST (before navigating current tab away)
  secondaryIds.forEach(id => {
    const engine = ALL_ENGINES.find(e => e.id === id);
    if (engine) {
      if (typeof chrome !== 'undefined' && chrome.tabs) {
        chrome.tabs.create({ url: engine.url + q, active: false });
      } else {
        window.open(engine.url + q, '_blank');
      }
    }
  });

  // Then navigate current tab
  if (primary) window.location.href = primary.url + q;
}

// ══════════════════════════════════════════════════════════════════════
//  KEYBOARD NAVIGATION
// ══════════════════════════════════════════════════════════════════════
function getActivePosition() {
  for (let c = 0; c < ENGINE_CATEGORIES.length; c++) {
    const engines = ENGINE_CATEGORIES[c].engines;
    for (let e = 0; e < engines.length; e++) {
      if (engines[e].id === activeEngineId) return { catIndex: c, engineIndex: e };
    }
  }
  return { catIndex: 0, engineIndex: 0 };
}

function navigateHorizontal(direction) {
  if (!engineCatalogOpen) {
    const compactEngines = getCompactEngines();
    const index = compactEngines.findIndex(e => e.id === activeEngineId);
    if (index === -1) return;
    const next = direction === 'right'
      ? (index + 1) % compactEngines.length
      : (index - 1 + compactEngines.length) % compactEngines.length;
    selectEngine(compactEngines[next].id);
  } else {
    const pos = getActivePosition();
    const engines = ENGINE_CATEGORIES[pos.catIndex].engines;
    const next = direction === 'right'
      ? (pos.engineIndex + 1) % engines.length
      : (pos.engineIndex - 1 + engines.length) % engines.length;
    selectEngine(engines[next].id);
  }
}

function navigateVertical(direction) {
  if (!engineCatalogOpen) return; // Do nothing if catalog is closed
  const pos = getActivePosition();
  const nextCat = direction === 'down'
    ? (pos.catIndex + 1) % ENGINE_CATEGORIES.length
    : (pos.catIndex - 1 + ENGINE_CATEGORIES.length) % ENGINE_CATEGORIES.length;
  const nextEngines = ENGINE_CATEGORIES[nextCat].engines;
  selectEngine(nextEngines[Math.min(pos.engineIndex, nextEngines.length - 1)].id);
}

// ══════════════════════════════════════════════════════════════════════
//  STICKY NOTES (lazy-initialized on first open)
// ══════════════════════════════════════════════════════════════════════
// Markdown Parser for Notes Widget
function parseNotesMarkdown(mdText) {
  if (!mdText) return '<p style="color: var(--text-muted); font-style: italic;">No content. Start typing...</p>';
  
  // Escape HTML to prevent XSS / formatting issues
  let html = mdText
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Checkboxes/Task lists: - [ ] or - [x]
  html = html.replace(/^\s*[-*+]\s+\[ \]\s+(.*)$/gm, '<li class="notes-preview-task-list-item"><input type="checkbox" disabled> $1</li>');
  html = html.replace(/^\s*[-*+]\s+\[[xX]\]\s+(.*)$/gm, '<li class="notes-preview-task-list-item"><input type="checkbox" checked disabled> <del>$1</del></li>');

  // Headers
  html = html.replace(/^#{3}\s+(.*)$/gm, '<h3>$1</h3>');
  html = html.replace(/^#{2}\s+(.*)$/gm, '<h2>$1</h2>');
  html = html.replace(/^#\s+(.*)$/gm, '<h1>$1</h1>');

  // Blockquotes
  html = html.replace(/^\>\s+(.*)$/gm, '<blockquote>$1</blockquote>');

  // Horizontal rules
  html = html.replace(/^---$/gm, '<hr style="border: none; border-top: 1px solid var(--border-subtle); margin: 8px 0;">');

  // Bold
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/__([^_]+)__/g, '<strong>$1</strong>');

  // Italics
  html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  html = html.replace(/_([^_]+)_/g, '<em>$1</em>');

  // Strikethrough
  html = html.replace(/~~([^~]+)~~/g, '<del>$1</del>');

  // Inline Code
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>');

  // Links
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');

  // Bullet items
  html = html.replace(/^\s*[-*+]\s+(?!(?:<input|<li))(.*)$/gm, '<li>$1</li>');

  // Ordered list items
  html = html.replace(/^\s*\d+\.\s+(.*)$/gm, '<li>$1</li>');

  // Process line breaks and paragraphs/lists grouping
  const lines = html.split('\n');
  const result = [];
  let inList = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) {
      if (inList) {
        result.push('</ul>');
        inList = false;
      }
      continue;
    }

    const isBlock = /^(<h[1-3]>|<blockquote>|<hr>|<pre>|<li>|<input)/.test(line);

    if (line.startsWith('<li>') || line.startsWith('<li class=')) {
      if (!inList) {
        result.push('<ul style="margin: 0 0 8px 0; padding-left: 18px;">');
        inList = true;
      }
      result.push(line);
    } else {
      if (inList) {
        result.push('</ul>');
        inList = false;
      }
      if (isBlock) {
        result.push(line);
      } else {
        result.push(`<p>${line}</p>`);
      }
    }
  }

  if (inList) {
    result.push('</ul>');
  }

  return result.join('\n');
}

function toggleNotesPreview(forceState) {
  const isPreview = typeof forceState === 'boolean' 
    ? forceState 
    : dom.notesPreview.style.display === 'none';

  if (isPreview) {
    // Render Markdown
    dom.notesPreview.innerHTML = parseNotesMarkdown(dom.notesTextarea.value);
    dom.notesTextarea.style.display = 'none';
    dom.notesPreview.style.display = 'block';
    
    // Toggle icons & text
    dom.notesPreviewToggle.querySelector('.notes-edit-icon').style.display = 'inline-block';
    dom.notesPreviewToggle.querySelector('.notes-preview-icon').style.display = 'none';
    dom.notesToggleText.textContent = 'Edit';
    
    safeSetRaw('nexus-notes-preview-active', 'true');
    dom.notesPreview.focus();
  } else {
    dom.notesTextarea.style.display = 'block';
    dom.notesPreview.style.display = 'none';
    
    // Toggle icons & text
    dom.notesPreviewToggle.querySelector('.notes-edit-icon').style.display = 'none';
    dom.notesPreviewToggle.querySelector('.notes-preview-icon').style.display = 'inline-block';
    dom.notesToggleText.textContent = 'Preview';
    
    safeSetRaw('nexus-notes-preview-active', 'false');
    dom.notesTextarea.focus();
  }
}

function initNotes() {
  if (notesInitialized) return;
  notesInitialized = true;

  const saved = safeGetRaw(STORAGE_KEYS.notes, '');
  dom.notesTextarea.value = saved;

  let debounce;
  dom.notesTextarea.addEventListener('input', () => {
    clearTimeout(debounce);
    debounce = setTimeout(() => safeSetRaw(STORAGE_KEYS.notes, dom.notesTextarea.value), 300);
  });

  // Toggle button click listener
  dom.notesPreviewToggle.addEventListener('click', () => {
    toggleNotesPreview();
  });

  // Ctrl+P / Cmd+P listener within notesPanel
  dom.notesPanel.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'p') {
      e.preventDefault();
      toggleNotesPreview();
    }
  });

  // Restore preview state from previous session
  const wasPreviewActive = safeGetRaw('nexus-notes-preview-active', 'false') === 'true';
  if (wasPreviewActive) {
    toggleNotesPreview(true);
  }
}

function toggleNotes() {
  const isVisible = !dom.notesPanel.classList.contains('visible');
  closeWidgetPanels(isVisible ? 'notes' : '');
  dom.notesPanel.classList.toggle('visible', isVisible);
  dom.notesToggle.classList.toggle('active', isVisible);
  if (isVisible) {
    initNotes();
    const wasPreviewActive = safeGetRaw('nexus-notes-preview-active', 'false') === 'true';
    if (wasPreviewActive) {
      dom.notesPreview.focus();
    } else {
      dom.notesTextarea.focus();
    }
  }
}

// ══════════════════════════════════════════════════════════════════════
//  POMODORO TIMER
// ══════════════════════════════════════════════════════════════════════
function saveTimerState() {
  if (isIncognito) return;
  const state = {
    running: timerRunning,
    preset: timerPreset,
    secondsLeft: timerSeconds,
    targetTime: timerRunning ? Date.now() + timerSeconds * 1000 : null
  };
  localStorage.setItem('nexus-timer', JSON.stringify(state));
}

function loadTimerState() {
  if (isIncognito) return;
  try {
    const raw = localStorage.getItem('nexus-timer');
    if (!raw) return;
    const parsed = JSON.parse(raw);
    timerPreset = parsed.preset || 25;
    
    if (parsed.running && parsed.targetTime) {
      const timeLeft = Math.max(0, Math.ceil((parsed.targetTime - Date.now()) / 1000));
      if (timeLeft > 0) {
        timerSeconds = timeLeft;
        timerRunning = true;
      } else {
        timerSeconds = 0;
        timerRunning = false;
      }
    } else {
      timerSeconds = parsed.secondsLeft !== undefined ? parsed.secondsLeft : timerPreset * 60;
      timerRunning = false;
    }
  } catch (err) {
    console.error('Failed to load timer state:', err);
  }
}

function updateTimerDisplay() {
  const mins = String(Math.floor(timerSeconds / 60)).padStart(2, '0');
  const secs = String(timerSeconds % 60).padStart(2, '0');
  dom.timerDisplay.textContent = `${mins}:${secs}`;
  dom.timerDisplay.classList.toggle('timer-running', timerRunning);
  dom.timerDisplay.classList.toggle('timer-done', timerSeconds === 0 && !timerRunning);
  if (dom.timerToggle) {
    dom.timerToggle.classList.toggle('is-running', timerRunning);
  }
  
  // Accessibility dynamic announcement details
  const minutesLabel = Math.floor(timerSeconds / 60);
  const secondsLabel = timerSeconds % 60;
  dom.timerDisplay.setAttribute('aria-label', `Timer: ${minutesLabel} minute${minutesLabel !== 1 ? 's' : ''} and ${secondsLabel} second${secondsLabel !== 1 ? 's' : ''} remaining`);
}

function startTimer(userInitiated = true) {
  if (timerSeconds === 0) return;
  timerRunning = true;
  dom.timerStartBtn.textContent = 'Pause';
  updateTimerDisplay();
  saveTimerState();

  if (userInitiated && ambientState.autoPlay) {
    if (!ambientState.activeTrack) ambientState.activeTrack = 'rain';
    startAmbientTrack(ambientState.activeTrack);
  }

  timerInterval = setInterval(() => {
    timerSeconds--;
    updateTimerDisplay();
    if (timerSeconds <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      timerRunning = false;
      dom.timerStartBtn.textContent = 'Start';
      playTimerBeep();
      if (ambientState.autoPlay) stopAmbientAudio();
      updateTimerDisplay();
      saveTimerState();
      
      const alertContainer = document.getElementById('accessibilityAlert');
      if (alertContainer) {
        alertContainer.textContent = "Focus session completed! Time to take a break.";
      }
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  timerRunning = false;
  dom.timerStartBtn.textContent = 'Start';
  if (ambientState.autoPlay) stopAmbientAudio();
  updateTimerDisplay();
  saveTimerState();
}

function resetTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  timerRunning = false;
  timerSeconds = timerPreset * 60;
  dom.timerStartBtn.textContent = 'Start';
  if (ambientState.autoPlay) stopAmbientAudio();
  updateTimerDisplay();
  saveTimerState();
}

function setTimerPreset(minutes) {
  timerPreset = minutes;
  timerSeconds = minutes * 60;
  clearInterval(timerInterval);
  timerInterval = null;
  timerRunning = false;
  dom.timerStartBtn.textContent = 'Start';
  updateTimerDisplay();
  saveTimerState();
  document.querySelectorAll('.timer-preset').forEach(btn => {
    btn.classList.toggle('active', parseInt(btn.dataset.minutes) === minutes);
  });
}

function playTimerBeep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [0, 0.2, 0.4].forEach(delay => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = 800;
      gain.gain.value = 0.15;
      osc.start(ctx.currentTime + delay);
      osc.stop(ctx.currentTime + delay + 0.15);
    });
  } catch {}
}

function toggleTimer() {
  const isVisible = !dom.timerPanel.classList.contains('visible');
  closeWidgetPanels(isVisible ? 'timer' : '');
  dom.timerPanel.classList.toggle('visible', isVisible);
  dom.timerToggle.classList.toggle('active', isVisible);
}

// ══════════════════════════════════════════════════════════════════════
//  SETTINGS PANEL
// ══════════════════════════════════════════════════════════════════════
let settingsInitialized = false;

function ensureSettingsInitialized() {
  if (settingsInitialized) return;
  settingsInitialized = true;

  // Clone and append settings template
  const template = $('settingsTemplate');
  if (template) {
    dom.settingsPanel.appendChild(template.content.cloneNode(true));
  }

  // Recache settings DOM elements
  dom.settingsClose = $('settingsClose');
  dom.settingsTabs = $('settingsTabs');
  dom.colorPicker = $('colorPicker');
  dom.toggleLightMode = $('toggleLightMode');
  dom.bgInput = $('bgInput');
  dom.uploadBgBtn = $('uploadBgBtn');
  dom.clearBgBtn = $('clearBgBtn');
  dom.bgDimInput = $('bgDimInput');
  dom.bgBlurInput = $('bgBlurInput');
  dom.bgPositionSelect = $('bgPositionSelect');
  dom.bgPositionDropdown = $('bgPositionDropdown');
  dom.bgPositionSelectTrigger = $('bgPositionSelectTrigger');
  dom.bgPositionSelectLabel = $('bgPositionSelectLabel');
  dom.bgPositionOptions = $('bgPositionOptions');
  dom.densityControl = $('densityControl');
  dom.toggleWeather = $('toggleWeather');
  dom.weatherLocationInput = $('weatherLocationInput');
  dom.weatherLocationSearchBtn = $('weatherLocationSearchBtn');
  dom.weatherLocationStatus = $('weatherLocationStatus');
  dom.weatherUnitControl = $('weatherUnitControl');
  dom.customNameInput = $('customNameInput');
  dom.quickLinksManager = $('quickLinksManager');
  dom.customEnginesManager = $('customEnginesManager');
  dom.usageStats = $('usageStats');

  // Initialize values & visibilities
  applyVisibilitySettings();
  initWeather();
  applyLayoutDensity();
  applyBackgroundControls();
  updateExtractBgButtonVisibility();
  
  if (dom.clearBgBtn) {
    dom.clearBgBtn.style.display = settings.useUnsplash ? 'none' : (settings.hasBackground ? 'inline-block' : 'none');
  }

  // Bind settings listeners
  bindSettingsListeners();
}

function bindSettingsListeners() {
  dom.settingsClose.addEventListener('click', closeSettings);
  dom.settingsOverlay.addEventListener('click', closeSettings);
  dom.settingsTabs.addEventListener('click', (e) => {
    const tab = e.target.closest('.settings-tab');
    if (tab) activateSettingsTab(tab.dataset.settingsTab);
  });

  // Color picker (swatches)
  dom.colorPicker.addEventListener('click', (e) => {
    const swatch = e.target.closest('.color-swatch');
    if (!swatch) return;
    settings.accentColor = swatch.dataset.color;
    settings.accentHex = swatch.dataset.hex;
    saveSettings();
    applyAccentColor();
    updateSearchEnginePrefix();
    renderChips();
  });

  // Custom color input (native color picker)
  const customColorInput = $('customColorInput');
  if (customColorInput) {
    customColorInput.addEventListener('input', () => {
      settings.accentColor = 'custom';
      settings.accentHex = customColorInput.value;
      saveSettings();
      applyAccentColor();
      updateSearchEnginePrefix();
      renderChips();
    });
  }

  // Custom hex text input
  const customColorHexInput = $('customColorHexInput');
  if (customColorHexInput) {
    const commitHexChange = () => {
      const normalized = normalizeHexColor(customColorHexInput.value);
      if (normalized) {
        settings.accentColor = 'custom';
        settings.accentHex = normalized;
        saveSettings();
        applyAccentColor();
        updateSearchEnginePrefix();
        renderChips();
      } else {
        // Revert to current valid hex
        customColorHexInput.value = (settings.accentHex || '#3ecf8e').toUpperCase();
      }
    };

    customColorHexInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        commitHexChange();
        customColorHexInput.blur();
      }
    });

    customColorHexInput.addEventListener('blur', commitHexChange);
  }

  // Match Wallpaper color extraction button
  const extractBgBtn = $('extractBgColorBtn');
  if (extractBgBtn) {
    extractBgBtn.addEventListener('click', extractColorFromBackground);
  }

  // Display toggles
  Object.entries(TOGGLE_MAP).forEach(([elId, key]) => {
    const el = $(elId);
    if (el) el.addEventListener('change', () => {
      settings[key] = el.checked;
      saveSettings();
      applyVisibilitySettings();
      if (key === 'use24hClock') updateClock();
    });
  });

  if (dom.customNameInput) {
    dom.customNameInput.addEventListener('input', () => {
      settings.customName = dom.customNameInput.value.trim();
      saveSettings();
      renderGreeting();
    });
  }

  const unsplashToggle = $('toggleUnsplash');
  if (unsplashToggle) {
    unsplashToggle.addEventListener('change', () => {
      loadBackground();
    });
  }

  dom.densityControl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-density]');
    if (!btn) return;
    settings.layoutDensity = btn.dataset.density;
    saveSettings();
    applyLayoutDensity();
  });

  dom.bgDimInput.addEventListener('input', () => {
    settings.backgroundDim = Number(dom.bgDimInput.value);
    saveSettings();
    applyBackgroundControls();
  });

  dom.bgBlurInput.addEventListener('input', () => {
    settings.backgroundBlur = Number(dom.bgBlurInput.value);
    saveSettings();
    applyBackgroundControls();
  });

  if (dom.bgPositionSelectTrigger && dom.bgPositionDropdown) {
    dom.bgPositionSelectTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = !dom.bgPositionDropdown.classList.contains('open');
      dom.bgPositionDropdown.classList.toggle('open', isOpen);
      dom.bgPositionSelectTrigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  if (dom.bgPositionOptions) {
    dom.bgPositionOptions.addEventListener('click', (e) => {
      const opt = e.target.closest('.nexus-select-option');
      if (!opt) return;
      const value = opt.dataset.value;
      if (!value) return;
      settings.backgroundPosition = value;
      saveSettings();
      applyBackgroundControls();
      closeBgPositionDropdown();
    });
  }

  // Settings buttons
  $('addQuickLinkBtn').addEventListener('click', () => openQuickLinkModal());
  $('addCustomEngineBtn').addEventListener('click', () => openEngineModal());
  $('exportBtn').addEventListener('click', exportSettings);
  $('importBtn').addEventListener('click', () => $('importFile').click());
  $('importFile').addEventListener('change', (e) => { if (e.target.files[0]) importSettings(e.target.files[0]); });
  $('clearDataBtn').addEventListener('click', clearAllData);

  // Weather Settings Bindings
  if (dom.weatherLocationSearchBtn) {
    dom.weatherLocationSearchBtn.addEventListener('click', searchWeatherLocation);
  }
  if (dom.weatherLocationInput) {
    dom.weatherLocationInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        searchWeatherLocation();
      }
    });
  }
  if (dom.weatherUnitControl) {
    dom.weatherUnitControl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-unit]');
      if (!btn) return;
      settings.weatherUnit = btn.dataset.unit;
      saveSettings();
      
      dom.weatherUnitControl.querySelectorAll('button').forEach(b => {
        b.classList.toggle('active', b.dataset.unit === settings.weatherUnit);
      });
      renderWeatherFromCache();
    });
  }

  dom.uploadBgBtn.addEventListener('click', () => dom.bgInput.click());
  dom.clearBgBtn.addEventListener('click', clearBackground);
  dom.bgInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => saveBackground(ev.target.result);
    reader.readAsDataURL(file);
  });
  dom.toggleLightMode.addEventListener('change', () => {
    settings.lightMode = dom.toggleLightMode.checked;
    saveSettings();
    applyTheme();
  });
}

function openSettings() {
  ensureSettingsInitialized();
  dom.settingsPanel.classList.add('open');
  dom.settingsOverlay.classList.add('visible');
  activateSettingsTab(getActiveSettingsTab() || 'appearance');
  renderSettingsQuickLinks();
  renderSettingsCustomEngines();
  renderUsageStats();
}

function closeSettings() {
  closeBgPositionDropdown();
  dom.settingsPanel.classList.remove('open');
  dom.settingsOverlay.classList.remove('visible');
}

function getActiveSettingsTab() {
  return dom.settingsTabs?.querySelector('.settings-tab.active')?.dataset.settingsTab;
}

function activateSettingsTab(tabId) {
  if (!tabId) return;

  dom.settingsTabs.querySelectorAll('.settings-tab').forEach(tab => {
    const isActive = tab.dataset.settingsTab === tabId;
    tab.classList.toggle('active', isActive);
    tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });

  dom.settingsPanel.querySelectorAll('[data-settings-panel]').forEach(panel => {
    panel.hidden = panel.dataset.settingsPanel !== tabId;
  });
}

function moveArrayItem(items, fromIndex, toIndex) {
  if (
    fromIndex === toIndex ||
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= items.length ||
    toIndex >= items.length
  ) return false;

  const [item] = items.splice(fromIndex, 1);
  items.splice(toIndex, 0, item);
  return true;
}

function createManagerButton(label, title, onClick, disabled = false) {
  const button = el('button', 'manager-action-btn', label);
  button.type = 'button';
  button.title = title;
  button.setAttribute('aria-label', title);
  button.disabled = disabled;
  button.addEventListener('click', onClick);
  return button;
}

function createManagerActions(actions) {
  const wrapper = el('div', 'manager-actions');
  actions.forEach(action => {
    wrapper.appendChild(createManagerButton(action.label, action.title, action.onClick, action.disabled));
  });
  return wrapper;
}

function bindManagerDrag(row, type, index, onMove) {
  row.draggable = true;
  row.addEventListener('dragstart', (e) => {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', String(index));
    e.dataTransfer.setData('application/x-nexus-manager', type);
    row.classList.add('is-dragging');
  });
  row.addEventListener('dragend', () => {
    row.classList.remove('is-dragging');
    row.classList.remove('is-drag-over');
  });
  row.addEventListener('dragover', (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    row.classList.add('is-drag-over');
  });
  row.addEventListener('dragleave', () => {
    row.classList.remove('is-drag-over');
  });
  row.addEventListener('drop', (e) => {
    e.preventDefault();
    row.classList.remove('is-drag-over');
    if (e.dataTransfer.getData('application/x-nexus-manager') !== type) return;
    const fromIndex = Number(e.dataTransfer.getData('text/plain'));
    onMove(fromIndex, index);
  });
}

function refreshQuickLinksManager() {
  saveQuickLinks();
  renderQuickLinks();
  renderSettingsQuickLinks();
}

function moveQuickLink(fromIndex, toIndex) {
  if (!moveArrayItem(quickLinks, fromIndex, toIndex)) return;
  refreshQuickLinksManager();
}

function refreshCustomEnginesManager() {
  saveCustomEngines();
  loadCustomEngines();
  ensureActiveEngineExists();
  renderChips();
  updateLabel();
  updateSearchEnginePrefix();
  renderSettingsCustomEngines();
}

function moveCustomEngine(fromIndex, toIndex) {
  if (!moveArrayItem(customEngines, fromIndex, toIndex)) return;
  refreshCustomEnginesManager();
}

function ensureActiveEngineExists() {
  if (ALL_ENGINES.some(engine => engine.id === activeEngineId)) return;
  activeEngineId = DEFAULT_ENGINE;
  saveEngine(activeEngineId);
}

function removeCustomEngine(index) {
  const [removed] = customEngines.splice(index, 1);
  if (removed && activeEngineId === `custom-${removed.prefix}`) {
    activeEngineId = DEFAULT_ENGINE;
    saveEngine(activeEngineId);
  }
  refreshCustomEnginesManager();
}

function renderSettingsQuickLinks() {
  dom.quickLinksManager.innerHTML = '';
  const frag = document.createDocumentFragment();

  quickLinks.forEach((link, i) => {
    const row = el('div', 'ql-manager-item');
    bindManagerDrag(row, 'quick-link', i, moveQuickLink);

    const content = el('div', 'manager-item-content');

    try {
      const icon = document.createElement('img');
      icon.src = FAVICON_BASE + new URL(link.url).hostname;
      icon.alt = '';
      icon.loading = 'lazy';
      content.appendChild(icon);
    } catch {}

    content.appendChild(el('span', 'manager-item-name', link.name));

    row.append(
      content,
      createManagerActions([
        { label: 'Edit', title: `Edit ${link.name}`, onClick: () => openQuickLinkModal(i) },
        { label: 'Up', title: `Move ${link.name} up`, onClick: () => moveQuickLink(i, i - 1), disabled: i === 0 },
        { label: 'Down', title: `Move ${link.name} down`, onClick: () => moveQuickLink(i, i + 1), disabled: i === quickLinks.length - 1 },
        {
          label: 'Remove',
          title: `Remove ${link.name}`,
          onClick: () => {
            quickLinks.splice(i, 1);
            refreshQuickLinksManager();
          },
        },
      ])
    );
    frag.appendChild(row);
  });

  dom.quickLinksManager.appendChild(frag);
}

function renderSettingsCustomEngines() {
  dom.customEnginesManager.innerHTML = '';
  const frag = document.createDocumentFragment();

  customEngines.forEach((ce, i) => {
    const row = el('div', 'ce-manager-item');
    bindManagerDrag(row, 'custom-engine', i, moveCustomEngine);

    const content = el('div', 'manager-item-content');
    content.append(el('span', 'ce-prefix', ce.prefix), el('span', 'ce-name', ce.name));
    row.append(
      content,
      createManagerActions([
        { label: 'Edit', title: `Edit ${ce.name}`, onClick: () => openEngineModal(i) },
        { label: 'Up', title: `Move ${ce.name} up`, onClick: () => moveCustomEngine(i, i - 1), disabled: i === 0 },
        { label: 'Down', title: `Move ${ce.name} down`, onClick: () => moveCustomEngine(i, i + 1), disabled: i === customEngines.length - 1 },
        {
          label: 'Remove',
          title: `Remove ${ce.name}`,
          onClick: () => removeCustomEngine(i),
        },
      ])
    );
    frag.appendChild(row);
  });

  dom.customEnginesManager.appendChild(frag);
}

// ══════════════════════════════════════════════════════════════════════
//  MODALS
// ══════════════════════════════════════════════════════════════════════
function openQuickLinkModal(editIndex = -1) {
  const nameInput = $('qlName');
  const urlInput = $('qlUrl');
  const title = $('quickLinkModalTitle');

  if (editIndex >= 0) {
    title.textContent = 'Edit Quick Link';
    nameInput.value = quickLinks[editIndex].name;
    urlInput.value = quickLinks[editIndex].url;
  } else {
    title.textContent = 'Add Quick Link';
    nameInput.value = '';
    urlInput.value = '';
  }

  dom.quickLinkModal.style.display = 'flex';
  nameInput.focus();

  $('qlSave').onclick = () => {
    const name = nameInput.value.trim();
    let url = urlInput.value.trim();
    if (!name || !url) return;
    if (!url.startsWith('http')) url = 'https://' + url;

    if (editIndex >= 0) {
      quickLinks[editIndex] = { name, url };
    } else {
      quickLinks.push({ name, url });
    }
    saveQuickLinks();
    renderQuickLinks();
    renderSettingsQuickLinks();
    dom.quickLinkModal.style.display = 'none';
  };

  $('qlCancel').onclick = () => { dom.quickLinkModal.style.display = 'none'; };
}

function openEngineModal(editIndex = -1) {
  const nameInput = $('ceName');
  const prefixInput = $('cePrefix');
  const urlInput = $('ceUrl');
  const title = $('engineModalTitle');
  const editingEngine = editIndex >= 0 ? customEngines[editIndex] : null;

  if (editingEngine) {
    title.textContent = 'Edit Custom Engine';
    nameInput.value = editingEngine.name;
    prefixInput.value = editingEngine.prefix;
    urlInput.value = editingEngine.url;
  } else {
    title.textContent = 'Add Custom Engine';
    nameInput.value = '';
    prefixInput.value = '';
    urlInput.value = '';
  }

  dom.engineModal.style.display = 'flex';
  nameInput.focus();

  $('ceSave').onclick = () => {
    const name = nameInput.value.trim();
    const prefix = prefixInput.value.trim().toLowerCase();
    let url = urlInput.value.trim();
    if (!name || !prefix || !url) return;

    const existingEngine = PREFIX_MAP.get(prefix);
    const ownsPrefix = editingEngine && existingEngine?.id === `custom-${editingEngine.prefix}`;
    if (existingEngine && !ownsPrefix) {
      alert(`Prefix "${prefix}" is already in use.`);
      return;
    }
    if (!url.startsWith('http')) url = 'https://' + url;

    if (editingEngine) {
      const oldEngineId = `custom-${editingEngine.prefix}`;
      customEngines[editIndex] = { name, prefix, url };
      if (activeEngineId === oldEngineId) {
        activeEngineId = `custom-${prefix}`;
        saveEngine(activeEngineId);
      }
    } else {
      customEngines.push({ name, prefix, url });
    }

    refreshCustomEnginesManager();
    dom.engineModal.style.display = 'none';
  };

  $('ceCancel').onclick = () => { dom.engineModal.style.display = 'none'; };
}

// ══════════════════════════════════════════════════════════════════════
//  IMPORT / EXPORT
// ══════════════════════════════════════════════════════════════════════
function collectBackupData() {
  const data = {};
  Object.values(STORAGE_KEYS).forEach(storageKey => {
    try {
      const val = localStorage.getItem(storageKey);
      if (val !== null) data[storageKey] = val;  // Store raw to avoid double-encoding
    } catch {}
  });

  return data;
}

function downloadBackup(data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'nexus-tab-backup.json';
  a.click();
  URL.revokeObjectURL(url);
  flashHint('Settings exported!', 'success');
}

async function exportSettings() {
  try {
    const data = collectBackupData();
    try {
      const backgroundImage = await readBackgroundImage();
      if (backgroundImage) data[BACKGROUND_DB.backupKey] = backgroundImage;
    } catch {}
    downloadBackup(data);
  } catch {
    flashHint('Could not export settings', 'error');
  }
}

function writeImportedSettingsValue(key, value) {
  localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
}

function readImportedSettingsValue() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.settings);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function setImportedBackgroundFlag(hasBackground) {
  const importedSettings = readImportedSettingsValue();
  localStorage.setItem(
    STORAGE_KEYS.settings,
    JSON.stringify({ ...DEFAULT_SETTINGS, ...importedSettings, hasBackground })
  );
}

function importSettings(file) {
  const reader = new FileReader();
  reader.onload = async (e) => {
    try {
      const data = JSON.parse(e.target.result);
      const backgroundImage = data[BACKGROUND_DB.backupKey];
      delete data[BACKGROUND_DB.backupKey];

      Object.entries(data).forEach(([key, value]) => {
        writeImportedSettingsValue(key, value);
      });

      if (typeof backgroundImage === 'string' && backgroundImage) {
        await writeBackgroundImage(backgroundImage);
        setImportedBackgroundFlag(true);
      } else if (data[STORAGE_KEYS.settings]) {
        await deleteBackgroundImage();
        setImportedBackgroundFlag(false);
      }

      showHint('Settings imported! Reloading...', 'success');
      setTimeout(() => location.reload(), 1000);
    } catch {
      flashHint('Invalid backup file', 'error');
    }
  };
  reader.readAsText(file);
}

async function clearAllData() {
  if (!confirm('Clear all Nexus Tab data? This cannot be undone.')) return;
  Object.values(STORAGE_KEYS).forEach(removeStoredValue);
  try { await deleteBackgroundImage(); } catch {}
  showHint('All data cleared! Reloading...', 'success');
  setTimeout(() => location.reload(), 1000);
}

// ══════════════════════════════════════════════════════════════════════
//  COMMAND PALETTE & HELP
// ══════════════════════════════════════════════════════════════════════
function getCommandDefinitions() {
  const baseCommands = [
    { label: 'Focus Search', hint: '/', keywords: 'search focus input', action: () => dom.searchInput.focus() },
    { label: 'Toggle Focus Mode (Zen)', hint: 'Alt+F', keywords: 'zen focus distraction clean minimal', action: () => toggleFocusMode() },
    { label: 'Match Accent to Wallpaper', hint: 'color', keywords: 'accent color palette match wallpaper extract', action: () => extractColorFromBackground() },
    { label: 'Open Appearance Settings', hint: 'settings', keywords: 'theme density background appearance', action: () => { openSettings(); activateSettingsTab('appearance'); } },
    { label: 'Open Links Settings', hint: 'settings', keywords: 'quick links shortcuts', action: () => { openSettings(); activateSettingsTab('links'); } },
    { label: 'Open Engine Settings', hint: 'settings', keywords: 'custom engines search stats', action: () => { openSettings(); activateSettingsTab('engines'); } },
    { label: 'Open Data Settings', hint: 'settings', keywords: 'export import backup clear', action: () => { openSettings(); activateSettingsTab('data'); } },
    { label: 'Toggle Engine Catalog', hint: 'engines', keywords: 'more engines catalog', action: () => { engineCatalogOpen = !engineCatalogOpen; renderChips(); } },
    { label: 'Open Notes', hint: 'widget', keywords: 'notes memo', action: () => { if (!dom.notesPanel.classList.contains('visible')) toggleNotes(); } },
    { label: 'Open Timer', hint: 'widget', keywords: 'pomodoro focus timer', action: () => { if (!dom.timerPanel.classList.contains('visible')) toggleTimer(); } },
    { label: 'Open Tasks', hint: 'widget', keywords: 'todo tasks checklist', action: () => { if (!dom.todoPanel.classList.contains('visible')) toggleTodoWidget(); } },
    { label: 'Open Workspaces', hint: 'widget', keywords: 'workspace tabs session save restore', action: () => { if (!dom.workspacePanel.classList.contains('visible')) toggleWorkspaceWidget(); } },
    { label: 'Open Habits', hint: 'widget', keywords: 'habit streak tracker daily', action: () => { if (!dom.habitPanel.classList.contains('visible')) toggleHabitWidget(); } },
    { label: 'Open Snippets', hint: 'widget', keywords: 'snippets clipboard copy paste', action: () => { if (!dom.snippetsPanel.classList.contains('visible')) toggleSnippetsWidget(); } },
    { label: 'Toggle Rain Ambient Sound', hint: 'audio', keywords: 'ambient sound rain focus noise', action: () => toggleAmbientTrack('rain') },
    { label: 'Toggle Brown Noise', hint: 'audio', keywords: 'ambient sound brown noise focus', action: () => toggleAmbientTrack('brown') },
    { label: 'Toggle Lo-Fi Ambient Drone', hint: 'audio', keywords: 'ambient sound lofi drone focus', action: () => toggleAmbientTrack('drone') },
    { label: 'Save Current Tabs as Workspace', hint: 'workspace', keywords: 'save tabs session workspace capture', action: () => { toggleWorkspaceWidget(); setTimeout(() => dom.workspaceSaveInput?.focus(), 100); } },
    {
      label: 'Clear Recent Searches',
      hint: 'recent',
      keywords: 'history recent clear',
      action: () => {
        recentSearches = [];
        saveRecentSearches();
        hideRecentSearches();
        flashHint('Recent searches cleared', 'success', 1800);
      },
    },
    { label: 'Export Backup', hint: 'data', keywords: 'export backup settings', action: exportSettings },
    { label: 'Show Help', hint: 'help', keywords: 'onboarding guide shortcuts', action: () => openHelp(false) },
  ];

  const densityCommands = ['compact', 'balanced', 'spacious'].map(density => ({
    label: `Set ${density[0].toUpperCase() + density.slice(1)} Density`,
    hint: 'layout',
    keywords: `layout density ${density}`,
    action: () => {
      settings.layoutDensity = density;
      saveSettings();
      applyLayoutDensity();
      flashHint(`${density[0].toUpperCase() + density.slice(1)} density applied`, 'success', 1800);
    },
  }));

  const engineCommands = ALL_ENGINES.map(engine => ({
    label: `Use ${engine.label}`,
    hint: engine.prefix,
    keywords: `engine search ${engine.label} ${engine.prefix}`,
    action: () => {
      selectEngine(engine.id);
      flashHint(`${engine.label} selected`, 'success', 1800);
    },
  }));

  const snippetCommands = snippets.map(snippet => ({
    label: `Copy: ${snippet.label}`,
    hint: 'snippet',
    keywords: `copy snippet clipboard ${snippet.label} ${snippet.value}`,
    action: () => copySnippet(snippet),
  }));

  return [...baseCommands, ...snippetCommands, ...densityCommands, ...engineCommands];
}

function openCommandPalette() {
  commandIndex = -1;
  dom.commandOverlay.style.display = 'flex';
  dom.commandInput.value = '';
  renderCommandPalette();
  setTimeout(() => dom.commandInput.focus(), 0);
}

function closeCommandPalette() {
  dom.commandOverlay.style.display = 'none';
  commandIndex = -1;
  commandItems = [];
  dom.commandResults.innerHTML = '';
}

function renderCommandPalette() {
  const query = dom.commandInput.value.trim().toLowerCase();
  commandItems = getCommandDefinitions()
    .filter(command => !query || `${command.label} ${command.hint} ${command.keywords}`.toLowerCase().includes(query))
    .slice(0, 10);
  commandIndex = commandItems.length > 0 ? Math.max(0, Math.min(commandIndex, commandItems.length - 1)) : -1;

  dom.commandResults.innerHTML = '';
  const frag = document.createDocumentFragment();
  commandItems.forEach((command, index) => {
    const item = el('button', `command-item ${index === commandIndex ? 'active' : ''}`);
    item.type = 'button';
    item.append(el('span', null, command.label), el('kbd', null, command.hint));
    item.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      executeCommand(index);
    });
    frag.appendChild(item);
  });

  if (commandItems.length === 0) {
    frag.appendChild(el('div', 'command-empty', 'No commands found'));
  }

  dom.commandResults.appendChild(frag);
}

function executeCommand(index = commandIndex) {
  const command = commandItems[index];
  if (!command) return;
  closeCommandPalette();
  command.action();
}

function handleCommandKeydown(e) {
  switch (e.key) {
    case 'ArrowDown':
      e.preventDefault();
      commandIndex = commandItems.length ? (commandIndex + 1) % commandItems.length : -1;
      renderCommandPalette();
      break;
    case 'ArrowUp':
      e.preventDefault();
      commandIndex = commandItems.length ? (commandIndex <= 0 ? commandItems.length - 1 : commandIndex - 1) : -1;
      renderCommandPalette();
      break;
    case 'Enter':
      e.preventDefault();
      executeCommand();
      break;
    case 'Escape':
      e.preventDefault();
      closeCommandPalette();
      break;
  }
}

function openHelp(isFirstRun = false) {
  dom.helpOverlay.style.display = 'flex';
  dom.helpStartBtn.textContent = isFirstRun ? 'Start Using Nexus' : 'Done';
}

function closeHelp() {
  dom.helpOverlay.style.display = 'none';
  if (!settings.hasSeenOnboarding) {
    settings.hasSeenOnboarding = true;
    saveSettings();
  }
  dom.searchInput.focus();
}

function maybeShowOnboarding() {
  if (!settings.hasSeenOnboarding && !isIncognito) {
    openHelp(true);
  }
}

function handleInitialHash() {
  if (location.hash === '#settings') {
    openSettings();
    history.replaceState(null, '', location.pathname);
  } else if (location.hash === '#help') {
    openHelp(false);
    history.replaceState(null, '', location.pathname);
  }
}

// ══════════════════════════════════════════════════════════════════════
//  EVENT BINDING — single consolidated document click handler
// ══════════════════════════════════════════════════════════════════════
function bindEvents() {
  // Search input
  dom.searchInput.addEventListener('input', handleInputChange);
  dom.searchInput.addEventListener('focus', syncRecentSearchesVisibility);

  // Search keyboard
  dom.searchInput.addEventListener('keydown', handleSearchKeydown);

  // Single document click handler for all dismissals
  document.addEventListener('click', handleDocumentClick);

  // Single global keydown for non-search shortcuts
  document.addEventListener('keydown', handleGlobalKeydown);

  // Command palette
  dom.commandInput.addEventListener('input', renderCommandPalette);
  dom.commandInput.addEventListener('keydown', handleCommandKeydown);
  dom.commandOverlay.addEventListener('click', (e) => {
    if (e.target === dom.commandOverlay) closeCommandPalette();
  });

  // Clear recent
  dom.clearRecent.addEventListener('click', () => {
    recentSearches = [];
    saveRecentSearches();
    hideRecentSearches();
  });

  // Focus mode button
  if (dom.focusBtn) {
    dom.focusBtn.addEventListener('click', () => toggleFocusMode());
  }

  // Settings panel toggle
  dom.settingsBtn.addEventListener('click', openSettings);
  dom.settingsOverlay.addEventListener('click', closeSettings);

  // Help panel
  dom.helpBtn.addEventListener('click', () => openHelp(false));
  dom.helpClose.addEventListener('click', closeHelp);
  dom.helpStartBtn.addEventListener('click', closeHelp);
  dom.helpOverlay.addEventListener('click', (e) => {
    if (e.target === dom.helpOverlay) closeHelp();
  });

  // Clickable Hint Bar (copy calc/converter result)
  if (dom.hintBar) {
    dom.hintBar.addEventListener('click', () => {
      if (lastCopyableHintValue) {
        copyTextToClipboard(lastCopyableHintValue, `Copied "${lastCopyableHintValue}"`);
      }
    });
  }

  // Widgets
  dom.notesToggle.addEventListener('click', toggleNotes);
  dom.timerToggle.addEventListener('click', toggleTimer);
  dom.timerStartBtn.addEventListener('click', () => timerRunning ? pauseTimer() : startTimer(true));
  dom.timerResetBtn.addEventListener('click', resetTimer);
  document.querySelectorAll('.timer-preset').forEach(btn => {
    btn.addEventListener('click', () => setTimerPreset(parseInt(btn.dataset.minutes)));
  });

  // Initialize timer state from local storage
  loadTimerState();
  if (timerRunning) {
    timerRunning = false;
    startTimer(false);
  } else {
    updateTimerDisplay();
  }

  // Listen for storage changes from popup/other tabs for Pomodoro sync
  window.addEventListener('storage', (e) => {
    if (e.key === 'nexus-timer') {
      loadTimerState();
      updateTimerDisplay();
      
      document.querySelectorAll('.timer-preset').forEach(btn => {
        btn.classList.toggle('active', parseInt(btn.dataset.minutes) === timerPreset);
      });
      
      dom.timerStartBtn.textContent = timerRunning ? 'Pause' : 'Start';
      
      if (timerRunning) {
        if (!timerInterval) {
          timerInterval = setInterval(() => {
            timerSeconds--;
            updateTimerDisplay();
            if (timerSeconds <= 0) {
              clearInterval(timerInterval);
              timerInterval = null;
              timerRunning = false;
              dom.timerStartBtn.textContent = 'Start';
              playTimerBeep();
              updateTimerDisplay();
              saveTimerState();
              
              const alertContainer = document.getElementById('accessibilityAlert');
              if (alertContainer) {
                alertContainer.textContent = "Focus session completed! Time to take a break.";
              }
            }
          }, 1000);
        }
      } else {
        if (timerInterval) {
          clearInterval(timerInterval);
          timerInterval = null;
        }
      }
    }
  });

  // V3 Widget Bindings
  dom.todoToggle.addEventListener('click', toggleTodoWidget);

  // Priority cycle button
  const todoPriorityBtn = $('todoPriorityBtn');
  if (todoPriorityBtn) {
    todoPriorityBtn.addEventListener('click', () => {
      const current = todoPriorityBtn.dataset.priority || 'none';
      const idx = PRIORITY_CYCLE.indexOf(current);
      const next = PRIORITY_CYCLE[(idx + 1) % PRIORITY_CYCLE.length];
      todoPriorityBtn.dataset.priority = next;
    });
  }

  // Custom Calendar Picker for Tasks
  initTodoCalendar();

  dom.todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = dom.todoInput.value.trim();
    if (text) {
      const priority = todoPriorityBtn ? todoPriorityBtn.dataset.priority || 'none' : 'none';
      const dueDate = dom.todoDateInput ? dom.todoDateInput.value || '' : '';
      todos.push({ text, completed: false, priority, dueDate });
      saveTodos();
      dom.todoInput.value = '';
      if (todoPriorityBtn) todoPriorityBtn.dataset.priority = 'none';
      setTodoDueDate('');
      closeTodoCalendar();
      renderTodos();
    }
  });

  // Workspace Widget Bindings
  dom.workspaceToggle.addEventListener('click', toggleWorkspaceWidget);
  dom.workspaceSaveForm.addEventListener('submit', (e) => {
    e.preventDefault();
    saveCurrentTabsAsWorkspace();
  });

  // Habit Tracker Bindings
  if (dom.habitToggle) {
    dom.habitToggle.addEventListener('click', toggleHabitWidget);
  }
  if (dom.habitForm) {
    dom.habitForm.addEventListener('submit', (e) => {
      e.preventDefault();
      addHabit();
    });
  }

  // Quick Snippets Bindings
  if (dom.snippetsToggle) {
    dom.snippetsToggle.addEventListener('click', toggleSnippetsWidget);
  }
  if (dom.snippetsSearch) {
    dom.snippetsSearch.addEventListener('input', renderSnippets);
  }
  if (dom.snippetsForm) {
    dom.snippetsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      addSnippet();
    });
  }

  // Ambient Mixer Bindings
  if (dom.ambientTracks) {
    dom.ambientTracks.addEventListener('click', (e) => {
      const btn = e.target.closest('.ambient-track-btn');
      if (btn) toggleAmbientTrack(btn.dataset.track);
    });
  }
  if (dom.ambientVolume) {
    dom.ambientVolume.addEventListener('input', () => {
      ambientState.volume = Number(dom.ambientVolume.value);
      saveAmbientState();
      applyAmbientVolume();
    });
  }
  if (dom.ambientAutoPlay) {
    dom.ambientAutoPlay.addEventListener('change', () => {
      ambientState.autoPlay = dom.ambientAutoPlay.checked;
      saveAmbientState();
    });
  }

  // World Clock Widget Bindings
  if (dom.worldClockSummary) {
    dom.worldClockSummary.addEventListener('click', () => {
      const isExpanded = dom.worldClockWidget?.classList.toggle('expanded');
      if (!isExpanded) closeWorldClockDropdown();
    });
  }
  if (dom.worldClockSelectTrigger) {
    dom.worldClockSelectTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleWorldClockDropdown();
    });
  }
  if (dom.worldClockSearch) {
    dom.worldClockSearch.addEventListener('input', () => renderWorldClockOptions());
    dom.worldClockSearch.addEventListener('click', (e) => e.stopPropagation());
  }
  if (dom.worldClockAddBtn) {
    dom.worldClockAddBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      addWorldClockFromSelect();
    });
  }

  // Modal overlay dismiss
  dom.quickLinkModal.addEventListener('click', (e) => {
    if (e.target === dom.quickLinkModal) dom.quickLinkModal.style.display = 'none';
  });
  dom.engineModal.addEventListener('click', (e) => {
    if (e.target === dom.engineModal) dom.engineModal.style.display = 'none';
  });
}

// ── Consolidated click handler ───────────────────────────────────────
function isOverlayOpen(element) {
  return element && window.getComputedStyle(element).display !== 'none';
}

function handleDocumentClick(e) {
  if (isOverlayOpen(dom.commandOverlay) || isOverlayOpen(dom.helpOverlay)) return;

  // Close dropdown + recent searches when clicking outside search area
  if (!dom.searchWrapper.contains(e.target) && !dom.recentSearches.contains(e.target)) {
    hideDropdown();
    hideRecentSearches();
  }

  if (!dom.widgetDock.contains(e.target)) closeWidgetPanels();
  if (dom.todoDateWrap && !dom.todoDateWrap.contains(e.target)) {
    closeTodoCalendar();
  }
  if (dom.worldClockDropdown && !dom.worldClockDropdown.contains(e.target)) {
    closeWorldClockDropdown();
  }
  if (dom.bgPositionDropdown && !dom.bgPositionDropdown.contains(e.target)) {
    closeBgPositionDropdown();
  }
  if (dom.worldClockWidget && !dom.worldClockWidget.contains(e.target)) {
    dom.worldClockWidget.classList.remove('expanded');
    closeWorldClockDropdown();
  }
}

// ── Search keydown handler ───────────────────────────────────────────
function handleSearchKeydown(e) {
  const inputEmpty = dom.searchInput.value.trim() === '';
  const dropdownVisible = dom.dropdown.classList.contains('dropdown-visible');

  // Dropdown navigation takes priority
  if (dropdownVisible) {
    switch (e.key) {
      case 'ArrowDown': e.preventDefault(); navigateDropdown('down'); return;
      case 'ArrowUp':   e.preventDefault(); navigateDropdown('up'); return;
      case 'Tab':       e.preventDefault(); selectDropdownItem(); return;
      case 'Escape':    e.preventDefault(); hideDropdown(); return;
      case 'Enter':
        if (dropdownIndex >= 0 && selectDropdownItem()) { e.preventDefault(); return; }
        break;
    }
  }

  // Arrow-key engine navigation (empty input, no dropdown)
  if (inputEmpty && !dropdownVisible) {
    switch (e.key) {
      case 'ArrowRight': e.preventDefault(); navigateHorizontal('right'); return;
      case 'ArrowLeft':  e.preventDefault(); navigateHorizontal('left'); return;
      case 'ArrowDown':  e.preventDefault(); navigateVertical('down'); return;
      case 'ArrowUp':    e.preventDefault(); navigateVertical('up'); return;
    }
  }

  if (e.key === 'Enter') {
    e.preventDefault();
    executeSearch(e.shiftKey);
    return;
  }

  if (e.key === 'Escape' && !dropdownVisible) {
    dom.searchInput.value = '';
    hideHint();
    clearPrefixHighlight();
    hideRecentSearches();
    handleInputChange();
  }
}

// ── Global keydown handler ───────────────────────────────────────────
function handleGlobalKeydown(e) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openCommandPalette();
    return;
  }

  // Alt + F toggles Focus Mode
  if (e.altKey && !e.ctrlKey && !e.metaKey && e.key.toLowerCase() === 'f') {
    e.preventDefault();
    toggleFocusMode();
    return;
  }

  if (e.key === 'Escape') {
    if (isOverlayOpen(dom.commandOverlay)) { closeCommandPalette(); return; }
    if (isOverlayOpen(dom.helpOverlay)) { closeHelp(); return; }
    if (dom.todoCalendarPopover?.classList.contains('open')) { closeTodoCalendar(); return; }
    if (dom.worldClockDropdown?.classList.contains('open')) { closeWorldClockDropdown(); return; }
    if (dom.bgPositionDropdown?.classList.contains('open')) { closeBgPositionDropdown(); return; }
  }

  const isInputElement = e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA';
  if (isInputElement) return;

  if (e.key === '/') {
    e.preventDefault();
    dom.searchInput.focus();
    return;
  }

  switch (e.key) {
    case 'ArrowRight': e.preventDefault(); navigateHorizontal('right'); return;
    case 'ArrowLeft':  e.preventDefault(); navigateHorizontal('left'); return;
    case 'ArrowDown':  e.preventDefault(); navigateVertical('down'); return;
    case 'ArrowUp':    e.preventDefault(); navigateVertical('up'); return;
  }
}

// ══════════════════════════════════════════════════════════════════════
//  V3 FEATURES (THEME, TODO, BACKGROUND)
// ══════════════════════════════════════════════════════════════════════
function applyTheme() {
  document.body.classList.toggle('theme-light', settings.lightMode);
  if (dom.toggleLightMode) {
    dom.toggleLightMode.checked = settings.lightMode;
  }
}

// IndexedDB logic for Background Image to bypass 5MB localStorage limit
function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(BACKGROUND_DB.name, BACKGROUND_DB.version);
    req.onupgradeneeded = e => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(BACKGROUND_DB.store)) {
        db.createObjectStore(BACKGROUND_DB.store);
      }
    };
    req.onsuccess = e => resolve(e.target.result);
    req.onerror = e => reject(e);
  });
}

async function runBackgroundStore(mode, action) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(BACKGROUND_DB.store, mode);
    const store = tx.objectStore(BACKGROUND_DB.store);
    let result;
    const request = action(store);

    request.onsuccess = () => {
      result = request.result;
    };

    tx.oncomplete = () => {
      db.close();
      resolve(result);
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
    tx.onabort = () => {
      db.close();
      reject(tx.error);
    };
  });
}

function writeBackgroundImage(dataUrl) {
  return runBackgroundStore('readwrite', store => store.put(dataUrl, BACKGROUND_DB.key));
}

function readBackgroundImage() {
  return runBackgroundStore('readonly', store => store.get(BACKGROUND_DB.key));
}

function deleteBackgroundImage() {
  return runBackgroundStore('readwrite', store => store.delete(BACKGROUND_DB.key));
}

async function saveBackground(dataUrl) {
  try {
    await writeBackgroundImage(dataUrl);
    settings.hasBackground = true;
    saveSettings();
    applyBackground(dataUrl);
  } catch (err) { console.error('Error saving background', err); }
}

// Central Digital Clock Logic
function startClock() {
  updateClock();
  setInterval(updateClock, 1000);
}

function updateClock() {
  const now = new Date();
  
  // Format Time
  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, '0');
  
  if (settings.use24hClock) {
    const h24 = String(hours).padStart(2, '0');
    if (dom.clockTime) {
      dom.clockTime.innerHTML = `${h24}:${minutes}`;
    }
  } else {
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    if (dom.clockTime) {
      dom.clockTime.innerHTML = `${hours}:${minutes}<span class="clock-ampm">${ampm}</span>`;
    }
  }
  
  // Format Date (e.g., "Monday, June 1")
  const options = { weekday: 'long', month: 'long', day: 'numeric' };
  const dateStr = now.toLocaleDateString('en-US', options);
  if (dom.clockDate) {
    dom.clockDate.textContent = dateStr;
  }

  updateWorldClocks(now);
}

// Curated list of premium Unsplash photo IDs for account-free daily rotation with attribution details
const UNSPLASH_WALLPAPERS = [
  { id: 'photo-1470071459604-3b5ec3a7fe05', name: 'Sergei Akulich', username: 'sergeiakulich' },
  { id: 'photo-1507525428034-b723cf961d3e', name: 'Sean Oulashin', username: 'oulashin' },
  { id: 'photo-1441974231531-c6227db76b6e', name: 'John Towner', username: 'johntowner' },
  { id: 'photo-1447752875215-b2761acb3c5d', name: 'Lukasz Szmigiel', username: 'szmigieldesign' },
  { id: 'photo-1472214222541-d510753a8707', name: 'Elena Kovalenko', username: 'kovalenkoelena' },
  { id: 'photo-1469474968028-56623f02e42e', name: 'Kalen Emsley', username: 'kalenemsley' },
  { id: 'photo-1501854140801-50d01698950b', name: 'Houvine', username: 'houvine' },
  { id: 'photo-1465146344425-f00d5f5c8f07', name: 'Aaron Burden', username: 'aaronburden' },
  { id: 'photo-1513836279014-a89f7a76ae86', name: 'Johannes Plenio', username: 'jplenio' },
  { id: 'photo-1475924156734-496f6cac6ec1', name: 'Quynh Anh Nguyen', username: 'quynhanhnguyen' },
  { id: 'photo-1433832597046-4f10e10ac764', name: 'Sefa Yamak', username: 'sefayamak' },
  { id: 'photo-1506744038136-46273834b3fb', name: 'Anneliese Phillips', username: 'anneliesephillips' },
  { id: 'photo-1443636955827-230f8823b6cf', name: 'Samuel Scrimshaw', username: 'samuelscrimshaw' },
  { id: 'photo-1518173946687-a4c8a383392e', name: 'Aaron Burden', username: 'aaronburden' },
  { id: 'photo-1470770841072-f978cf4d019e', name: 'Luca Bravo', username: 'lucabravo' }
];

function getDailyUnsplashWallpaper() {
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
  const photo = UNSPLASH_WALLPAPERS[dayOfYear % UNSPLASH_WALLPAPERS.length];
  return `https://images.unsplash.com/${photo.id}?auto=format&fit=crop&w=1920&q=80`;
}

async function loadBackground() {
  if (settings.useUnsplash) {
    const dailyUrl = getDailyUnsplashWallpaper();
    applyBackground(dailyUrl);
    if (dom.clearBgBtn) dom.clearBgBtn.style.display = 'none';
    return;
  }
  if (!settings.hasBackground) {
    clearBackgroundUI();
    return;
  }
  try {
    const backgroundImage = await readBackgroundImage();
    if (backgroundImage) applyBackground(backgroundImage);
  } catch (err) { console.error('Error loading background', err); }
}

async function clearBackground() {
  try {
    await deleteBackgroundImage();
    settings.hasBackground = false;
    saveSettings();
    clearBackgroundUI();
  } catch (err) { console.error('Error clearing background', err); }
}

function clearBackgroundUI() {
  dom.customBg.style.backgroundImage = '';
  dom.customBg.style.opacity = '0';
  document.body.classList.remove('has-bg');
  if (dom.clearBgBtn) dom.clearBgBtn.style.display = 'none';
  if (dom.bgAttribution) {
    dom.bgAttribution.style.display = 'none';
  }
  updateExtractBgButtonVisibility();
}

function applyBackground(dataUrl) {
  dom.customBg.style.backgroundImage = `url("${dataUrl.replace(/"/g, '\\"')}")`;
  dom.customBg.style.opacity = '1';
  document.body.classList.add('has-bg');
  if (dom.clearBgBtn) {
    dom.clearBgBtn.style.display = settings.useUnsplash ? 'none' : 'inline-block';
  }
  updateExtractBgButtonVisibility();

  // Attribution
  if (settings.useUnsplash && dom.bgAttribution && dom.attributionLink) {
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
    const photo = UNSPLASH_WALLPAPERS[dayOfYear % UNSPLASH_WALLPAPERS.length];
    if (photo) {
      dom.attributionLink.textContent = photo.name;
      dom.attributionLink.href = `https://unsplash.com/@${photo.username}?utm_source=nexus_tab&utm_medium=referral`;
      dom.bgAttribution.style.display = 'block';
    }
  } else {
    if (dom.bgAttribution) {
      dom.bgAttribution.style.display = 'none';
    }
  }
}

function closeWidgetPanels(except = '') {
  if (except !== 'notes') {
    dom.notesPanel.classList.remove('visible');
    dom.notesToggle.classList.remove('active');
  }

  if (except !== 'timer') {
    dom.timerPanel.classList.remove('visible');
    dom.timerToggle.classList.remove('active');
  }

  if (except !== 'todo') {
    dom.todoPanel.classList.remove('visible');
    dom.todoToggle.classList.remove('active');
    closeTodoCalendar();
  }

  if (except !== 'workspace') {
    dom.workspacePanel.classList.remove('visible');
    dom.workspaceToggle.classList.remove('active');
  }

  if (except !== 'habit' && dom.habitPanel) {
    dom.habitPanel.classList.remove('visible');
    dom.habitToggle.classList.remove('active');
  }

  if (except !== 'snippets' && dom.snippetsPanel) {
    dom.snippetsPanel.classList.remove('visible');
    dom.snippetsToggle.classList.remove('active');
  }
}

const PRIORITY_CYCLE = ['none', 'high', 'medium', 'low'];
const PRIORITY_WEIGHT = { high: 0, medium: 1, low: 2, none: 3 };

function formatDueDate(dateStr) {
  if (!dateStr) return null;
  const due = new Date(dateStr + 'T00:00:00');
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const diffDays = Math.floor((due - today) / 86400000);

  if (diffDays < 0) return { text: 'Overdue', cls: 'overdue' };
  if (diffDays === 0) return { text: 'Today', cls: 'today' };
  if (diffDays === 1) return { text: 'Tomorrow', cls: 'upcoming' };
  if (diffDays <= 7) return { text: `${diffDays}d`, cls: 'upcoming' };
  return { text: due.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), cls: 'upcoming' };
}

function sortTodos(items) {
  return items
    .map((t, i) => ({ ...t, _i: i }))
    .sort((a, b) => {
      // Incomplete first
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
      // Then by priority weight
      const pa = PRIORITY_WEIGHT[a.priority || 'none'];
      const pb = PRIORITY_WEIGHT[b.priority || 'none'];
      if (pa !== pb) return pa - pb;
      // Then by due date (earliest first, no-date last)
      const da = a.dueDate || '';
      const db = b.dueDate || '';
      if (da && !db) return -1;
      if (!da && db) return 1;
      if (da && db) return da.localeCompare(db);
      return 0;
    });
}

function renderTodos() {
  dom.todoList.innerHTML = '';
  const frag = document.createDocumentFragment();
  const sorted = sortTodos(todos);
  const remainingCount = todos.filter(t => !t.completed).length;
  if (dom.todoToggle) {
    if (remainingCount > 0) {
      dom.todoToggle.setAttribute('data-badge', remainingCount > 9 ? '9+' : String(remainingCount));
    } else {
      dom.todoToggle.removeAttribute('data-badge');
    }
  }

  sorted.forEach((task) => {
    const origIndex = task._i;
    const div = el('div', `todo-item ${task.completed ? 'completed' : ''}`);

    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = task.completed;
    cb.addEventListener('click', (e) => e.stopPropagation());
    cb.addEventListener('change', () => {
      todos[origIndex].completed = cb.checked;
      saveTodos();
      renderTodos();
    });

    // Content wrapper (text + meta row)
    const content = el('div', 'todo-item-content');
    content.appendChild(el('span', 'todo-item-text', task.text));

    // Meta row: priority dot + due date badge
    const priority = task.priority || 'none';
    const dueInfo = formatDueDate(task.dueDate);
    if (priority !== 'none' || dueInfo) {
      const meta = el('div', 'todo-item-meta');
      if (priority !== 'none') {
        const dot = el('span', 'todo-priority-indicator');
        dot.dataset.priority = priority;
        meta.appendChild(dot);
      }
      if (dueInfo) {
        meta.appendChild(el('span', `todo-due-badge ${dueInfo.cls}`, dueInfo.text));
      }
      content.appendChild(meta);
    }

    const del = el('button', 'todo-item-remove', '×');
    del.addEventListener('click', (e) => {
      e.stopPropagation();
      todos.splice(origIndex, 1);
      saveTodos();
      renderTodos();
    });

    div.append(cb, content, del);
    frag.appendChild(div);
  });
  dom.todoList.appendChild(frag);
}

function toggleTodoWidget() {
  const isVisible = !dom.todoPanel.classList.contains('visible');
  closeWidgetPanels(isVisible ? 'todo' : '');
  dom.todoPanel.classList.toggle('visible', isVisible);
  dom.todoToggle.classList.toggle('active', isVisible);
  if (isVisible) dom.todoInput.focus();
}

// ══════════════════════════════════════════════════════════════════════
//  🌤️ LIVE WEATHER WIDGET FEATURES
// ══════════════════════════════════════════════════════════════════════
function initWeather() {
  if (!dom.weatherWidget) return;
  
  if (dom.weatherLocationInput) {
    dom.weatherLocationInput.value = settings.weatherLocation?.name || '';
  }
  
  if (dom.weatherUnitControl) {
    dom.weatherUnitControl.querySelectorAll('button').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.unit === settings.weatherUnit);
    });
  }
  
  updateWeatherWidget();
}

function updateWeatherWidget() {
  if (!settings.showWeather) {
    if (dom.weatherWidget) dom.weatherWidget.style.display = 'none';
    return;
  }
  if (dom.weatherWidget) dom.weatherWidget.style.display = 'flex';
  
  // Read cache
  const cache = safeGetJSON(STORAGE_KEYS.weatherCache, null);
  const cacheDuration = 30 * 60 * 1000; // 30 minutes
  
  const hasValidCache = cache 
    && cache.timestamp 
    && cache.city === settings.weatherLocation?.name
    && (Date.now() - cache.timestamp < cacheDuration);
    
  if (hasValidCache) {
    renderWeather(cache.data, cache.city);
  } else {
    const loc = settings.weatherLocation || DEFAULT_SETTINGS.weatherLocation;
    fetchWeather(loc.latitude, loc.longitude, loc.name);
  }
}

async function fetchWeather(latitude, longitude, name) {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`;
    const resp = await fetch(url);
    if (!resp.ok) throw new Error('Weather API fetch failed');
    const data = await resp.json();
    
    // Parse weather data
    const current = data.current;
    const daily = data.daily;
    
    const weatherData = {
      current: {
        temp: current.temperature_2m,
        feelsLike: current.apparent_temperature,
        humidity: current.relative_humidity_2m,
        wind: current.wind_speed_10m,
        code: current.weather_code
      },
      forecast: []
    };
    
    // 3-Day Forecast
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    for (let i = 0; i < 3; i++) {
      const date = new Date(daily.time[i]);
      const dayName = i === 0 ? 'Today' : days[date.getDay()];
      weatherData.forecast.push({
        day: dayName,
        code: daily.weather_code[i],
        max: daily.temperature_2m_max[i],
        min: daily.temperature_2m_min[i]
      });
    }
    
    // Cache data
    const cache = {
      timestamp: Date.now(),
      city: name,
      data: weatherData
    };
    safeSetJSON(STORAGE_KEYS.weatherCache, cache);
    
    renderWeather(weatherData, name);
  } catch (err) {
    console.error('Failed to load weather', err);
    // If request fails, fallback to rendering last cache if it exists
    const cache = safeGetJSON(STORAGE_KEYS.weatherCache, null);
    if (cache) {
      renderWeather(cache.data, cache.city);
    }
  }
}

function convertTemp(celsius, unit) {
  if (unit === 'fahrenheit') {
    return (celsius * 1.8) + 32;
  }
  return celsius;
}

function getWeatherIcon(code) {
  if (code === 0) return '☀️'; // Clear sky
  if (code >= 1 && code <= 3) return '🌤️'; // Mainly clear, partly cloudy, and overcast
  if (code === 45 || code === 48) return '🌫️'; // Fog and depositing rime fog
  if (code >= 51 && code <= 55) return '🌧️'; // Drizzle: Light, moderate, and dense intensity
  if (code >= 61 && code <= 65) return '🌧️'; // Rain: Slight, moderate and heavy intensity
  if (code >= 71 && code <= 75) return '❄️'; // Snow fall: Slight, moderate, and heavy intensity
  if (code >= 80 && code <= 82) return '🌦️'; // Rain showers: Slight, moderate, and violent
  if (code >= 95 && code <= 99) return '⛈️'; // Thunderstorm: Slight or moderate
  return '☁️';
}

function renderWeather(weatherData, cityName) {
  if (!weatherData || !dom.weatherWidget) return;
  
  const unit = settings.weatherUnit || 'celsius';
  
  // Current stats conversion
  const temp = convertTemp(weatherData.current.temp, unit);
  const feelsLike = convertTemp(weatherData.current.feelsLike, unit);
  const windUnit = 'km/h';
  
  dom.weatherIcon.textContent = getWeatherIcon(weatherData.current.code);
  dom.weatherTemp.textContent = `${Math.round(temp)}°`;
  dom.weatherCity.textContent = cityName;
  dom.weatherFeels.textContent = `${Math.round(feelsLike)}°`;
  dom.weatherHumidity.textContent = `${weatherData.current.humidity}%`;
  dom.weatherWind.textContent = `${Math.round(weatherData.current.wind)} ${windUnit}`;
  
  // Render forecast
  dom.weatherForecast.innerHTML = '';
  const frag = document.createDocumentFragment();
  
  weatherData.forecast.forEach(item => {
    const row = el('div', 'weather-forecast-item');
    
    const daySpan = el('span', 'forecast-day', item.day);
    const iconSpan = el('span', 'forecast-icon', getWeatherIcon(item.code));
    
    const max = Math.round(convertTemp(item.max, unit));
    const min = Math.round(convertTemp(item.min, unit));
    
    const tempSpan = el('span', 'forecast-temp');
    tempSpan.innerHTML = `${max}°<span class="forecast-low">${min}°</span>`;
    
    row.append(daySpan, iconSpan, tempSpan);
    frag.appendChild(row);
  });
  
  dom.weatherForecast.appendChild(frag);
}

function renderWeatherFromCache() {
  const cache = safeGetJSON(STORAGE_KEYS.weatherCache, null);
  if (cache) {
    renderWeather(cache.data, cache.city);
  }
}

async function searchWeatherLocation() {
  if (!dom.weatherLocationInput || !dom.weatherLocationStatus) return;
  
  const query = dom.weatherLocationInput.value.trim();
  if (!query) {
    dom.weatherLocationStatus.textContent = 'Please enter a city name.';
    dom.weatherLocationStatus.style.color = '#ef4444';
    return;
  }
  
  dom.weatherLocationStatus.textContent = 'Searching...';
  dom.weatherLocationStatus.style.color = 'var(--text-secondary)';
  
  try {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1&language=en&format=json`;
    const resp = await fetch(url);
    if (!resp.ok) throw new Error('Geocoding search failed');
    const data = await resp.json();
    
    if (data.results && data.results.length > 0) {
      const result = data.results[0];
      const name = result.name + (result.admin1 ? `, ${result.admin1}` : '') + (result.country_code ? ` [${result.country_code.toUpperCase()}]` : '');
      
      settings.weatherLocation = {
        name: result.name,
        latitude: result.latitude,
        longitude: result.longitude
      };
      saveSettings();
      
      // Sync input value
      dom.weatherLocationInput.value = result.name;
      dom.weatherLocationStatus.textContent = `Location set to: ${name}`;
      dom.weatherLocationStatus.style.color = 'var(--accent)';
      
      // Clear cache and refetch
      removeStoredValue(STORAGE_KEYS.weatherCache);
      updateWeatherWidget();
    } else {
      dom.weatherLocationStatus.textContent = 'Location not found. Try another city.';
      dom.weatherLocationStatus.style.color = '#ef4444';
    }
  } catch (err) {
    console.error('Geocoding search error', err);
    dom.weatherLocationStatus.textContent = 'Network error. Try again.';
    dom.weatherLocationStatus.style.color = '#ef4444';
  }
}

// ══════════════════════════════════════════════════════════════════════
//  📁 WORKSPACE / TAB SESSION MANAGER
// ══════════════════════════════════════════════════════════════════════
function toggleWorkspaceWidget() {
  const isVisible = !dom.workspacePanel.classList.contains('visible');
  closeWidgetPanels(isVisible ? 'workspace' : '');
  dom.workspacePanel.classList.toggle('visible', isVisible);
  dom.workspaceToggle.classList.toggle('active', isVisible);
  if (isVisible) {
    renderWorkspaces();
    dom.workspaceSaveInput.focus();
  }
}

async function captureCurrentTabs() {
  try {
    if (typeof chrome !== 'undefined' && chrome.tabs && chrome.tabs.query) {
      return new Promise((resolve) => {
        chrome.tabs.query({ currentWindow: true }, (tabs) => {
          const filtered = (tabs || [])
            .filter(tab => tab.url && !tab.url.startsWith('chrome://') && !tab.url.startsWith('chrome-extension://'))
            .map(tab => ({
              title: tab.title || tab.url,
              url: tab.url,
              favIconUrl: tab.favIconUrl || '',
            }));
          resolve(filtered);
        });
      });
    }
  } catch {}
  // Fallback for non-extension environments (dev server, etc.)
  return [
    { title: 'Example Tab (extension API unavailable)', url: 'https://example.com', favIconUrl: '' },
  ];
}

async function saveCurrentTabsAsWorkspace() {
  const name = dom.workspaceSaveInput.value.trim();
  if (!name) {
    flashHint('Enter a workspace name', 'error', 1500);
    return;
  }

  const tabs = await captureCurrentTabs();
  if (tabs.length === 0) {
    flashHint('No tabs to save', 'error', 1500);
    return;
  }

  workspaces.unshift({
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    name,
    tabs,
    createdAt: Date.now(),
  });

  saveWorkspaces();
  dom.workspaceSaveInput.value = '';
  renderWorkspaces();
  flashHint(`Workspace "${name}" saved (${tabs.length} tabs)`, 'success', 2000);
}

function restoreWorkspace(workspace) {
  if (!workspace || !workspace.tabs || workspace.tabs.length === 0) return;

  try {
    if (typeof chrome !== 'undefined' && chrome.tabs && chrome.tabs.create) {
      workspace.tabs.forEach(tab => {
        chrome.tabs.create({ url: tab.url, active: false });
      });
      flashHint(`Restored "${workspace.name}" (${workspace.tabs.length} tabs)`, 'success', 2000);
      return;
    }
  } catch {}

  // Fallback: open in new windows/tabs
  workspace.tabs.forEach(tab => {
    window.open(tab.url, '_blank');
  });
  flashHint(`Restored "${workspace.name}" (${workspace.tabs.length} tabs)`, 'success', 2000);
}

async function updateWorkspace(index) {
  const workspace = workspaces[index];
  if (!workspace) return;

  const tabs = await captureCurrentTabs();
  if (tabs.length === 0) {
    flashHint('No tabs to save', 'error', 1500);
    return;
  }

  workspace.tabs = tabs;
  workspace.createdAt = Date.now();
  saveWorkspaces();
  renderWorkspaces();
  flashHint(`"${workspace.name}" updated (${tabs.length} tabs)`, 'success', 2000);
}

function deleteWorkspace(index) {
  const workspace = workspaces[index];
  if (!workspace) return;
  workspaces.splice(index, 1);
  saveWorkspaces();
  renderWorkspaces();
  flashHint(`Workspace deleted`, 'success', 1500);
}

function removeTabFromWorkspace(workspaceIndex, tabIndex) {
  const workspace = workspaces[workspaceIndex];
  if (!workspace || !workspace.tabs[tabIndex]) return;

  workspace.tabs.splice(tabIndex, 1);

  // If workspace is now empty, remove it entirely
  if (workspace.tabs.length === 0) {
    workspaces.splice(workspaceIndex, 1);
    flashHint('Tab removed — workspace was empty and deleted', 'success', 1800);
  } else {
    flashHint('Tab removed', 'success', 1200);
  }

  saveWorkspaces();
  renderWorkspaces();
}

function formatWorkspaceDate(timestamp) {
  const date = new Date(timestamp);
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function renderWorkspaces() {
  dom.workspaceList.innerHTML = '';

  if (workspaces.length === 0) {
    dom.workspaceEmpty.style.display = 'flex';
    return;
  }

  dom.workspaceEmpty.style.display = 'none';
  const frag = document.createDocumentFragment();

  workspaces.forEach((workspace, index) => {
    const item = el('div', 'workspace-item');
    item.dataset.wsIndex = index;
    if (expandedWorkspaces.has(workspace.createdAt)) {
      item.classList.add('expanded');
    }

    // Header row
    const header = el('div', 'workspace-item-header');

    // Expand chevron
    const expand = el('span', 'workspace-item-expand');
    expand.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg>';

    // Info
    const info = el('div', 'workspace-item-info');
    info.appendChild(el('div', 'workspace-item-name', workspace.name));
    info.appendChild(el('div', 'workspace-item-meta', `${workspace.tabs.length} tab${workspace.tabs.length !== 1 ? 's' : ''} · ${formatWorkspaceDate(workspace.createdAt)}`));

    // Action buttons
    const actions = el('div', 'workspace-item-actions');

    const restoreBtn = el('button', 'workspace-action-btn ws-restore');
    restoreBtn.title = 'Restore all tabs';
    restoreBtn.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>';
    restoreBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      restoreWorkspace(workspace);
    });

    const updateBtn = el('button', 'workspace-action-btn ws-update');
    updateBtn.title = 'Update with current tabs';
    updateBtn.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>';
    updateBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      updateWorkspace(index);
    });

    const deleteBtn = el('button', 'workspace-action-btn ws-delete');
    deleteBtn.title = 'Delete workspace';
    deleteBtn.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>';
    deleteBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      deleteWorkspace(index);
    });

    actions.append(restoreBtn, updateBtn, deleteBtn);
    header.append(expand, info, actions);

    // Expandable tab details
    const tabsContainer = el('div', 'workspace-item-tabs');
    const tabList = el('div', 'workspace-tab-list');

    workspace.tabs.forEach((tab, tabIndex) => {
      const entry = document.createElement('div');
      entry.className = 'workspace-tab-entry';

      const tabLink = document.createElement('a');
      tabLink.href = tab.url;
      tabLink.target = '_blank';
      tabLink.rel = 'noopener';
      tabLink.title = tab.url;
      tabLink.className = 'workspace-tab-link';

      const favicon = document.createElement('img');
      favicon.className = 'workspace-tab-favicon';
      favicon.alt = '';
      favicon.loading = 'lazy';
      try {
        favicon.src = tab.favIconUrl || FAVICON_BASE + new URL(tab.url).hostname;
      } catch {
        favicon.src = '';
      }

      tabLink.append(favicon, el('span', 'workspace-tab-title', tab.title || tab.url));

      const removeTabBtn = el('button', 'workspace-tab-remove', '×');
      removeTabBtn.title = 'Remove this tab';
      removeTabBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        removeTabFromWorkspace(index, tabIndex);
      });

      entry.append(tabLink, removeTabBtn);
      tabList.appendChild(entry);
    });

    tabsContainer.appendChild(tabList);

    // Toggle expand
    header.addEventListener('click', () => {
      const isExpanded = item.classList.toggle('expanded');
      if (isExpanded) {
        expandedWorkspaces.add(workspace.createdAt);
      } else {
        expandedWorkspaces.delete(workspace.createdAt);
      }
    });

    item.append(header, tabsContainer);
    frag.appendChild(item);
  });

  dom.workspaceList.appendChild(frag);
}

// ══════════════════════════════════════════════════════════════════════
//  SHARED CLIPBOARD HELPER
// ══════════════════════════════════════════════════════════════════════
async function copyTextToClipboard(text, successMsg = 'Copied to clipboard') {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    flashHint(successMsg, 'success', 1800);
  } catch {
    flashHint('Failed to copy to clipboard', 'error', 2000);
  }
}

// ══════════════════════════════════════════════════════════════════════
//  WORLD CLOCK & TIMEZONE DIRECTORY
// ══════════════════════════════════════════════════════════════════════
const WORLD_TIMEZONES = [
  { label: 'UTC',           tz: 'UTC',                  aliases: ['utc', 'gmt'] },
  { label: 'New York',      tz: 'America/New_York',     aliases: ['nyc', 'ny', 'new york', 'est', 'edt', 'et'] },
  { label: 'San Francisco', tz: 'America/Los_Angeles',  aliases: ['sf', 'la', 'san francisco', 'los angeles', 'pst', 'pdt', 'pt'] },
  { label: 'Chicago',       tz: 'America/Chicago',      aliases: ['chicago', 'cst', 'cdt', 'ct'] },
  { label: 'Toronto',       tz: 'America/Toronto',      aliases: ['toronto'] },
  { label: 'São Paulo',     tz: 'America/Sao_Paulo',    aliases: ['sao paulo', 'brazil', 'brt'] },
  { label: 'London',        tz: 'Europe/London',        aliases: ['london', 'uk', 'bst'] },
  { label: 'Paris',         tz: 'Europe/Paris',         aliases: ['paris', 'cet', 'cest'] },
  { label: 'Berlin',        tz: 'Europe/Berlin',        aliases: ['berlin', 'germany'] },
  { label: 'Dubai',         tz: 'Asia/Dubai',           aliases: ['dubai', 'uae', 'gst'] },
  { label: 'Mumbai',        tz: 'Asia/Kolkata',         aliases: ['mumbai', 'india', 'delhi', 'bangalore', 'ist', 'kolkata'] },
  { label: 'Singapore',     tz: 'Asia/Singapore',       aliases: ['singapore', 'sg', 'sgt'] },
  { label: 'Hong Kong',     tz: 'Asia/Hong_Kong',       aliases: ['hong kong', 'hk', 'hkt'] },
  { label: 'Tokyo',         tz: 'Asia/Tokyo',           aliases: ['tokyo', 'japan', 'jst'] },
  { label: 'Seoul',         tz: 'Asia/Seoul',           aliases: ['seoul', 'korea', 'kst'] },
  { label: 'Sydney',        tz: 'Australia/Sydney',     aliases: ['sydney', 'australia', 'aest', 'aedt'] },
  { label: 'Auckland',      tz: 'Pacific/Auckland',     aliases: ['auckland', 'nz', 'nzst'] },
];

function resolveTimezoneQuery(token) {
  const needle = token.trim().toLowerCase();
  if (!needle) return null;
  return WORLD_TIMEZONES.find(z =>
    z.label.toLowerCase() === needle || z.aliases.includes(needle)
  ) || null;
}

function formatTimeForZone(date, tz, use24h) {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    hour: '2-digit',
    minute: '2-digit',
    hour12: !use24h,
  }).format(date);
}

function getRelativeDayLabel(date, tz) {
  const localDay = new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit' }).format(date);
  const targetDay = new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(date);
  if (localDay === targetDay) return 'Today';
  return targetDay > localDay ? 'Tomorrow' : 'Yesterday';
}

let selectedWorldClockTz = WORLD_TIMEZONES[0].tz;

function initWorldClocks() {
  if (!dom.worldClockDropdown) return;
  selectedWorldClockTz = WORLD_TIMEZONES[0].tz;
  if (dom.worldClockSelectLabel) {
    dom.worldClockSelectLabel.textContent = WORLD_TIMEZONES[0].label;
  }
  renderWorldClockOptions();
  renderWorldClockList();
  updateWorldClocks();
}

function toggleWorldClockDropdown() {
  if (!dom.worldClockDropdown) return;
  const isOpen = !dom.worldClockDropdown.classList.contains('open');
  dom.worldClockDropdown.classList.toggle('open', isOpen);
  dom.worldClockWidget?.classList.toggle('dropdown-open', isOpen);
  dom.worldClockSelectTrigger?.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  if (isOpen) {
    if (dom.worldClockSearch) dom.worldClockSearch.value = '';
    renderWorldClockOptions();
    setTimeout(() => dom.worldClockSearch?.focus(), 0);
  }
}

function closeWorldClockDropdown() {
  if (!dom.worldClockDropdown) return;
  dom.worldClockDropdown.classList.remove('open');
  dom.worldClockWidget?.classList.remove('dropdown-open');
  dom.worldClockSelectTrigger?.setAttribute('aria-expanded', 'false');
}

function renderWorldClockOptions() {
  if (!dom.worldClockOptions) return;
  const query = dom.worldClockSearch?.value.trim().toLowerCase() || '';
  const now = new Date();
  const filtered = WORLD_TIMEZONES.filter(z =>
    !query || z.label.toLowerCase().includes(query) || z.aliases.some(a => a.includes(query))
  );

  dom.worldClockOptions.innerHTML = '';
  if (filtered.length === 0) {
    dom.worldClockOptions.appendChild(el('div', 'nexus-select-empty', 'No cities found'));
    return;
  }

  const frag = document.createDocumentFragment();
  filtered.forEach(zone => {
    const isSelected = zone.tz === selectedWorldClockTz;
    const opt = el('button', `nexus-select-option ${isSelected ? 'selected' : ''}`);
    opt.type = 'button';
    opt.setAttribute('role', 'option');
    opt.setAttribute('aria-selected', isSelected ? 'true' : 'false');

    opt.append(
      el('span', null, zone.label),
      el('span', 'nexus-select-option-time', formatTimeForZone(now, zone.tz, settings.use24hClock))
    );

    opt.addEventListener('click', (e) => {
      e.stopPropagation();
      selectedWorldClockTz = zone.tz;
      if (dom.worldClockSelectLabel) dom.worldClockSelectLabel.textContent = zone.label;
      closeWorldClockDropdown();
    });

    frag.appendChild(opt);
  });

  dom.worldClockOptions.appendChild(frag);
}

function getPinnedWorldClocks() {
  return Array.isArray(settings.worldClocks) && settings.worldClocks.length
    ? settings.worldClocks
    : DEFAULT_SETTINGS.worldClocks;
}

function addWorldClockFromSelect() {
  if (!selectedWorldClockTz) return;
  const tz = selectedWorldClockTz;
  const match = WORLD_TIMEZONES.find(z => z.tz === tz);
  if (!match) return;

  const list = [...getPinnedWorldClocks()];
  if (list.some(c => c.tz === tz)) {
    flashHint(`${match.label} is already pinned`, 'info', 1600);
    return;
  }
  list.push({ label: match.label, tz: match.tz });
  settings.worldClocks = list;
  saveSettings();
  renderWorldClockList();
  updateWorldClocks();
}

// ── Custom Tasks Calendar Popover ───────────────────────────────────
let calViewYear = new Date().getFullYear();
let calViewMonth = new Date().getMonth();

function initTodoCalendar() {
  if (!dom.todoDateBtn || !dom.todoCalendarPopover) return;

  dom.todoDateBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleTodoCalendar();
  });

  dom.todoCalendarPopover.addEventListener('click', (e) => e.stopPropagation());

  dom.calPrevBtn?.addEventListener('click', () => {
    calViewMonth--;
    if (calViewMonth < 0) { calViewMonth = 11; calViewYear--; }
    renderTodoCalendar();
  });

  dom.calNextBtn?.addEventListener('click', () => {
    calViewMonth++;
    if (calViewMonth > 11) { calViewMonth = 0; calViewYear++; }
    renderTodoCalendar();
  });

  dom.todoCalendarPopover.querySelectorAll('[data-cal-quick]').forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.calQuick;
      if (action === 'clear') setTodoDueDate('');
      else if (action === 'today') setTodoDueDate(getLocalDateKey(0));
      else if (action === 'tomorrow') setTodoDueDate(getLocalDateKey(1));
      else if (action === 'week') setTodoDueDate(getLocalDateKey(7));
      closeTodoCalendar();
    });
  });
}

function toggleTodoCalendar(forceState) {
  if (!dom.todoCalendarPopover) return;
  const isOpen = typeof forceState === 'boolean'
    ? forceState
    : !dom.todoCalendarPopover.classList.contains('open');

  dom.todoCalendarPopover.classList.toggle('open', isOpen);
  dom.todoDateBtn?.setAttribute('aria-expanded', isOpen ? 'true' : 'false');

  if (isOpen) {
    const selected = dom.todoDateInput?.value;
    const baseDate = selected ? new Date(`${selected}T00:00:00`) : new Date();
    calViewYear = baseDate.getFullYear();
    calViewMonth = baseDate.getMonth();
    renderTodoCalendar();
  }
}

function closeTodoCalendar() {
  toggleTodoCalendar(false);
}

function setTodoDueDate(dateStr) {
  if (dom.todoDateInput) dom.todoDateInput.value = dateStr;
  if (dom.todoDateBtn) {
    dom.todoDateBtn.classList.toggle('has-date', Boolean(dateStr));
    dom.todoDateBtn.title = dateStr ? `Due: ${dateStr}` : 'Set due date';
  }
}

function formatYMD(year, monthIndex, day) {
  return `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function renderTodoCalendar() {
  if (!dom.calDays || !dom.calMonthLabel) return;
  const monthDate = new Date(calViewYear, calViewMonth, 1);
  dom.calMonthLabel.textContent = monthDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const firstDayWeekday = (monthDate.getDay() + 6) % 7; // Monday = 0
  const daysInMonth = new Date(calViewYear, calViewMonth + 1, 0).getDate();
  const prevMonthDays = new Date(calViewYear, calViewMonth, 0).getDate();

  const todayStr = getLocalDateKey(0);
  const selectedStr = dom.todoDateInput?.value || '';

  dom.calDays.innerHTML = '';
  const frag = document.createDocumentFragment();

  const addDayCell = (year, month, day, isOtherMonth) => {
    const dateStr = formatYMD(year, month, day);
    const btn = el('button', 'cal-day', String(day));
    btn.type = 'button';
    if (isOtherMonth) btn.classList.add('other-month');
    if (dateStr === todayStr) btn.classList.add('today');
    if (dateStr === selectedStr) btn.classList.add('selected');
    btn.addEventListener('click', () => {
      setTodoDueDate(dateStr);
      closeTodoCalendar();
    });
    frag.appendChild(btn);
  };

  // Previous month trailing days
  const prevMonth = calViewMonth === 0 ? 11 : calViewMonth - 1;
  const prevYear = calViewMonth === 0 ? calViewYear - 1 : calViewYear;
  for (let i = firstDayWeekday - 1; i >= 0; i--) {
    addDayCell(prevYear, prevMonth, prevMonthDays - i, true);
  }

  // Current month days
  for (let d = 1; d <= daysInMonth; d++) {
    addDayCell(calViewYear, calViewMonth, d, false);
  }

  // Next month leading days to complete grid
  const totalCells = firstDayWeekday + daysInMonth;
  const trailingCount = (7 - (totalCells % 7)) % 7;
  const nextMonth = calViewMonth === 11 ? 0 : calViewMonth + 1;
  const nextYear = calViewMonth === 11 ? calViewYear + 1 : calViewYear;
  for (let d = 1; d <= trailingCount; d++) {
    addDayCell(nextYear, nextMonth, d, true);
  }

  dom.calDays.appendChild(frag);
}

function setPrimaryWorldClock(index) {
  const list = [...getPinnedWorldClocks()];
  if (index <= 0 || index >= list.length) return;
  const [selected] = list.splice(index, 1);
  list.unshift(selected);
  settings.worldClocks = list;
  saveSettings();
  renderWorldClockList();
  updateWorldClocks();
  flashHint(`${selected.label} set as primary clock`, 'success', 1600);
}

function removeWorldClock(index) {
  const list = [...getPinnedWorldClocks()];
  if (list.length <= 1) {
    flashHint('Keep at least one world clock', 'warning', 1800);
    return;
  }
  list.splice(index, 1);
  settings.worldClocks = list;
  saveSettings();
  renderWorldClockList();
  updateWorldClocks();
}

function renderWorldClockList() {
  if (!dom.worldClockList) return;
  const clocks = getPinnedWorldClocks();
  const now = new Date();
  dom.worldClockList.innerHTML = '';
  const frag = document.createDocumentFragment();

  clocks.forEach((clock, idx) => {
    const isPrimary = idx === 0;
    const row = el('div', `world-clock-row ${isPrimary ? 'is-primary' : ''}`);
    row.dataset.tz = clock.tz;
    row.title = isPrimary ? 'Displayed in top bar' : `Click to show ${clock.label} in top bar`;
    if (!isPrimary) {
      row.setAttribute('role', 'button');
      row.tabIndex = 0;
      row.addEventListener('click', (e) => {
        e.stopPropagation();
        setPrimaryWorldClock(idx);
      });
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          e.stopPropagation();
          setPrimaryWorldClock(idx);
        }
      });
    }

    const cityWrap = el('div', 'world-clock-city-wrap');
    cityWrap.append(
      el('span', 'world-clock-city', clock.label),
      el('span', 'world-clock-day', isPrimary ? `${getRelativeDayLabel(now, clock.tz)} · Primary` : getRelativeDayLabel(now, clock.tz))
    );

    const right = el('div', 'world-clock-right');
    const timeEl = el('span', 'world-clock-time', formatTimeForZone(now, clock.tz, settings.use24hClock));
    const removeBtn = el('button', 'world-clock-remove', '×');
    removeBtn.type = 'button';
    removeBtn.title = `Remove ${clock.label}`;
    removeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      removeWorldClock(idx);
    });

    right.append(timeEl, removeBtn);
    row.append(cityWrap, right);
    frag.appendChild(row);
  });

  dom.worldClockList.appendChild(frag);
}

function updateWorldClocks(now = new Date()) {
  if (!settings.showWorldClock || !dom.worldClockWidget) return;
  const clocks = getPinnedWorldClocks();
  if (clocks.length > 0 && dom.worldClockPrimary) {
    const first = clocks[0];
    dom.worldClockPrimary.textContent = `${first.label} ${formatTimeForZone(now, first.tz, settings.use24hClock)}`;
  }
  if (dom.worldClockList) {
    dom.worldClockList.querySelectorAll('.world-clock-row').forEach(row => {
      const tz = row.dataset.tz;
      if (!tz) return;
      const timeEl = row.querySelector('.world-clock-time');
      const dayEl = row.querySelector('.world-clock-day');
      if (timeEl) timeEl.textContent = formatTimeForZone(now, tz, settings.use24hClock);
      if (dayEl) {
        const label = getRelativeDayLabel(now, tz);
        dayEl.textContent = row.classList.contains('is-primary') ? `${label} · Primary` : label;
      }
    });
  }
}

// ══════════════════════════════════════════════════════════════════════
//  INLINE CONVERTER (UNITS, CURRENCY & TIMEZONE)
// ══════════════════════════════════════════════════════════════════════
const UNIT_GROUPS = {
  length: {
    mm: 0.001, cm: 0.01, m: 1, meter: 1, meters: 1, km: 1000,
    in: 0.0254, inch: 0.0254, inches: 0.0254,
    ft: 0.3048, foot: 0.3048, feet: 0.3048,
    yd: 0.9144, yard: 0.9144, yards: 0.9144,
    mi: 1609.344, mile: 1609.344, miles: 1609.344,
  },
  weight: {
    mg: 0.001, g: 1, gram: 1, grams: 1, kg: 1000, t: 1e6, tonne: 1e6,
    oz: 28.349523125, lb: 453.59237, lbs: 453.59237, pound: 453.59237, pounds: 453.59237,
  },
  data: {
    b: 1, byte: 1, bytes: 1,
    kb: 1024, mb: 1048576, gb: 1073741824, tb: 1099511627776, pb: 1125899906842624,
  },
  time: {
    ms: 0.001, s: 1, sec: 1, secs: 1, second: 1, seconds: 1,
    min: 60, mins: 60, minute: 60, minutes: 60,
    h: 3600, hr: 3600, hrs: 3600, hour: 3600, hours: 3600,
    d: 86400, day: 86400, days: 86400,
    wk: 604800, week: 604800, weeks: 604800,
  },
  speed: {
    mps: 1, kmh: 1 / 3.6, kph: 1 / 3.6, mph: 0.44704, kn: 0.514444, knot: 0.514444, knots: 0.514444,
  },
  volume: {
    ml: 1, l: 1000, liter: 1000, liters: 1000, litre: 1000, litres: 1000,
    cup: 236.5882365, cups: 236.5882365, floz: 29.57352956,
    gal: 3785.411784, gallon: 3785.411784, gallons: 3785.411784,
  },
  area: {
    sqm: 1, m2: 1, sqft: 0.09290304, ft2: 0.09290304,
    sqkm: 1e6, km2: 1e6, acre: 4046.8564224, acres: 4046.8564224,
    ha: 10000, hectare: 10000, hectares: 10000,
  },
};

const TEMP_ALIASES = {
  c: 'c', '°c': 'c', celsius: 'c',
  f: 'f', '°f': 'f', fahrenheit: 'f',
  k: 'k', kelvin: 'k',
};

const BASE_CURRENCY_RATES = {
  USD: 1, INR: 84.5, EUR: 0.92, GBP: 0.79, JPY: 154, CAD: 1.40,
  AUD: 1.54, SGD: 1.34, AED: 3.6725, CHF: 0.88, CNY: 7.24,
  KRW: 1395, BRL: 5.8, MXN: 20.3, SEK: 10.9, NOK: 11.0, NZD: 1.69, HKD: 7.78,
};

const CURRENCY_ALIASES = {
  usd: 'USD', dollar: 'USD', dollars: 'USD',
  inr: 'INR', rs: 'INR', rupee: 'INR', rupees: 'INR',
  eur: 'EUR', euro: 'EUR', euros: 'EUR',
  gbp: 'GBP', pound: 'GBP', pounds: 'GBP',
  jpy: 'JPY', yen: 'JPY',
  cad: 'CAD', aud: 'AUD', sgd: 'SGD', aed: 'AED', chf: 'CHF',
  cny: 'CNY', rmb: 'CNY', krw: 'KRW', brl: 'BRL', mxn: 'MXN',
  sek: 'SEK', nok: 'NOK', nzd: 'NZD', hkd: 'HKD',
};

let liveCurrencyRates = { ...BASE_CURRENCY_RATES };

async function initCurrencyRates() {
  const cached = safeGetJSON(STORAGE_KEYS.currencyCache, null);
  const maxAge = 12 * 60 * 60 * 1000; // 12h
  if (cached?.rates && cached.timestamp && (Date.now() - cached.timestamp < maxAge)) {
    liveCurrencyRates = { ...BASE_CURRENCY_RATES, ...cached.rates };
    return;
  }
  try {
    const resp = await fetch('https://open.er-api.com/v6/latest/USD');
    if (!resp.ok) return;
    const data = await resp.json();
    if (data?.rates) {
      liveCurrencyRates = { ...BASE_CURRENCY_RATES, ...data.rates };
      safeSetJSON(STORAGE_KEYS.currencyCache, { timestamp: Date.now(), rates: data.rates });
    }
  } catch {
    if (cached?.rates) liveCurrencyRates = { ...BASE_CURRENCY_RATES, ...cached.rates };
  }
}

function formatConvertedNumber(num, maxDecimals = 4) {
  if (!Number.isFinite(num)) return '';
  if (Math.abs(num) >= 1000) {
    return num.toLocaleString('en-US', { maximumFractionDigits: 2 });
  }
  return String(parseFloat(num.toFixed(maxDecimals)));
}

function getTimezoneOffsetMinutes(tz, date) {
  const utcDate = new Date(date.toLocaleString('en-US', { timeZone: 'UTC' }));
  const tzDate = new Date(date.toLocaleString('en-US', { timeZone: tz }));
  return (tzDate - utcDate) / 60000;
}

function evaluateInlineConversion(rawValue) {
  const trimmed = rawValue.trim();
  if (!trimmed) return null;

  // 1. Live time lookup: "time tokyo" or "time in est"
  const timeLookup = trimmed.match(/^time\s+(?:in\s+)?([a-zA-Z\s]+)$/i);
  if (timeLookup) {
    const zone = resolveTimezoneQuery(timeLookup[1]);
    if (zone) {
      const now = new Date();
      const timeStr = formatTimeForZone(now, zone.tz, settings.use24hClock);
      const dayLabel = getRelativeDayLabel(now, zone.tz);
      return {
        display: `${zone.label}: ${timeStr} (${dayLabel})`,
        copyValue: timeStr,
      };
    }
  }

  // 2. Timezone conversion: "3pm est to ist", "14:30 utc in tokyo"
  const tzConvert = trimmed.match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?\s+([a-zA-Z\s]+?)\s+(?:to|in)\s+([a-zA-Z\s]+)$/i);
  if (tzConvert) {
    const fromZone = resolveTimezoneQuery(tzConvert[4]);
    const toZone = resolveTimezoneQuery(tzConvert[5]);
    if (fromZone && toZone) {
      let hour = parseInt(tzConvert[1], 10);
      const minute = tzConvert[2] ? parseInt(tzConvert[2], 10) : 0;
      const meridiem = tzConvert[3]?.toLowerCase();
      if (hour >= 0 && hour <= 23 && minute >= 0 && minute <= 59) {
        if (meridiem === 'pm' && hour < 12) hour += 12;
        if (meridiem === 'am' && hour === 12) hour = 0;
        const now = new Date();
        const ref = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), hour, minute, 0));
        const fromOffset = getTimezoneOffsetMinutes(fromZone.tz, ref);
        const utcInstant = new Date(ref.getTime() - fromOffset * 60000);
        const converted = formatTimeForZone(utcInstant, toZone.tz, settings.use24hClock);
        return {
          display: `${converted} (${toZone.label})`,
          copyValue: converted,
        };
      }
    }
  }

  // 3. Units & Currency: "100 usd to inr", "5 km to mi", "72 f to c"
  const match = trimmed.match(/^(-?\d+(?:\.\d+)?)\s*([a-zA-Z°²]+)\s+(?:to|in|=)\s+([a-zA-Z°²]+)$/i);
  if (!match) return null;

  const amount = parseFloat(match[1]);
  const fromRaw = match[2].toLowerCase();
  const toRaw = match[3].toLowerCase();

  // Temperature
  const tempFrom = TEMP_ALIASES[fromRaw];
  const tempTo = TEMP_ALIASES[toRaw];
  if (tempFrom && tempTo) {
    let celsius = amount;
    if (tempFrom === 'f') celsius = (amount - 32) * (5 / 9);
    else if (tempFrom === 'k') celsius = amount - 273.15;

    let out = celsius;
    if (tempTo === 'f') out = celsius * 1.8 + 32;
    else if (tempTo === 'k') out = celsius + 273.15;

    const valStr = formatConvertedNumber(out, 2);
    const label = `${valStr}°${tempTo.toUpperCase()}`;
    return { display: label, copyValue: label };
  }

  // Currency (check when both match currencies so "pounds to kg" stays weight)
  const currFrom = CURRENCY_ALIASES[fromRaw];
  const currTo = CURRENCY_ALIASES[toRaw];
  if (currFrom && currTo && liveCurrencyRates[currFrom] && liveCurrencyRates[currTo]) {
    const usdVal = amount / liveCurrencyRates[currFrom];
    const converted = usdVal * liveCurrencyRates[currTo];
    const valStr = converted.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const label = `${valStr} ${currTo}`;
    return { display: label, copyValue: valStr.replace(/,/g, '') };
  }

  // Linear unit groups
  for (const units of Object.values(UNIT_GROUPS)) {
    if (units[fromRaw] !== undefined && units[toRaw] !== undefined) {
      const converted = (amount * units[fromRaw]) / units[toRaw];
      const valStr = formatConvertedNumber(converted, 4);
      const label = `${valStr} ${match[3]}`;
      return { display: label, copyValue: valStr.replace(/,/g, '') };
    }
  }

  return null;
}

// ══════════════════════════════════════════════════════════════════════
//  HABIT / STREAK TRACKER WIDGET
// ══════════════════════════════════════════════════════════════════════
function getLocalDateKey(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function calculateHabitStreak(dates) {
  const set = new Set(dates || []);
  let streak = 0;
  let offset = set.has(getLocalDateKey(0)) ? 0 : -1;
  while (set.has(getLocalDateKey(offset))) {
    streak++;
    offset--;
  }
  return streak;
}

function toggleHabitWidget() {
  if (!dom.habitPanel) return;
  const isVisible = !dom.habitPanel.classList.contains('visible');
  closeWidgetPanels(isVisible ? 'habit' : '');
  dom.habitPanel.classList.toggle('visible', isVisible);
  dom.habitToggle.classList.toggle('active', isVisible);
  if (isVisible) {
    renderHabits();
    dom.habitInput?.focus();
  }
}

function addHabit() {
  if (!dom.habitInput) return;
  const name = dom.habitInput.value.trim();
  if (!name) return;
  habits.push({ id: Date.now().toString(36), name, dates: [] });
  saveHabits();
  dom.habitInput.value = '';
  renderHabits();
}

function toggleHabitToday(index) {
  const habit = habits[index];
  if (!habit) return;
  const today = getLocalDateKey(0);
  const dates = new Set(habit.dates || []);
  if (dates.has(today)) dates.delete(today);
  else dates.add(today);
  habit.dates = Array.from(dates).sort();
  saveHabits();
  renderHabits();
}

function removeHabit(index) {
  habits.splice(index, 1);
  saveHabits();
  renderHabits();
}

function renderHabits() {
  if (!dom.habitList) return;
  const today = getLocalDateKey(0);
  const doneCount = habits.filter(h => (h.dates || []).includes(today)).length;
  const remainingHabits = habits.length - doneCount;
  if (dom.habitToggle) {
    if (remainingHabits > 0) {
      dom.habitToggle.setAttribute('data-badge', remainingHabits > 9 ? '9+' : String(remainingHabits));
    } else {
      dom.habitToggle.removeAttribute('data-badge');
    }
  }
  if (dom.habitProgress) {
    dom.habitProgress.textContent = `${doneCount}/${habits.length} today`;
  }

  dom.habitList.innerHTML = '';
  if (dom.habitEmpty) {
    dom.habitEmpty.style.display = habits.length === 0 ? 'block' : 'none';
  }
  if (habits.length === 0) return;

  const frag = document.createDocumentFragment();
  const last7Keys = Array.from({ length: 7 }, (_, i) => getLocalDateKey(i - 6));

  habits.forEach((habit, index) => {
    const dateSet = new Set(habit.dates || []);
    const doneToday = dateSet.has(today);
    const streak = calculateHabitStreak(habit.dates);

    const item = el('div', `habit-item ${doneToday ? 'done-today' : ''}`);
    const top = el('div', 'habit-item-top');

    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = doneToday;
    cb.setAttribute('aria-label', `Mark ${habit.name} complete for today`);
    cb.addEventListener('change', () => toggleHabitToday(index));

    const nameEl = el('span', 'habit-name', habit.name);
    const streakEl = el('span', 'habit-streak', `🔥 ${streak}d`);
    const removeBtn = el('button', 'habit-remove', '×');
    removeBtn.type = 'button';
    removeBtn.title = 'Delete habit';
    removeBtn.addEventListener('click', () => removeHabit(index));

    top.append(cb, nameEl, streakEl, removeBtn);

    const dots = el('div', 'habit-dots');
    last7Keys.forEach(key => {
      const dot = el('span', `habit-dot ${dateSet.has(key) ? 'filled' : ''}`);
      dot.title = key;
      dots.appendChild(dot);
    });

    item.append(top, dots);
    frag.appendChild(item);
  });

  dom.habitList.appendChild(frag);
}

// ══════════════════════════════════════════════════════════════════════
//  QUICK SNIPPETS & CLIPBOARD VAULT
// ══════════════════════════════════════════════════════════════════════
function toggleSnippetsWidget() {
  if (!dom.snippetsPanel) return;
  const isVisible = !dom.snippetsPanel.classList.contains('visible');
  closeWidgetPanels(isVisible ? 'snippets' : '');
  dom.snippetsPanel.classList.toggle('visible', isVisible);
  dom.snippetsToggle.classList.toggle('active', isVisible);
  if (isVisible) {
    renderSnippets();
    dom.snippetLabelInput?.focus();
  }
}

function addSnippet() {
  const label = dom.snippetLabelInput?.value.trim();
  const value = dom.snippetValueInput?.value.trim();
  if (!value) return;
  snippets.unshift({
    id: Date.now().toString(36),
    label: label || value.slice(0, 24),
    value,
  });
  saveSnippets();
  if (dom.snippetLabelInput) dom.snippetLabelInput.value = '';
  if (dom.snippetValueInput) dom.snippetValueInput.value = '';
  renderSnippets();
}

function copySnippet(snippet) {
  copyTextToClipboard(snippet.value, `Copied "${snippet.label}"`);
}

function removeSnippet(index) {
  snippets.splice(index, 1);
  saveSnippets();
  renderSnippets();
}

function renderSnippets() {
  if (!dom.snippetsList) return;
  const filter = dom.snippetsSearch?.value.trim().toLowerCase() || '';
  dom.snippetsList.innerHTML = '';

  const filtered = snippets
    .map((s, idx) => ({ ...s, _idx: idx }))
    .filter(s => !filter || `${s.label} ${s.value}`.toLowerCase().includes(filter));

  if (dom.snippetsEmpty) {
    dom.snippetsEmpty.style.display = filtered.length === 0 ? 'block' : 'none';
    dom.snippetsEmpty.textContent = snippets.length === 0
      ? 'No snippets yet. Save text for 1-click copy.'
      : 'No matching snippets.';
  }

  if (filtered.length === 0) return;

  const frag = document.createDocumentFragment();
  filtered.forEach(snippet => {
    const row = el('div', 'snippet-item');
    row.title = `Click to copy: ${snippet.value}`;
    row.addEventListener('click', () => copySnippet(snippet));

    const info = el('div', 'snippet-info');
    info.append(
      el('span', 'snippet-label', snippet.label),
      el('span', 'snippet-preview', snippet.value)
    );

    const badge = el('span', 'snippet-copy-badge', 'Copy');
    const del = el('button', 'snippet-remove', '×');
    del.type = 'button';
    del.title = 'Delete snippet';
    del.addEventListener('click', (e) => {
      e.stopPropagation();
      removeSnippet(snippet._idx);
    });

    row.append(info, badge, del);
    frag.appendChild(row);
  });

  dom.snippetsList.appendChild(frag);
}

// ══════════════════════════════════════════════════════════════════════
//  AMBIENT SOUND MIXER (WEB AUDIO API)
// ══════════════════════════════════════════════════════════════════════
function saveAmbientState() {
  safeSetJSON(STORAGE_KEYS.ambient, ambientState);
}

function initAmbientMixer() {
  const saved = safeGetObject(STORAGE_KEYS.ambient, null);
  if (saved) {
    ambientState = {
      activeTrack: saved.activeTrack || null,
      volume: Number.isFinite(Number(saved.volume)) ? Number(saved.volume) : 40,
      autoPlay: Boolean(saved.autoPlay),
    };
  }
  if (dom.ambientVolume) dom.ambientVolume.value = String(ambientState.volume);
  if (dom.ambientAutoPlay) dom.ambientAutoPlay.checked = ambientState.autoPlay;
  syncAmbientButtonsUI();
}

function syncAmbientButtonsUI() {
  if (!dom.ambientTracks) return;
  dom.ambientTracks.querySelectorAll('.ambient-track-btn').forEach(btn => {
    const isThisActive = ambientPlaying && ambientState.activeTrack === btn.dataset.track;
    btn.classList.toggle('active', isThisActive);
  });
}

function ensureAmbientAudioContext() {
  if (!ambientCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    ambientCtx = new AudioCtx();
    ambientMasterGain = ambientCtx.createGain();
    ambientMasterGain.connect(ambientCtx.destination);
    applyAmbientVolume();
  }
  if (ambientCtx.state === 'suspended') {
    ambientCtx.resume().catch(() => {});
  }
}

function applyAmbientVolume() {
  if (!ambientMasterGain || !ambientCtx) return;
  const vol = Math.max(0, Math.min(1, (ambientState.volume || 0) / 100));
  ambientMasterGain.gain.setTargetAtTime(vol * 0.45, ambientCtx.currentTime, 0.05);
}

function createNoiseBuffer(ctx, type) {
  const bufferSize = ctx.sampleRate * 4;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  if (type === 'brown') {
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.02 * white) / 1.02;
      data[i] = lastOut * 3.5;
    }
  } else {
    // Pink noise approximation for gentle rain
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
      b6 = white * 0.115926;
    }
  }
  return buffer;
}

function stopAmbientAudio() {
  ambientActiveNodes.forEach(node => {
    try { if (node.stop) node.stop(); } catch {}
    try { node.disconnect(); } catch {}
  });
  ambientActiveNodes = [];
  ambientPlaying = false;
  syncAmbientButtonsUI();
}

function startAmbientTrack(track) {
  stopAmbientAudio();
  try {
    ensureAmbientAudioContext();
    applyAmbientVolume();

    if (track === 'rain' || track === 'brown') {
      const src = ambientCtx.createBufferSource();
      src.buffer = createNoiseBuffer(ambientCtx, track === 'brown' ? 'brown' : 'pink');
      src.loop = true;

      const filter = ambientCtx.createBiquadFilter();
      if (track === 'brown') {
        filter.type = 'lowpass';
        filter.frequency.value = 320;
      } else {
        filter.type = 'bandpass';
        filter.frequency.value = 1100;
        filter.Q.value = 0.55;
      }

      src.connect(filter);
      filter.connect(ambientMasterGain);
      src.start();
      ambientActiveNodes.push(src, filter);
    } else if (track === 'drone') {
      const filter = ambientCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 420;
      filter.connect(ambientMasterGain);
      ambientActiveNodes.push(filter);

      // Warm Cmaj9 pad (C3, G3, D4, E4)
      [130.81, 196.00, 293.66, 329.63].forEach((freq, idx) => {
        const osc = ambientCtx.createOscillator();
        const gain = ambientCtx.createGain();
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.value = freq;
        gain.gain.value = 0.16 / (idx + 1);
        osc.connect(gain);
        gain.connect(filter);
        osc.start();
        ambientActiveNodes.push(osc, gain);
      });
    }

    ambientState.activeTrack = track;
    ambientPlaying = true;
    saveAmbientState();
    syncAmbientButtonsUI();
  } catch (err) {
    console.error('Ambient audio error:', err);
    stopAmbientAudio();
  }
}

function toggleAmbientTrack(track) {
  if (ambientPlaying && ambientState.activeTrack === track) {
    stopAmbientAudio();
    ambientState.activeTrack = null;
    saveAmbientState();
    syncAmbientButtonsUI();
  } else {
    startAmbientTrack(track);
  }
}

// ══════════════════════════════════════════════════════════════════════
//  START
// ══════════════════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', init);
