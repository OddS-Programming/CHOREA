const ROW_HEIGHT = 64;

const state = {
  tracks: [],
  total: 0,
  sort: "artist",
  query: "",
  view: "home",
  currentId: null,
  queue: [],
  queueIndex: -1,
  history: [],
  shuffle: false,
  repeat: "off",
  folders: [],
  scanTimer: null,
  editing: null,
  editCover: { action: "keep", dataUrl: null },
  albumCover: null,
  lyrics: null,
  lyricLines: [],
  lyricIndex: -1,
  followPauseUntil: 0,
  lyricsVisible: true,
  autoLyrics: true,
  accent: "green",
  accentCustom: "",
  base: "blue",
  onlineResults: [],
  onlineQuery: "",
  onlineSearched: false,
  onlineError: "",
  onlineFolder: "",
  onlineJobs: new Map(),
  onlineTimer: null,
  home: null,
  homeTracks: [],
  resume: { track: 0, position: 0 },
  lastResumeSave: 0,
  lyricsSearchSeq: 0,
  hiddenClips: new Set(),
  lyricsSkipped: new Set(),
  askResolve: null,
  askMode: "text",
  collection: null,
  folderStack: [],
  selection: new Set(),
  lastSelected: null,
  editTracks: [],
  editBaseline: {},
  loading: true,
};

const el = {
  view: document.getElementById("view"),
  crumbs: document.getElementById("crumbs"),
  search: document.getElementById("search"),
  sort: document.getElementById("sort"),
  nav: document.getElementById("nav"),
  audio: document.getElementById("audio"),
  play: document.getElementById("play"),
  prev: document.getElementById("prev"),
  next: document.getElementById("next"),
  shuffle: document.getElementById("shuffle"),
  repeat: document.getElementById("repeat"),
  seek: document.getElementById("seek"),
  elapsed: document.getElementById("elapsed"),
  duration: document.getElementById("duration"),
  volume: document.getElementById("volume"),
  mute: document.getElementById("mute"),
  nowCover: document.getElementById("now-cover"),
  nowTitle: document.getElementById("now-title"),
  nowArtist: document.getElementById("now-artist"),
  now: document.getElementById("now"),
  nowplaying: document.getElementById("nowplaying"),
  npBackdrop: document.getElementById("np-backdrop"),
  npBackdropB: document.getElementById("np-backdrop-b"),
  npExit: document.getElementById("np-exit-zone"),
  npCover: document.getElementById("np-cover"),
  npVideo: document.getElementById("np-video"),
  npMore: document.getElementById("np-more"),
  npTitle: document.getElementById("np-title"),
  npArtist: document.getElementById("np-artist"),
  npAlbum: document.getElementById("np-album"),
  npClose: document.getElementById("np-close"),
  npPlay: document.getElementById("np-play"),
  npPrev: document.getElementById("np-prev"),
  npNext: document.getElementById("np-next"),
  npShuffle: document.getElementById("np-shuffle"),
  npRepeat: document.getElementById("np-repeat"),
  npSeek: document.getElementById("np-seek"),
  npElapsed: document.getElementById("np-elapsed"),
  npDuration: document.getElementById("np-duration"),
  npMute: document.getElementById("np-mute"),
  npVolume: document.getElementById("np-volume"),
  npLyrics: document.getElementById("np-lyrics"),
  npBody: document.getElementById("np-body"),
  queueToggle: document.getElementById("queue-toggle"),
  queuePanel: document.getElementById("queue-panel"),
  queueList: document.getElementById("queue-list"),
  queueCount: document.getElementById("queue-count"),
  queueClose: document.getElementById("queue-close"),
  npLeft: document.querySelector(".np-left"),
  npRight: document.querySelector(".np-right"),
  lyricsModal: document.getElementById("lyrics-modal"),
  lyricsForm: document.getElementById("lyrics-form"),
  lyricsText: document.getElementById("lyrics-text"),
  lyricsFormat: document.getElementById("lyrics-format"),
  lyricsFile: document.getElementById("lyrics-file"),
  lyricsClose: document.getElementById("lyrics-close"),
  lyricsCancel: document.getElementById("lyrics-cancel"),
  lyricsClear: document.getElementById("lyrics-clear"),
  lyricsFind: document.getElementById("lyrics-find"),
  lyricsSearchOpen: document.getElementById("lyrics-search-open"),
  lyricsSearchModal: document.getElementById("lyrics-search-modal"),
  lyricsSearchClose: document.getElementById("lyrics-search-close"),
  lyricsSearchInput: document.getElementById("lyrics-search-input"),
  lyricsSearchResults: document.getElementById("lyrics-search-results"),
  miniPlayer: document.getElementById("mini-player"),
  miniToggle: document.getElementById("mini-toggle"),
  miniExpand: document.getElementById("mini-expand"),
  miniCover: document.getElementById("mini-cover"),
  miniTitle: document.getElementById("mini-title"),
  miniArtist: document.getElementById("mini-artist"),
  miniPlay: document.getElementById("mini-play"),
  miniPrev: document.getElementById("mini-prev"),
  miniNext: document.getElementById("mini-next"),
  miniSeek: document.getElementById("mini-seek"),
  miniElapsed: document.getElementById("mini-elapsed"),
  miniDuration: document.getElementById("mini-duration"),
  editCurrent: document.getElementById("edit-current"),
  editModal: document.getElementById("edit-modal"),
  editForm: document.getElementById("edit-form"),
  editFields: document.getElementById("edit-fields"),
  editFile: document.getElementById("edit-file"),
  editClose: document.getElementById("edit-close"),
  editCancel: document.getElementById("edit-cancel"),
  editSave: document.getElementById("edit-save"),
  editRestore: document.getElementById("edit-restore"),
  backupsModal: document.getElementById("backups-modal"),
  backupsList: document.getElementById("backups-list"),
  backupsOpen: document.getElementById("setting-backup-open"),
  backupsClose: document.getElementById("backups-close"),
  backupsDone: document.getElementById("backups-done"),
  editCoverPreview: document.getElementById("edit-cover-preview"),
  editCoverPick: document.getElementById("edit-cover-pick"),
  editCoverRemove: document.getElementById("edit-cover-remove"),
  editCoverFile: document.getElementById("edit-cover-file"),
  editCoverHint: document.getElementById("edit-cover-hint"),
  editCoverFind: document.getElementById("edit-cover-find"),
  editCoverResults: document.getElementById("edit-cover-results"),
  coverModal: document.getElementById("cover-modal"),
  coverAlbum: document.getElementById("cover-album"),
  coverPreview: document.getElementById("cover-preview"),
  coverPick: document.getElementById("cover-pick"),
  coverFind: document.getElementById("cover-find"),
  coverRemove: document.getElementById("cover-remove"),
  coverFile: document.getElementById("cover-file"),
  coverHint: document.getElementById("cover-hint"),
  settingsModal: document.getElementById("settings-modal"),
  openSettings: document.getElementById("open-settings"),
  settingsClose: document.getElementById("settings-close"),
  settingAutoLyrics: document.getElementById("setting-autolyrics"),
  settingGenius: document.getElementById("setting-genius"),
  settingGeniusSave: document.getElementById("setting-genius-save"),
  geniusHint: document.getElementById("genius-hint"),
  cacheHint: document.getElementById("cache-hint"),
  settingCacheClear: document.getElementById("setting-cache-clear"),
  lyricsCacheHint: document.getElementById("lyrics-cache-hint"),
  settingLyricsClear: document.getElementById("setting-lyrics-clear"),
  backupHint: document.getElementById("backup-hint"),
  settingBackupClear: document.getElementById("setting-backup-clear"),
  updateHint: document.getElementById("update-hint"),
  settingUpdate: document.getElementById("setting-update"),
  duplicates: document.getElementById("duplicates"),
  dropOverlay: document.getElementById("drop-overlay"),
  dataHint: document.getElementById("data-hint"),
  settingDataOpen: document.getElementById("setting-data-open"),
  settingVersion: document.getElementById("setting-version"),
  settingsDone: document.getElementById("settings-done"),
  accentChoices: document.getElementById("accent-choices"),
  accentPicker: document.getElementById("accent-picker"),
  accentWheel: document.getElementById("accent-wheel"),
  accentHandle: document.getElementById("accent-wheel-handle"),
  accentValue: document.getElementById("accent-value"),
  accentHex: document.getElementById("accent-hex"),
  accentPreview: document.getElementById("accent-preview"),
  accentCustomSwatch: document.getElementById("accent-custom-swatch"),
  baseChoices: document.getElementById("base-choices"),
  coverResults: document.getElementById("cover-results"),
  coverSave: document.getElementById("cover-save"),
  coverCancel: document.getElementById("cover-cancel"),
  coverClose: document.getElementById("cover-close"),
  editCoverAlbum: document.getElementById("edit-cover-album"),
  editMultiHint: document.getElementById("edit-multi-hint"),
  askModal: document.getElementById("ask-modal"),
  askTitle: document.getElementById("ask-title"),
  askText: document.getElementById("ask-text"),
  askInput: document.getElementById("ask-input"),
  askOk: document.getElementById("ask-ok"),
  askCancel: document.getElementById("ask-cancel"),
  selectionBar: document.getElementById("selection-bar"),
  selectionCount: document.getElementById("selection-count"),
  selectionEdit: document.getElementById("selection-edit"),
  selectionPlay: document.getElementById("selection-play"),
  selectionClear: document.getElementById("selection-clear"),
  selectionDelete: document.getElementById("selection-delete"),
  uploadFiles: document.getElementById("upload-files"),
  spectrum: document.getElementById("spectrum"),
  toast: document.getElementById("toast"),
  scanHint: document.getElementById("scan-hint"),
};

let toastTimer = null;
let audioContext = null;
let analyser = null;
let spectrumFrame = null;
let listBody = null;
let rowsEl = null;
let backdropLayer = null;

function setBackdrop(track) {
  const next = backdropLayer === el.npBackdrop ? el.npBackdropB : el.npBackdrop;
  if (track.cover_hash) {
    next.classList.remove("plain");
    next.style.backgroundImage = `url("${API.thumb(track.cover_hash, 320)}")`;
  } else {
    next.style.backgroundImage = "";
    next.classList.add("plain");
  }
  next.classList.add("visible");
  if (backdropLayer) backdropLayer.classList.remove("visible");
  backdropLayer = next;
}

const ICONS = {
  play: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
  pause: '<svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zm6 0h4v14h-4z"/></svg>',
  prev: '<svg viewBox="0 0 24 24"><path d="M6 5h2v14H6zm2 7 12-7v14z"/></svg>',
  next: '<svg viewBox="0 0 24 24"><path d="M16 5h2v14h-2zM4 5l12 7-12 7z"/></svg>',
  shuffle: '<svg viewBox="0 0 24 24"><path d="M17 3l4 4-4 4V8h-2.2c-1 0-1.6.4-2.3 1.4l-1.1 1.6-1.3-1.8C9.3 8.1 8.4 7.5 7.2 7.5H3v2h4.2c.5 0 .9.2 1.4.8l1.6 2.2-1.7 2.4c-.4.6-.8.8-1.3.8H3v2h4.2c1.2 0 2.1-.6 2.9-1.7l1.3-1.8 1.1 1.6c.7 1 1.3 1.4 2.3 1.4H17v3l4-4-4-4v3h-1.9c-.5 0-.9-.2-1.4-.9l-1.5-2.1 1.6-2.3c.4-.6.8-.8 1.3-.8H17z"/></svg>',
  repeat: '<svg viewBox="0 0 24 24"><path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/></svg>',
  "repeat-one": '<svg viewBox="0 0 24 24"><path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/><path d="M11 15h1.6v-4H11l-.9.9v.9h.9z"/></svg>',
  queue: '<svg viewBox="0 0 24 24"><path d="M4 6h11v2H4zm0 5h11v2H4zm0 5h7v2H4zm12-4v7l5-3.5z"/></svg>',
  more: '<svg viewBox="0 0 24 24"><path d="M6 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm6 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm6 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"/></svg>',
  film: '<svg viewBox="0 0 24 24"><path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm0 2v2h2V6H4zm0 4v2h2v-2H4zm0 4v2h2v-2H4zm16-8h-2v2h2V6zm0 4h-2v2h2v-2zm0 4h-2v2h2v-2zM8 6v12h8V6H8z"/></svg>',
  "film-off": '<svg viewBox="0 0 24 24"><path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm0 2v2h2V6H4zm0 4v2h2v-2H4zm0 4v2h2v-2H4zm16-8h-2v2h2V6zm0 4h-2v2h2v-2zm0 4h-2v2h2v-2zM8 6v12h8V6H8z"/><path d="M3.3 2.3l18.4 18.4-1.4 1.4L1.9 3.7z"/></svg>',
  edit: '<svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.8 9.94l-3.75-3.75L3 17.25zM20.7 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>',
  mini: '<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="M4 5h16v14H4V5zm2 2v10h12V7H6z"/></svg>',
  expand: '<svg viewBox="0 0 24 24"><path d="M4 4h6v2H6v4H4V4zm10 0h6v6h-2V6h-4V4zM4 14h2v4h4v2H4v-6zm14 0h2v6h-6v-2h4v-4z"/></svg>',
  volume: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z"/></svg>',
  mute: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4zm12.6 3 2.4 2.4-1.4 1.4L15.2 13l-2.4 2.4-1.4-1.4L13.8 12l-2.4-2.4 1.4-1.4L15.2 11l2.4-2.4 1.4 1.4z"/></svg>',
  lyrics: '<svg viewBox="0 0 24 24"><path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h10v2H4z"/></svg>',
  eye: '<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 5c5 0 9.3 3 11 7-1.7 4-6 7-11 7S2.7 16 1 12c1.7-4 6-7 11-7zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm0-2a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/></svg>',
  "eye-off": '<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 5c5 0 9.3 3 11 7a13 13 0 0 1-3.1 4.1l-1.5-1.5A10.9 10.9 0 0 0 20.6 12C19 9.2 15.7 7 12 7c-.7 0-1.4.1-2 .2L8.4 5.6C9.5 5.2 10.7 5 12 5zm0 14c-5 0-9.3-3-11-7a13 13 0 0 1 3.1-4.1l1.5 1.5A10.9 10.9 0 0 0 3.4 12C5 14.8 8.3 17 12 17c.7 0 1.4-.1 2-.2l1.6 1.6c-1.1.4-2.3.6-3.6.6zM3.3 3.3l17.4 17.4-1.4 1.4L1.9 4.7z"/></svg>',
};

function setIcon(button, name) {
  if (button) button.innerHTML = ICONS[name] || "";
}

for (const [id, name] of Object.entries({
  shuffle: "shuffle", prev: "prev", play: "play", next: "next", repeat: "repeat",
  mute: "volume", "np-shuffle": "shuffle", "np-prev": "prev", "np-play": "play",
  "np-next": "next", "np-repeat": "repeat", "np-mute": "volume", "np-more": "more",
  "queue-toggle": "queue", "mini-toggle": "mini", "mini-prev": "prev",
  "mini-play": "play", "mini-next": "next", "mini-expand": "expand",
})) {
  setIcon(document.getElementById(id), name);
}

/* ------------------------------------------------------------------ utils */
function formatBytes(bytes) {
  const value = Number(bytes) || 0;
  if (value <= 0) return "0 Б";
  const units = ["Б", "КБ", "МБ", "ГБ"];
  let size = value;
  let index = 0;
  while (size >= 1024 && index < units.length - 1) {
    size /= 1024;
    index += 1;
  }
  return `${size >= 10 || index === 0 ? Math.round(size) : size.toFixed(1)} ${units[index]}`;
}

function formatTime(seconds) {
  if (!seconds || Number.isNaN(seconds)) return "0:00";
  const total = Math.max(0, Math.round(seconds));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]);
}

function coverMarkup(track, size = 64) {
  if (track.cover_hash) {
    return `<img loading="lazy" src="${API.thumb(track.cover_hash, size)}" alt="">`;
  }
  return `<span class="vinyl"></span>`;
}

function toast(message) {
  el.toast.textContent = message;
  el.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.toast.hidden = true; }, 2600);
}

/* ------------------------------------------------------------------- list */
function rowMarkup(track, selected = false, attrs = "") {
  const playing = track.id === state.currentId ? " playing" : "";
  const chosen = selected ? " selected" : "";
  return `
    <div class="row${playing}${chosen}" data-id="${track.id}" ${attrs}>
      <div class="row-cover">${coverMarkup(track)}</div>
      <div class="row-main">
        <div class="row-title">${escapeHtml(track.title || "Без названия")}</div>
        <div class="row-artist">${escapeHtml(track.artist || "Неизвестный")}</div>
      </div>
      <div class="row-album">${escapeHtml(track.album || "")}</div>
      <div class="row-time">
        <button class="row-add" data-add="${track.id}" title="Добавить в плейлист">＋</button>
        <button class="row-edit" data-edit="${track.id}" title="Изменить метаданные">✎</button>
        <span>${formatTime(track.duration)}</span>
        <button class="row-remove row-track-remove" data-delete="${track.id}" title="Удалить трек в корзину">✕</button>
      </div>
    </div>`;
}

function renderRows() {
  if (!listBody || !rowsEl) return;
  const scrollTop = listBody.scrollTop;
  const height = listBody.clientHeight || 600;
  const start = Math.max(0, Math.floor(scrollTop / ROW_HEIGHT) - 6);
  const end = Math.min(state.tracks.length, Math.ceil((scrollTop + height) / ROW_HEIGHT) + 6);
  rowsEl.style.transform = `translateY(${start * ROW_HEIGHT}px)`;
  rowsEl.innerHTML = state.tracks.slice(start, end).map((track) => rowMarkup(track, false)).join("");
}

function renderLibrary() {
  if (state.loading) {
    el.view.innerHTML = `
      <div class="empty">
        <div>
          <h2>Загружаю библиотеку…</h2>
          <p>Читаю индекс папок и обложки.</p>
        </div>
      </div>`;
    listBody = rowsEl = null;
    return;
  }
  if (!state.tracks.length) {
    el.view.innerHTML = `
      <div class="empty">
        <div>
          <h2>Библиотека пуста</h2>
          <p>Добавьте папку с музыкой — χορεία просканирует её и покажет треки.</p>
        </div>
      </div>`;
    listBody = rowsEl = null;
    return;
  }
  el.view.innerHTML = `
    <div class="list">
      <div class="list-head">
        <span></span><span>Название</span><span>Альбом</span><span>Время</span>
      </div>
      <div class="list-body" id="list-body">
        <div class="list-body-height" id="list-height"></div>
        <div class="rows" id="rows"></div>
      </div>
    </div>`;
  listBody = document.getElementById("list-body");
  rowsEl = document.getElementById("rows");
  document.getElementById("list-height").style.height = `${state.tracks.length * ROW_HEIGHT}px`;
  rowsEl.style.position = "absolute";
  rowsEl.style.left = "0";
  rowsEl.style.right = "0";
  rowsEl.style.top = "0";
  listBody.addEventListener("scroll", renderRows, { passive: true });
  renderRows();
}

/* ------------------------------------------------------------------ data */
async function loadTracks() {
  try {
    const payload = await API.get("tracks", {
      sort: state.sort, q: state.query, limit: 1000, offset: 0,
    });
    state.tracks = payload.tracks;
    state.total = payload.total;
    state.loading = false;
    if (state.queue.length) {
      const known = new Set(state.tracks.map((track) => track.id));
      const filtered = state.queue.filter((id) => known.has(id));
      if (filtered.length !== state.queue.length) {
        state.queue = filtered;
        if (state.currentId) state.queueIndex = state.queue.indexOf(state.currentId);
        scheduleQueueRender();
      }
    }
    if (state.view === "library") renderLibrary();
    updatePlayingMark();
  } catch (error) {
    state.loading = false;
    toast(`Не удалось загрузить треки: ${error.message}`);
  }
}

function updatePlayingMark() {
  if (!rowsEl) return;
  rowsEl.querySelectorAll(".row").forEach((row) => {
    row.classList.toggle("playing", Number(row.dataset.id) === state.currentId);
  });
}

/* ----------------------------------------------------------------- player */
function trackById(id) {
  return (
    state.tracks.find((track) => track.id === id) ||
    (state.collection ? state.collection.tracks.find((track) => track.id === id) : null) ||
    (state.homeTracks || []).find((track) => track.id === id) ||
    null
  );
}

function setQueueFromList() {
  state.queue = state.tracks.map((track) => track.id);
  state.queueIndex = state.queue.indexOf(state.currentId);
}

function playTrack(id, record = true) {
  const track = trackById(id);
  if (!track) return;
  if (!state.queue.length || !state.queue.includes(id)) {
    setQueueFromList();
    state.history = [];
  }
  if (record && state.currentId && state.currentId !== id) {
    saveResume(true);
    state.history.push(state.currentId);
    if (state.history.length > 100) state.history.shift();
  }
  state.queueIndex = state.queue.indexOf(id);
  state.currentId = id;
  el.audio.src = API.media(id);
  // Build the WebAudio graph once, before the first sound, so opening the
  // full-screen view later never reroutes the element and never causes a gap.
  ensureAudioGraph();
  if (audioContext?.state === "suspended") audioContext.resume().catch(() => {});
  el.audio.play().catch(() => {});
  updateNow(track);
  loadLyrics(id);
  updatePlayingMark();
  scheduleQueueRender();
  persistQueue();
  if (window.pywebview?.api?.played) window.pywebview.api.played(id).catch(() => {});
}

function updateNow(track) {
  state.nowSnapshot = [track.title, track.artist, track.album, track.cover_hash, track.video_url].join("\u0000");
  el.nowTitle.textContent = track.title || "Без названия";
  el.nowArtist.textContent = track.artist || "";
  el.npTitle.textContent = track.title || "";
  el.npArtist.textContent = track.artist || "";
  el.npAlbum.textContent = track.album || "";
  setCover(el.nowCover, track, 320);
  setCover(el.npCover, track, 640);
  setBackdrop(track);
  if (!el.nowplaying.hidden) setNowVideo(track);
  document.title = `${track.title || "χορεία"} — χορεία`;
  syncTransport();
  if ("mediaSession" in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: track.title || "",
      artist: track.artist || "",
      album: track.album || "",
      artwork: track.cover_hash ? [{ src: API.thumb(track.cover_hash, 640), sizes: "640x640", type: "image/jpeg" }] : [],
    });
  }
  updateMini(track);
}

function setCover(container, track, size) {
  container.innerHTML = coverMarkup(track, size);
  const image = container.querySelector("img");
  if (!image) return;
  image.classList.add("cover-fade");
  const show = () => image.classList.add("cover-in");
  if (image.complete && image.naturalWidth) show();
  else image.addEventListener("load", show, { once: true });
}

function nextTrack(step = 1) {
  if (!state.queue.length) return;
  if (state.repeat === "one" && step === 1) {
    el.audio.currentTime = 0;
    el.audio.play().catch(() => {});
    return;
  }

  if (state.shuffle) {
    if (step < 0) {
      const previous = state.history.pop();
      if (previous !== undefined) {
        playTrack(previous, false);
        return;
      }
    } else {
      const candidates = state.queue.filter(
        (id) => id !== state.currentId && !state.history.slice(-5).includes(id)
      );
      const pool = candidates.length
        ? candidates
        : state.queue.filter((id) => id !== state.currentId);
      const source = pool.length ? pool : state.queue;
      playTrack(source[Math.floor(Math.random() * source.length)]);
      return;
    }
  }

  let index = state.queueIndex + step;
  if (index >= state.queue.length) {
    if (state.repeat === "all") index = 0;
    else { el.audio.pause(); return; }
  }
  if (index < 0) {
    if (state.repeat === "all") index = state.queue.length - 1;
    else index = 0;
  }
  playTrack(state.queue[index]);
}

function togglePlay() {
  if (!state.currentId) {
    if (state.tracks.length) playTrack(state.tracks[0].id);
    return;
  }
  if (el.audio.paused) el.audio.play().catch(() => {});
  else el.audio.pause();
}

function syncPlayIcon() {
  syncTransport();
}

function syncTransport() {
  const playing = !el.audio.paused && Boolean(state.currentId);
  if ("mediaSession" in navigator) navigator.mediaSession.playbackState = playing ? "playing" : "paused";
  setIcon(el.play, playing ? "pause" : "play");
  setIcon(el.npPlay, playing ? "pause" : "play");
  setIcon(el.miniPlay, playing ? "pause" : "play");

  for (const button of [el.shuffle, el.npShuffle]) button.classList.toggle("on", state.shuffle);
  for (const button of [el.repeat, el.npRepeat]) {
    button.classList.toggle("on", state.repeat !== "off");
    setIcon(button, state.repeat === "one" ? "repeat-one" : "repeat");
  }

  const duration = el.audio.duration || 0;
  const ratio = duration ? el.audio.currentTime / duration : 0;
  const pairs = [
    [el.seek, el.elapsed, el.duration],
    [el.npSeek, el.npElapsed, el.npDuration],
    [el.miniSeek, el.miniElapsed, el.miniDuration],
  ];
  for (const [seek, elapsed, total] of pairs) {
    seek.value = String(Math.round(ratio * 1000));
    seek.style.background = `linear-gradient(90deg, var(--accent) ${ratio * 100}%, var(--surface-3) 0)`;
    elapsed.textContent = formatTime(el.audio.currentTime);
    total.textContent = formatTime(duration);
  }

  el.npVolume.value = String(Math.round(el.audio.volume * 100));
  const muted = el.audio.muted;
  setIcon(el.mute, muted ? "mute" : "volume");
  setIcon(el.npMute, muted ? "mute" : "volume");
  if (!el.audio.paused) saveResume();
  syncLyric();
}

/* ------------------------------------------------------------- mini player */
function updateMini(track) {
  if (!el.miniPlayer) return;
  const current = track || null;
  el.miniTitle.textContent = current ? current.title || "Без названия" : "Ничего не играет";
  el.miniArtist.textContent = current
    ? [current.artist, current.album].filter(Boolean).join(" · ") || "Неизвестный исполнитель"
    : "";
  if (current) setCover(el.miniCover, current, 160);
  else el.miniCover.innerHTML = "";
}

async function setMiniMode(enabled) {
  if (enabled === document.body.classList.contains("mini")) return;
  try {
    await API.post("window/mini", { enabled });
  } catch (error) {
    toast("Не удалось переключить окно");
    return;
  }
  document.body.classList.toggle("mini", enabled);
  el.miniPlayer.hidden = !enabled;
  if (enabled) {
    if (!el.nowplaying.hidden) closeNowPlaying();
    updateMini(state.currentId ? trackById(state.currentId) : null);
    syncTransport();
  }
}

/* ------------------------------------------------------------- now playing */
function openNowPlaying() {
  if (!state.currentId) return;
  el.nowplaying.hidden = false;
  document.body.classList.add("np-open");
  setNowVideo(trackById(state.currentId));
  startSpectrum();
  requestAnimationFrame(() => {
    if (state.lyricIndex >= 0) scrollToLine(state.lyricIndex, false);
  });
}

function closeNowPlaying() {
  el.nowplaying.hidden = true;
  document.body.classList.remove("np-open");
  stopSpectrum();
  if (el.npVideo) {
    el.npVideo.hidden = true;
    el.npVideo.innerHTML = "";
  }
  el.nowplaying.classList.remove("has-video");
}

function saveHiddenClips() {
  savePreference("ui.hiddenClips", JSON.stringify([...state.hiddenClips]));
}

function toggleCurrentClip() {
  const id = state.currentId;
  const track = id ? trackById(id) : null;
  if (!id || !track) return;
  if (!track.video_url) {
    setVideoFromPrompt();
    return;
  }
  if (state.hiddenClips.has(id)) state.hiddenClips.delete(id);
  else state.hiddenClips.add(id);
  saveHiddenClips();
  setNowVideo(track);
  toast(state.hiddenClips.has(id) ? "Клип выключен" : "Клип включён");
}

function openNowMenu(anchor) {
  closeMenu();
  const track = trackById(state.currentId);
  const hasLyrics = lyricsHaveText();
  const hasVideo = Boolean(track && track.video_url);
  const hidden = Boolean(track && state.hiddenClips.has(track.id));
  const items = [
    {
      action: "lyrics",
      icon: state.lyricsVisible ? "eye" : "eye-off",
      title: state.lyricsVisible ? "Скрыть текст" : "Показать текст",
      disabled: !hasLyrics,
    },
    { action: "lyrics-edit", icon: "lyrics", title: "Текст песни" },
    {
      action: "video",
      icon: hidden ? "film-off" : "film",
      title: hasVideo ? (hidden ? "Включить клип" : "Выключить клип") : "Привязать клип",
    },
    { action: "queue", icon: "queue", title: "Очередь" },
    { action: "metadata", icon: "edit", title: "Изменить метаданные" },
  ];
  const menu = document.createElement("div");
  menu.className = "menu np-menu";
  menu.innerHTML = items
    .map(
      (item, index) =>
        `<button data-now="${item.action}" title="${escapeHtml(item.title)}" style="--i:${index}" ${item.disabled ? "disabled" : ""}>${ICONS[item.icon] || ""}</button>`
    )
    .join("");
  const rect = anchor.getBoundingClientRect();
  menu.style.left = "0px";
  menu.style.bottom = `${window.innerHeight - rect.top + 8}px`;
  document.body.appendChild(menu);
  const width = menu.offsetWidth || 240;
  menu.style.left = `${Math.min(window.innerWidth - width - 12, Math.max(12, rect.left + rect.width / 2 - width / 2))}px`;
  menu.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-now]");
    if (!button || button.disabled) return;
    const action = button.dataset.now;
    closeMenu();
    if (action === "lyrics") toggleLyrics();
    else if (action === "lyrics-edit") openLyricsEditor();
    else if (action === "video") toggleCurrentClip();
    else if (action === "queue") toggleQueue();
    else if (action === "metadata") openEditorFor([state.currentId]);
  });
}

async function setVideoFromPrompt() {
  const id = state.currentId;
  const track = id ? trackById(id) : null;
  if (!id || !track) return;
  const url = await askText("Клип YouTube", track.video_url || "", "Вставьте ссылку на видео");
  if (url === null) return;
  try {
    await API.post(`tracks/${id}`, { video_url: url.trim(), video_offset: track.video_offset || 0 });
    if (state.hiddenClips.delete(id)) saveHiddenClips();
    await loadTracks();
    await refreshPlayingTrack();
    toast(url.trim() ? "Клип привязан к треку" : "Клип убран");
  } catch (error) {
    toast("Не удалось сохранить ссылку");
  }
}

function youtubeId(url) {
  if (!url) return "";
  try {
    const parsed = new URL(String(url).trim());
    const host = parsed.hostname.replace(/^www\./, "").replace(/^m\./, "");
    let candidate = "";
    if (host === "youtu.be") {
      candidate = parsed.pathname.split("/").filter(Boolean)[0] || "";
    } else if (host === "youtube.com" || host === "music.youtube.com") {
      candidate = parsed.searchParams.get("v") || "";
      if (!candidate) {
        const parts = parsed.pathname.split("/").filter(Boolean);
        if (["embed", "shorts", "live"].includes(parts[0])) candidate = parts[1] || "";
      }
    }
    return /^[A-Za-z0-9_-]{11}$/.test(candidate) ? candidate : "";
  } catch (error) {
    return "";
  }
}

function setNowVideo(track) {
  if (!el.npVideo) return;
  currentVideoOffset = Number(track ? track.video_offset : 0) || 0;
  const id = youtubeId(track ? track.video_url : "");
  const hidden = Boolean(track && state.hiddenClips.has(track.id));
  if (!id || hidden) {
    el.npVideo.hidden = true;
    el.npVideo.innerHTML = "";
    el.nowplaying.classList.remove("has-video");
    return;
  }
  const existing = el.npVideo.querySelector("iframe");
  if (existing && existing.dataset.videoId === id) {
    el.npVideo.hidden = false;
    el.nowplaying.classList.add("has-video");
    if (Math.abs(Number(existing.dataset.offset || 0) - currentVideoOffset) > 0.01) {
      existing.dataset.offset = String(currentVideoOffset);
      seekVideoToAudio();
    }
    return;
  }
  el.npVideo.innerHTML = `
    <iframe data-video-id="${id}" data-offset="${currentVideoOffset}"
      src="https://www.youtube.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&modestbranding=1&rel=0&playsinline=1&autohide=1&showinfo=0&iv_load_policy=3&fs=0&disablekb=1&cc_load_policy=0&enablejsapi=1"
      allow="autoplay; encrypted-media" referrerpolicy="strict-origin-when-cross-origin"
      frameborder="0" title="Клип"></iframe>
    <div class="np-video-shade"></div>`;
  el.npVideo.hidden = false;
  el.nowplaying.classList.add("has-video");
  const frame = el.npVideo.querySelector("iframe");
  if (frame) {
    // The embed player needs a moment before it accepts commands.
    const sync = () => {
      seekVideoToAudio();
      videoCommand(el.audio.paused ? "pauseVideo" : "playVideo");
    };
    frame.addEventListener("load", () => {
      setTimeout(sync, 800);
      setTimeout(sync, 1800);
      sync();
    });
  }
}

let currentVideoOffset = 0;

function videoCommand(func, args = []) {
  const frame = el.npVideo ? el.npVideo.querySelector("iframe") : null;
  if (!frame || !frame.contentWindow) return;
  frame.contentWindow.postMessage(
    JSON.stringify({ event: "command", func, args }),
    "https://www.youtube.com"
  );
}

function seekVideoToAudio() {
  const seconds = Math.max(0, (el.audio.currentTime || 0) + currentVideoOffset);
  videoCommand("seekTo", [seconds, true]);
}

function ensureAudioGraph() {
  if (audioContext) return;
  try {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const source = audioContext.createMediaElementSource(el.audio);
    analyser = audioContext.createAnalyser();
    analyser.fftSize = 128;
    source.connect(analyser);
    analyser.connect(audioContext.destination);
  } catch (error) {
    audioContext = null;
  }
}

function startSpectrum() {
  ensureAudioGraph();
  if (!analyser) return;
  if (audioContext.state === "suspended") audioContext.resume().catch(() => {});
  const canvas = el.spectrum;
  const ctx = canvas.getContext("2d");
  const data = new Uint8Array(analyser.frequencyBinCount);
  const [accentR, accentG, accentB] = accentRgb();
  const draw = () => {
    analyser.getByteFrequencyData(data);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const bars = 48;
    const width = canvas.width / bars;
    for (let i = 0; i < bars; i += 1) {
      const value = data[Math.floor((i / bars) * data.length)] / 255;
      const height = Math.max(2, value * canvas.height);
      ctx.fillStyle = `rgba(${accentR}, ${accentG}, ${accentB}, ${0.25 + value * 0.75})`;
      ctx.fillRect(i * width + 1, canvas.height - height, width - 2, height);
    }
    spectrumFrame = requestAnimationFrame(draw);
  };
  stopSpectrum();
  draw();
}

function stopSpectrum() {
  if (spectrumFrame) cancelAnimationFrame(spectrumFrame);
  spectrumFrame = null;
}

/* ------------------------------------------------------------- duplicates */
async function openDuplicates() {
  state.view = "duplicates";
  state.selection = new Set();
  state.lastSelected = null;
  el.selectionBar.hidden = true;
  el.crumbs.textContent = "Дубликаты";
  el.nav.querySelectorAll(".nav-item").forEach((item) => item.classList.remove("active"));
  el.view.innerHTML = '<div class="empty"><div><h2>Ищу дубликаты…</h2><p>Сравниваю исполнителя, название и длительность.</p></div></div>';
  try {
    const data = await API.get("duplicates");
    state.dupGroups = data.groups || [];
  } catch (error) {
    state.dupGroups = [];
    toast("Не удалось проверить дубликаты");
  }
  renderDuplicates();
}

function renderDuplicates() {
  const groups = state.dupGroups || [];
  const parts = [
    `<div class="playlist-toolbar"><span class="hint">${groups.length} групп</span></div>`,
    '<div class="scroll">',
  ];
  if (!groups.length) {
    parts.push(
      '<div class="empty"><div><h2>Дубликатов нет</h2><p>Совпадения ищутся по исполнителю, названию и длительности ±2 секунды.</p></div></div>'
    );
  }
  groups.forEach((group, index) => {
    const rows = group.tracks
      .map(
        (track) => `
        <div class="dup-row">
          <div class="dup-path" title="${escapeHtml(track.path)}">${escapeHtml(track.path)}</div>
          <div class="dup-size">${formatBytes(track.size || 0)}</div>
          <button class="row-remove" data-delete="${track.id}" title="Удалить в корзину">✕</button>
        </div>`
      )
      .join("");
    parts.push(`
      <div class="dup-group">
        <div class="dup-head">
          <div>
            <div class="dup-title">${escapeHtml(group.title || "Без названия")}</div>
            <div class="dup-artist">${escapeHtml(group.artist || "Неизвестный")} · ${formatTime(group.duration)} · файлов: ${group.tracks.length}</div>
          </div>
          <button class="ghost" data-dup-keep="${index}">Оставить первый</button>
        </div>
        ${rows}
      </div>`);
  });
  parts.push("</div>");
  el.view.innerHTML = parts.join("");
}

async function deleteDuplicateExtras(index) {
  const group = state.dupGroups[index];
  if (!group || group.tracks.length < 2) return;
  const extras = group.tracks.slice(1).map((track) => track.id);
  const agreed = await askConfirm(
    "Удалить лишние копии?",
    `Будет удалено файлов: ${extras.length}. Первый останется. Файлы уйдут в корзину.`
  );
  if (!agreed) return;
  try {
    const result = await API.post("delete-tracks", { ids: extras });
    if (extras.includes(state.currentId)) stopDeletedTrack();
    toast(`Удалено: ${result.removed}`);
    await openDuplicates();
    await loadTracks();
  } catch (error) {
    toast("Не удалось удалить дубликаты");
  }
}

/* ------------------------------------------------------------------ queue */
function toggleQueue() {
  el.queuePanel.hidden = !el.queuePanel.hidden;
  if (!el.queuePanel.hidden) renderQueue();
}

function scheduleQueueRender() {
  if (!el.queuePanel.hidden) renderQueue();
}

function renderQueue() {
  const list = el.queueList;
  if (!list) return;
  el.queueCount.textContent = `${state.queue.length} треков`;
  if (!state.queue.length) {
    list.innerHTML = '<div class="hint">Очередь пуста — включите любой трек.</div>';
    return;
  }
  list.innerHTML = state.queue
    .map((id, index) => {
      const track = trackById(id) || { title: `Трек ${id}`, artist: "", cover_hash: "" };
      const current = id === state.currentId ? " current" : "";
      return `
        <div class="queue-row${current}" draggable="true" data-queue-index="${index}" data-queue-id="${id}">
          <div class="queue-cover">${coverMarkup(track, 64)}</div>
          <div class="queue-main">
            <div class="queue-title">${escapeHtml(track.title || "Без названия")}</div>
            <div class="queue-artist">${escapeHtml(track.artist || "")}</div>
          </div>
          <button class="queue-action" data-queue-next="${index}" title="Играть следующим">↓</button>
          <button class="queue-action queue-remove" data-queue-remove="${index}" title="Убрать из очереди">✕</button>
        </div>`;
    })
    .join("");
}

let queueSaveTimer = null;

function persistQueue() {
  clearTimeout(queueSaveTimer);
  queueSaveTimer = setTimeout(() => {
    savePreference("ui.queue", JSON.stringify(state.queue.slice(0, 2000)));
  }, 700);
}

function moveQueueItem(from, to) {
  if (from === to || from < 0 || to < 0) return;
  if (from >= state.queue.length || to >= state.queue.length) return;
  const [item] = state.queue.splice(from, 1);
  state.queue.splice(to, 0, item);
  if (state.currentId) state.queueIndex = state.queue.indexOf(state.currentId);
  renderQueue();
  persistQueue();
}

function removeQueueItem(index) {
  if (index < 0 || index >= state.queue.length) return;
  const removed = state.queue[index];
  state.queue.splice(index, 1);
  if (removed === state.currentId) {
    state.queueIndex = Math.min(index - 1, state.queue.length - 1);
  } else if (state.currentId) {
    state.queueIndex = state.queue.indexOf(state.currentId);
  }
  renderQueue();
  persistQueue();
}

function playQueueNext(index) {
  if (!state.currentId || index < 0 || index >= state.queue.length) return;
  const current = state.queue.indexOf(state.currentId);
  if (current < 0 || index === current) return;
  const [item] = state.queue.splice(index, 1);
  const insertAt = index < current ? current : current + 1;
  state.queue.splice(insertAt, 0, item);
  state.queueIndex = state.queue.indexOf(state.currentId);
  renderQueue();
  persistQueue();
}

function playQueueItem(index) {
  const id = state.queue[index];
  if (id === undefined) return;
  if (id === state.currentId) {
    togglePlay();
    return;
  }
  playTrack(id);
}

/* ------------------------------------------------------------------ views */
async function renderFolders() {
  try {
    const payload = await API.get("folders");
    state.folders = payload.folders;
  } catch (error) {
    state.folders = [];
  }
  const toolbar = '<div class="playlist-toolbar"><button class="ghost" id="folders-add">＋ Добавить папку</button></div>';
  if (!state.folders.length) {
    el.view.innerHTML = `${toolbar}
      <div class="empty"><div>
        <h2>Папок пока нет</h2>
        <p>Добавьте папку с музыкой или создайте новую.</p>
      </div></div>`;
    return;
  }
  el.view.innerHTML = `${toolbar}<div class="scroll">${state.folders.map((folder) => `
    <div class="row" data-folder="${escapeHtml(folder.path)}">
      <div class="row-cover">▤</div>
      <div class="row-main">
        <div class="row-title">${escapeHtml(folder.path.split(/[\\/]/).pop())}</div>
        <div class="row-artist">${escapeHtml(folder.path)}</div>
      </div>
      <div class="row-album"></div>
      <div class="row-time">
        <button class="row-open" data-open="${escapeHtml(folder.path)}" title="Открыть папку в Проводнике">
          <svg viewBox="0 0 24 24"><path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
        </button>
        <button class="row-rescan" data-rescan="${escapeHtml(folder.path)}" title="Пересканировать">⟳</button>
        <button class="row-remove" data-remove="${folder.id}" title="Убрать папку из библиотеки">✕</button>
      </div>
    </div>`).join("")}</div>`;
}

async function removeFolder(folderId) {
  const agreed = await askConfirm(
    "Убрать папку из библиотеки?",
    "Файлы на диске останутся, пропадёт только запись в библиотеке."
  );
  if (!agreed) return;
  try {
    const result = await API.del(`folders/${folderId}`);
    toast(
      result.rescanning
        ? "Папка убрана, треки из вложенных папок возвращаются в библиотеку"
        : "Папка убрана из библиотеки"
    );
    await loadTracks();
    await renderFolders();
    if (result.rescanning) pollScan();
  } catch (error) {
    toast(`Не удалось убрать папку: ${error.message}`);
  }
}

/* -------------------------------------------------------------- playlists */
async function renderPlaylists() {
  let playlists = [];
  try {
    playlists = (await API.get("playlists")).playlists;
  } catch (error) {
    toast(`Не удалось загрузить плейлисты: ${error.message}`);
  }
  const toolbar = '<div class="playlist-toolbar"><button class="ghost" id="playlist-new">＋ Новый плейлист</button></div>';
  if (!playlists.length) {
    el.view.innerHTML = `${toolbar}<div class="empty"><div><h2>Плейлистов пока нет</h2>
      <p>Создайте первый и добавляйте треки кнопкой ＋ в списке.</p></div></div>`;
    return;
  }
  el.view.innerHTML = `${toolbar}<div class="scroll">${playlists.map((playlist) => `
    <div class="row" data-playlist="${playlist.id}">
      <div class="row-cover">◈</div>
      <div class="row-main">
        <div class="row-title">${escapeHtml(playlist.name)}</div>
        <div class="row-artist">${playlist.tracks} треков</div>
      </div>
      <div class="row-album"></div>
      <div class="row-time">›</div>
    </div>`).join("")}</div>`;
}

async function createPlaylistPrompt() {
  const name = await askText("Новый плейлист", "", "Название плейлиста");
  if (!name || !name.trim()) return;
  try {
    await API.post("playlists", { name: name.trim() });
    await renderPlaylists();
  } catch (error) {
    toast("Плейлист с таким названием уже есть");
  }
}

async function openPlaylist(id) {
  try {
    const data = await API.get(`playlists/${id}`);
    state.playlist = data;
    state.view = "playlist";
    state.queue = data.tracks.map((track) => track.id);
    state.queueIndex = -1;
    state.history = [];
    scheduleQueueRender();
    persistQueue();
    el.crumbs.textContent = data.playlist.name;
    el.view.innerHTML = `
      <div class="playlist-toolbar">
        <button class="ghost" id="playlist-play">▶ Играть</button>
        <span class="hint">${data.tracks.length} треков</span>
        <button class="ghost danger" id="playlist-delete">Удалить</button>
      </div>
      <div class="scroll">${data.tracks.length
        ? data.tracks.map((track, index) => rowMarkup(track, false, `draggable="true" data-playlist-index="${index}"`)).join("")
        : '<div class="empty"><div><h2>Пусто</h2><p>Добавьте треки кнопкой ＋ в библиотеке.</p></div></div>'}</div>`;
  } catch (error) {
    toast(`Не удалось открыть плейлист: ${error.message}`);
  }
}

function closeMenu() {
  document.querySelectorAll(".menu").forEach((node) => node.remove());
}

function askText(title, value = "", placeholder = "") {
  return new Promise((resolve) => {
    state.askResolve = resolve;
    state.askMode = "text";
    el.askTitle.textContent = title;
    el.askText.hidden = true;
    el.askInput.hidden = false;
    el.askInput.value = value;
    el.askInput.placeholder = placeholder;
    el.askModal.hidden = false;
    requestAnimationFrame(() => {
      el.askInput.focus();
      el.askInput.select();
    });
  });
}

function askConfirm(title, text) {
  return new Promise((resolve) => {
    state.askResolve = resolve;
    state.askMode = "confirm";
    el.askTitle.textContent = title;
    el.askText.textContent = text;
    el.askText.hidden = false;
    el.askInput.hidden = true;
    el.askModal.hidden = false;
  });
}

function closeAsk(result) {
  const resolve = state.askResolve;
  state.askResolve = null;
  el.askModal.hidden = true;
  if (resolve) resolve(result);
}

async function openAddMenu(anchor, trackId) {
  closeMenu();
  let playlists = [];
  try {
    playlists = (await API.get("playlists")).playlists;
  } catch (error) {
    playlists = [];
  }
  const menu = document.createElement("div");
  menu.className = "menu";
  menu.innerHTML =
    playlists.map((item) => `<button data-to="${item.id}">${escapeHtml(item.name)}</button>`).join("") +
    '<button data-new="1">＋ Новый плейлист…</button>';
  const rect = anchor.getBoundingClientRect();
  menu.style.left = `${Math.max(12, Math.min(rect.left - 160, window.innerWidth - 236))}px`;
  menu.style.top = `${Math.min(rect.bottom + 6, window.innerHeight - 280)}px`;
  document.body.appendChild(menu);

  menu.addEventListener("click", async (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    try {
      if (button.dataset.new) {
        const name = await askText("Новый плейлист", "", "Название плейлиста");
        if (!name || !name.trim()) return;
        const created = await API.post("playlists", { name: name.trim() });
        await API.post(`playlists/${created.id}/tracks`, { track_id: trackId });
      } else {
        await API.post(`playlists/${button.dataset.to}/tracks`, { track_id: trackId });
      }
      toast("Добавлено в плейлист");
    } catch (error) {
      toast(`Не удалось добавить: ${error.message}`);
    } finally {
      closeMenu();
    }
  });
}

document.addEventListener("click", (event) => {
  if (
    !event.target.closest(".menu") &&
    !event.target.closest(".row-add") &&
    !event.target.closest("#np-more")
  ) {
    closeMenu();
  }
});

/* ------------------------------------------------------- folders/albums */
function folderRow(folder) {
  return `<div class="row" data-subfolder="${escapeHtml(folder.path)}">
    <div class="row-cover">▤</div>
    <div class="row-main">
      <div class="row-title">${escapeHtml(folder.name)}</div>
      <div class="row-artist">${folder.tracks} треков</div>
    </div>
    <div class="row-album"></div>
    <div class="row-time">›</div>
  </div>`;
}

function renderCollection() {
  const collection = state.collection;
  if (!collection) return;
  const counts = [];
  if (collection.kind === "folder") counts.push(`${(collection.folders || []).length} папок`);
  counts.push(`${collection.tracks.length} треков`);
  const parts = [`<div class="playlist-toolbar">
    ${collection.parent ? '<button class="ghost" id="collection-back">← Назад</button>' : ""}
    ${collection.kind === "folder" ? '<button class="ghost" id="folder-new">＋ Новая папка</button><button class="ghost" id="folder-upload">＋ Добавить трек</button>' : ""}
    ${collection.kind === "album" ? '<button class="ghost" id="album-cover">Обложка альбома</button>' : ""}
    <span class="hint">${counts.join(" · ")}</span>
  </div>`, '<div class="scroll">'];
  for (const folder of collection.folders || []) parts.push(folderRow(folder));
  for (const track of collection.tracks) parts.push(rowMarkup(track, state.selection.has(track.id)));
  if (!collection.tracks.length && !(collection.folders || []).length) {
    parts.push('<div class="empty"><div><h2>Пусто</h2><p>Здесь нет проиндексированных треков.</p></div></div>');
  }
  parts.push("</div>");
  el.view.innerHTML = parts.join("");
  updateSelection();
}

async function openFolder(path, push = true) {
  try {
    applyFolderData(await API.get("browse", { path }), push);
  } catch (error) {
    toast(`Не удалось открыть папку: ${error.message}`);
  }
}

function applyFolderData(data, push = true) {
  if (push) state.folderStack.push(data.path);
  state.view = "folder";
  state.collection = {
    kind: "folder",
    path: data.path,
    folders: data.folders,
    tracks: data.tracks,
    signature: data.signature,
    parent: state.folderStack.length > 1,
  };
  state.selection = new Set();
  state.lastSelected = null;
  el.crumbs.textContent = data.path.split(/[\\/]/).filter(Boolean).pop() || data.path;
  renderCollection();
}

async function folderBack() {
  state.folderStack.pop();
  const path = state.folderStack[state.folderStack.length - 1];
  if (path) await openFolder(path, false);
  else switchView("folders");
}

async function renderAlbums() {
  el.crumbs.textContent = "Альбомы";
  let albums = [];
  try {
    albums = (await API.get("albums")).albums;
  } catch (error) {
    toast(`Не удалось загрузить альбомы: ${error.message}`);
  }
  if (!albums.length) {
    el.view.innerHTML = '<div class="empty"><div><h2>Альбомов нет</h2><p>У треков не заполнен тег «Альбом».</p></div></div>';
    return;
  }
  el.view.innerHTML = `<div class="album-grid">${albums.map((album) => `
    <button class="album-card" data-album="${escapeHtml(album.album)}" data-artist="${escapeHtml(album.album_artist || "")}">
      <div class="album-cover">${album.cover_hash
        ? `<img loading="lazy" src="${API.thumb(album.cover_hash, 320)}" alt="">`
        : '<span class="vinyl"></span>'}</div>
      <div class="album-name">${escapeHtml(album.album)}</div>
      <div class="album-artist">${escapeHtml(album.album_artist || "—")} · ${album.tracks}</div>
    </button>`).join("")}</div>`;
}

async function openAlbum(album, artist) {
  try {
    const data = await API.get("albums/tracks", { album, artist });
    state.view = "album";
    state.collection = {
      kind: "album",
      album,
      artist,
      tracks: data.tracks,
      cover_hash: data.cover_hash || "",
      custom_cover: Boolean(data.custom_cover),
      parent: false,
    };
    state.selection = new Set();
    state.lastSelected = null;
    el.crumbs.textContent = album;
    renderCollection();
  } catch (error) {
    toast(`Не удалось открыть альбом: ${error.message}`);
  }
}

/* -------------------------------------------------------------- selection */
function selectTrack(id, event) {
  const ids = (state.collection?.tracks || []).map((track) => track.id);
  if (event.shiftKey && state.lastSelected !== null) {
    const from = ids.indexOf(state.lastSelected);
    const to = ids.indexOf(id);
    if (from >= 0 && to >= 0) {
      const [low, high] = [Math.min(from, to), Math.max(from, to)];
      for (let index = low; index <= high; index += 1) state.selection.add(ids[index]);
    }
  } else if (event.ctrlKey) {
    if (state.selection.has(id)) state.selection.delete(id);
    else state.selection.add(id);
  } else {
    state.selection = new Set([id]);
  }
  state.lastSelected = id;
  updateSelection();
}

function updateSelection() {
  el.selectionBar.hidden = state.selection.size === 0;
  el.selectionCount.textContent = `Выбрано ${state.selection.size}`;
  document.querySelectorAll(".row[data-id]").forEach((row) => {
    row.classList.toggle("selected", state.selection.has(Number(row.dataset.id)));
  });
}

async function deleteTrack(id) {
  const track = trackById(id);
  if (!track) return;
  const agreed = await askConfirm(
    "Удалить трек?",
    `«${track.title || track.path}» будет перемещён в корзину Windows и исчезнет из библиотеки.`
  );
  if (!agreed) return;
  try {
    const result = await API.post("delete-tracks", { ids: [id] });
    if (!result.removed) {
      toast("Не удалось удалить: файл вне библиотеки или занят");
      return;
    }
    toast("Трек перемещён в корзину");
    if (id === state.currentId) stopDeletedTrack();
    state.selection.delete(id);
    if (state.view === "duplicates") {
      await openDuplicates();
    } else if (state.view === "playlist" && state.playlist) {
      await openPlaylist(state.playlist.playlist.id);
    } else if (state.view === "folder" && state.collection?.path) {
      await openFolder(state.collection.path, false);
    } else if (state.view === "album" && state.collection?.album) {
      await openAlbum(state.collection.album, state.collection.artist);
    }
    await loadTracks();
  } catch (error) {
    toast(`Не удалось удалить трек: ${error.message}`);
  }
}

function stopDeletedTrack() {
  el.audio.pause();
  el.audio.removeAttribute("src");
  el.audio.load();
  state.currentId = null;
  state.history = [];
  state.lyrics = null;
  state.lyricLines = [];
  state.lyricIndex = -1;
  el.nowTitle.textContent = "Ничего не играет";
  el.nowArtist.textContent = "";
  setCover(el.nowCover, { cover_hash: "" }, 320);
  setCover(el.npCover, { cover_hash: "" }, 640);
  document.title = "χορεία";
  closeNowPlaying();
  syncTransport();
  renderLyrics();
}

async function deleteTracksFromSelection() {
  const ids = [...state.selection];
  if (!ids.length) return;
  const agreed = await askConfirm(
    "Удалить треки?",
    `Файлы будут перемещены в корзину, записи исчезнут из библиотеки. Выбрано: ${ids.length}.`
  );
  if (!agreed) return;
  try {
    const result = await API.post("delete-tracks", { ids });
    toast(`Удалено: ${result.removed}`);
    if (ids.includes(state.currentId)) stopDeletedTrack();
    state.selection = new Set();
    state.lastSelected = null;
    if (state.view === "folder" && state.collection?.path) {
      await openFolder(state.collection.path, false);
    } else if (state.view === "album" && state.collection?.album) {
      await openAlbum(state.collection.album, state.collection.artist);
    }
    await loadTracks();
  } catch (error) {
    toast("Не удалось удалить треки");
  }
}

async function createFolder() {
  if (state.view !== "folder" || !state.collection?.path) {
    toast("Сначала откройте папку");
    return;
  }
  const name = await askText("Новая папка", "Новая папка", "Название папки");
  if (!name) return;
  if (/[\\/]/.test(name)) {
    toast("В названии не может быть слэшей");
    return;
  }
  const base = state.collection.path.replace(/[\\/]+$/, "");
  try {
    await API.post("mkdir", { path: `${base}\\${name}` });
    toast(`Папка «${name}» создана`);
    await openFolder(state.collection.path, false);
  } catch (error) {
    toast("Не удалось создать папку: возможно, такое имя уже есть");
  }
}

async function uploadTracks() {
  if (state.view !== "folder" || !state.collection?.path) {
    toast("Сначала откройте папку");
    return;
  }
  el.uploadFiles.click();
}

async function handleUpload(files, folder = state.collection?.path) {
  if (!files.length || !folder) return;
  let added = 0;
  let failed = 0;
  for (const file of files) {
    try {
      const response = await fetch(
        `/api/upload?path=${encodeURIComponent(folder)}&t=${encodeURIComponent(TOKEN)}`,
        {
          method: "POST",
          headers: {
            "X-Token": TOKEN,
            "X-Filename": encodeURIComponent(file.name),
            "Content-Type": "application/octet-stream",
          },
          body: file,
        }
      );
      if (response.ok) added += 1;
      else failed += 1;
    } catch (error) {
      failed += 1;
    }
  }
  toast(failed ? `Загружено: ${added}, ошибок: ${failed}` : `Загружено треков: ${added}`);
  if (state.view === "folder" && state.collection?.path === folder) {
    await openFolder(folder, false);
  } else if (state.view === "folders") {
    await renderFolders();
  }
  await loadTracks();
}

let refreshing = false;

function sameTrackList(left, right) {
  if (!left || !right || left.length !== right.length) return false;
  for (let index = 0; index < left.length; index += 1) {
    const a = left[index];
    const b = right[index];
    if (a.id !== b.id) return false;
    if ((a.title || "") !== (b.title || "")) return false;
    if ((a.artist || "") !== (b.artist || "")) return false;
    if ((a.album || "") !== (b.album || "")) return false;
    if ((a.cover_hash || "") !== (b.cover_hash || "")) return false;
  }
  return true;
}

function freezeViewAnimation() {
  for (const child of el.view.children) child.style.animation = "none";
}

async function refreshCurrentView() {
  if (refreshing) return;
  if (document.hidden) return;
  if (state.selection.size) return;
  if (!el.askModal.hidden || !el.editModal.hidden || !el.lyricsModal.hidden || !el.coverModal.hidden || !el.settingsModal.hidden) return;

  const scroller = () => document.querySelector("#view .scroll, #view .list-body");
  const top = scroller()?.scrollTop || 0;

  refreshing = true;
  try {
    if (state.view === "folder" && state.collection?.path) {
      const data = await API.get("browse", { path: state.collection.path });
      if (data.signature !== state.collection.signature) {
        applyFolderData(data, false);
        freezeViewAnimation();
      }
    } else if (state.view === "library") {
      const payload = await API.get("tracks", {
        sort: state.sort, q: state.query, limit: 1000, offset: 0,
      });
      if (!sameTrackList(payload.tracks, state.tracks) || payload.total !== state.total) {
        state.tracks = payload.tracks;
        state.total = payload.total;
        renderLibrary();
        updatePlayingMark();
        freezeViewAnimation();
      }
    } else if (state.view === "album" && state.collection?.album) {
      const data = await API.get("albums/tracks", {
        album: state.collection.album, artist: state.collection.artist || "",
      });
      if (!sameTrackList(data.tracks, state.collection.tracks)) {
        await openAlbum(state.collection.album, state.collection.artist);
        freezeViewAnimation();
      }
    } else if (state.view === "folders") {
      const payload = await API.get("folders");
      const before = state.folders.map((folder) => folder.path).join("\n");
      const after = payload.folders.map((folder) => folder.path).join("\n");
      if (before !== after) {
        state.folders = payload.folders;
        await renderFolders();
        freezeViewAnimation();
      }
    }
  } catch (error) {
    /* a transient refresh failure must not disturb the current view */
  } finally {
    refreshing = false;
  }

  const again = scroller();
  if (again && top) again.scrollTop = top;
}

/* ----------------------------------------------------------------- home */
function homeCard(track, ids, position = 0) {
  return `<button class="home-card" data-home-track="${track.id}" data-home-ids="${ids.join(",")}" data-home-position="${position}">
    <span class="home-card-cover">${coverMarkup(track, 120)}</span>
    <span class="home-card-text">
      <span class="home-card-title">${escapeHtml(track.title || "Без названия")}</span>
      <span class="home-card-artist">${escapeHtml(track.artist || "Неизвестный исполнитель")}</span>
    </span>
  </button>`;
}

function homeSection(title, tracks, note = "") {
  if (!tracks.length) return "";
  const ids = tracks.map((track) => track.id);
  return `<section class="home-section">
    <div class="home-section-head">
      <div><h2>${escapeHtml(title)}</h2>${note ? `<span>${escapeHtml(note)}</span>` : ""}</div>
    </div>
    <div class="home-grid">${tracks.slice(0, 8).map((track) => homeCard(track, ids)).join("")}</div>
  </section>`;
}

function renderHome() {
  const home = state.home;
  if (!home) {
    renderPlaceholder("Главная", "Загружаю подборки…");
    return;
  }
  const recent = home.recent || [];
  const frequent = home.frequent || [];
  const mix = home.mix || [];
  if (!recent.length && !mix.length) {
    el.view.innerHTML = `
      <div class="empty"><div>
        <h2>Библиотека пуста</h2>
        <p>Добавьте папку с музыкой — здесь появятся подборки и микс дня.</p>
        <button class="ghost" data-home-link="folders">Добавить папку</button>
      </div></div>`;
    return;
  }
  const mixIds = mix.map((track) => track.id);
  const current = home.continue;
  const hero = current
    ? `<section class="home-hero">
        <div class="home-hero-cover">${coverMarkup(current.track, 320)}</div>
        <div class="home-hero-text">
          <span class="home-kicker">Продолжить${current.position > 0.5 ? ` · ${formatTime(current.position)}` : ""}</span>
          <h1>${escapeHtml(current.track.title || "Без названия")}</h1>
          <p>${escapeHtml(current.track.artist || "Неизвестный исполнитель")}</p>
          <button class="play-btn home-play" data-home-track="${current.track.id}"
            data-home-ids="${current.track.id}" data-home-position="${current.position}"
            title="Продолжить">${ICONS.play}</button>
        </div>
      </section>`
    : `<section class="home-hero home-hero-empty">
        <div class="home-hero-text">
          <span class="home-kicker">Добро пожаловать</span>
          <h1>Что послушаем?</h1>
          <p>Выберите трек в библиотеке — он появится здесь, чтобы продолжить с места.</p>
          <button class="ghost" data-home-link="library">Открыть библиотеку</button>
        </div>
      </section>`;

  const mixBlock = mix.length
    ? `<section class="home-section home-mix-section">
        <div class="home-section-head">
          <div><h2>Микс дня</h2><span>Обновляется каждый день</span></div>
          <button class="ghost" data-home-mix="${mixIds.join(",")}">Играть микс</button>
        </div>
        <div class="home-grid">${mix.slice(0, 8).map((track) => homeCard(track, mixIds)).join("")}</div>
      </section>`
    : "";

  el.view.innerHTML = `<div class="home">
    ${hero}
    ${mixBlock}
    ${homeSection("Недавно добавленные", recent, "Свежие файлы в библиотеке")}
    ${homeSection("Часто играющие", frequent, "По количеству прослушиваний")}
  </div>`;
}

async function loadHome() {
  try {
    const data = await API.get("home");
    state.home = data;
    const seen = new Set();
    state.homeTracks = [];
    for (const section of [data.recent, data.frequent, data.mix]) {
      for (const track of section || []) {
        if (!seen.has(track.id)) {
          seen.add(track.id);
          state.homeTracks.push(track);
        }
      }
    }
    if (data.continue?.track && !seen.has(data.continue.track.id)) {
      state.homeTracks.push(data.continue.track);
    }
    if (state.view === "home") renderHome();
  } catch (error) {
    if (state.view === "home") renderPlaceholder("Не удалось загрузить", error.message);
  }
}

function playHomeTrack(id, ids, position = 0) {
  if (!trackById(id)) return;
  if (ids.length) {
    state.queue = ids.slice();
    state.queueIndex = ids.indexOf(id);
    state.history = [];
    persistQueue();
  }
  playTrack(id);
  if (position > 0.5) {
    const seek = () => {
      try {
        el.audio.currentTime = position;
      } catch (error) {
        /* the stream may not be seekable */
      }
      el.audio.removeEventListener("loadedmetadata", seek);
    };
    if (el.audio.readyState >= 1) seek();
    else el.audio.addEventListener("loadedmetadata", seek);
  }
}

function saveResume(force = false) {
  if (!state.currentId) return;
  const now = Date.now();
  if (!force && now - state.lastResumeSave < 5000) return;
  state.lastResumeSave = now;
  const position = Math.max(0, Number(el.audio.currentTime) || 0);
  state.resume = { track: state.currentId, position };
  savePreference("ui.resumeTrack", String(state.currentId));
  savePreference("ui.resumePosition", String(position));
}

function renderPlaceholder(title, text) {
  el.view.innerHTML = `<div class="empty"><div><h2>${title}</h2><p>${text}</p></div></div>`;
}

function switchView(view) {
  state.view = view;
  state.selection = new Set();
  state.lastSelected = null;
  el.selectionBar.hidden = true;
  el.nav.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.toggle("active", item.dataset.view === view);
  });
  const titles = { home: "Главная", library: "Библиотека", albums: "Альбомы", folders: "Папки", playlists: "Плейлисты", online: "Интернет" };
  el.crumbs.textContent = titles[view] || "";
  const bareMode = view === "online" || view === "home";
  const topSearch = document.getElementById("search");
  const topSort = document.getElementById("sort");
  if (topSearch) topSearch.hidden = bareMode;
  if (topSort) topSort.hidden = bareMode;
  if (el.duplicates) el.duplicates.hidden = view !== "library";
  if (view === "home") {
    if (state.home) renderHome();
    loadHome();
  }
  if (view === "library") renderLibrary();
  if (view === "albums") renderAlbums();
  if (view === "folders") renderFolders();
  if (view === "playlists") renderPlaylists();
  if (view === "online") openOnline();
}

/* ---------------------------------------------------------------- online */
async function loadFolders() {
  try {
    state.folders = (await API.get("folders")).folders;
  } catch (error) {
    /* keep the folders we already know */
  }
}

async function openOnline() {
  await loadFolders();
  if (!state.onlineFolder) state.onlineFolder = state.folders[0]?.path || "";
  renderOnline();
}

function normalizePath(value) {
  return String(value || "").replace(/[\\/]+$/, "").toLowerCase();
}

function insideLibrary(folder) {
  const key = normalizePath(folder);
  return (state.folders || []).some((item) => {
    const root = normalizePath(item.path);
    return key === root || key.startsWith(root + "\\");
  });
}

async function chooseOnlineFolder() {
  const initial = state.onlineFolder || state.folders[0]?.path || "";
  let picked;
  try {
    picked = await API.post("pick-folder", { initial });
  } catch (error) {
    toast("Не удалось открыть проводник");
    return;
  }
  if (picked.cancelled || !picked.path) return;
  state.onlineFolder = picked.path;
  savePreference("ui.downloadFolder", picked.path);
  renderOnline();
  toast(
    insideLibrary(picked.path)
      ? "Скачанные треки попадут в библиотеку"
      : "Папка вне библиотеки: файл сохранится, но в список не попадёт"
  );
}

function renderOnline() {
  const folders = state.folders || [];
  const label = state.onlineFolder
    ? state.onlineFolder.split(/[\\/]/).filter(Boolean).pop() || state.onlineFolder
    : "выбрать папку";
  el.view.innerHTML = `
    <div class="playlist-toolbar online-toolbar">
      <input class="search online-search" id="online-query" placeholder="Название или исполнитель"
        value="${escapeHtml(state.onlineQuery)}" autocomplete="off">
      <button class="ghost" id="online-go">Найти</button>
      <button class="ghost online-folder" id="online-folder" title="${escapeHtml(state.onlineFolder || "Папка для скачивания")}">
        Куда: ${escapeHtml(label)}
      </button>
    </div>
    <div class="scroll" id="online-results"></div>`;
  renderOnlineResults();
  const input = document.getElementById("online-query");
  if (input) {
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        searchOnline();
      }
    });
    if (!state.onlineSearched) input.focus();
  }
}

function onlineRow(item) {
  return `
    <div class="online-row">
      ${item.cover
        ? `<img class="online-cover" src="${escapeHtml(item.cover)}" alt="" loading="lazy">`
        : '<div class="online-cover"></div>'}
      <div class="online-main">
        <div class="online-title">${escapeHtml(item.title || "Без названия")}</div>
        <div class="online-artist">${escapeHtml(item.artist || "Неизвестный исполнитель")}</div>
      </div>
      <div class="online-duration">${escapeHtml(item.duration || "")}</div>
      <button class="ghost online-download" data-download="${escapeHtml(item.id)}">Скачать</button>
    </div>`;
}

function renderOnlineResults() {
  const box = document.getElementById("online-results");
  if (!box) return;
  if (!state.onlineSearched) {
    box.innerHTML = `
      <div class="empty"><div>
        <h2>Поиск музыки</h2>
        <p>Введите название или исполнителя — результаты придут с hitmos.fm.</p>
      </div></div>`;
    return;
  }
  if (state.onlineError) {
    box.innerHTML = `
      <div class="empty"><div>
        <h2>Поиск недоступен</h2>
        <p>${escapeHtml(state.onlineError)}</p>
        <button class="ghost" id="online-retry">Повторить</button>
      </div></div>`;
    document.getElementById("online-retry")?.addEventListener("click", searchOnline);
    return;
  }
  if (!state.onlineResults.length) {
    box.innerHTML = `
      <div class="empty"><div>
        <h2>Ничего не найдено</h2>
        <p>Попробуйте другой запрос.</p>
      </div></div>`;
    return;
  }
  box.innerHTML = state.onlineResults.map(onlineRow).join("");
}

async function searchOnline() {
  const input = document.getElementById("online-query");
  const query = input ? input.value.trim() : "";
  if (!query) return;
  state.onlineQuery = query;
  state.onlineSearched = true;
  state.onlineError = "";
  const box = document.getElementById("online-results");
  if (box) {
    box.innerHTML = `
      <div class="empty"><div>
        <h2>Ищу…</h2>
        <p>Запрашиваю hitmos.fm.</p>
      </div></div>`;
  }
  try {
    const data = await API.get("online/search", { q: query });
    state.onlineResults = data.results || [];
  } catch (error) {
    state.onlineResults = [];
    state.onlineError = error.message;
  }
  renderOnlineResults();
}

async function downloadOnline(songId, button) {
  const folder = state.onlineFolder;
  if (!folder) {
    toast("Сначала выберите папку для скачивания");
    return;
  }
  const song = state.onlineResults.find((item) => item.id === songId);
  button.disabled = true;
  button.textContent = "0%";
  try {
    const data = await API.post("online/download", {
      id: songId,
      folder,
      title: song ? song.title : "",
      artist: song ? song.artist : "",
      cover: song ? song.cover : "",
    });
    state.onlineJobs.set(data.job, { button });
    pollOnline();
  } catch (error) {
    button.disabled = false;
    button.textContent = "Скачать";
    toast(`Не удалось начать загрузку: ${error.message}`);
  }
}

function pollOnline() {
  if (state.onlineTimer) return;
  state.onlineTimer = setInterval(async () => {
    if (!state.onlineJobs.size) {
      clearInterval(state.onlineTimer);
      state.onlineTimer = null;
      return;
    }
    for (const [jobId, entry] of [...state.onlineJobs]) {
      try {
        const data = await API.get("online/progress", { id: jobId });
        const job = data.job;
        if (job.status === "done") {
          state.onlineJobs.delete(jobId);
          entry.button.textContent = "Готово";
          entry.button.disabled = true;
          await loadTracks();
          toast(
            job.indexed
              ? `Скачано: ${String(job.path).split(/[\\/]/).pop()}`
              : `Скачано вне библиотеки: ${String(job.path).split(/[\\/]/).pop()}`
          );
        } else if (job.status === "error") {
          state.onlineJobs.delete(jobId);
          entry.button.textContent = "Ошибка";
          entry.button.disabled = false;
          toast(`Не удалось скачать: ${job.error}`);
        } else if (job.total) {
          entry.button.textContent = `${Math.round((job.received / job.total) * 100)}%`;
        } else {
          entry.button.textContent = "…";
        }
      } catch (error) {
        /* a transient status error must not stop polling */
      }
    }
  }, 700);
}

/* ------------------------------------------------------------------- scan */
async function addFolder() {
  const initial = state.collection?.path || state.folders[0]?.path || "";
  let path = null;
  try {
    const picked = await API.post("pick-folder", { initial });
    if (picked.cancelled) return;
    path = picked.path;
  } catch (error) {
    // No native picker (PowerShell missing or blocked): fall back to typing.
    path = await askText(
      "Добавить папку",
      initial || "C:\\",
      "Полный путь к папке с музыкой"
    );
  }
  if (!path) return;
  try {
    await API.post("folders", { path });
    const result = await API.post("scan", { path });
    toast(result.started ? "Папка добавлена, сканирую…" : "Сканирование уже идёт");
    if (state.view === "folders") await renderFolders();
    pollScan();
  } catch (error) {
    toast("Папка не найдена или недоступна");
  }
}

async function addTracksFromPath() {
  const base = state.collection?.path || "C:\\";
  const path = await askText(
    "Добавить треки",
    base.endsWith("\\") ? base : base + "\\",
    "Путь к файлу или папке"
  );
  if (!path) return;
  try {
    const result = await API.post("add-path", { path });
    if (result.kind === "folder") {
      toast(result.started ? "Сканирую папку…" : "Сканирование уже идёт");
      pollScan();
    } else {
      toast(`Добавлено треков: ${result.added}`);
      if (state.view === "folder" && state.collection?.path) {
        await openFolder(state.collection.path, false);
      }
      await loadTracks();
    }
  } catch (error) {
    toast("Путь не найден или это не аудиофайл");
  }
}

function pollScan() {
  clearInterval(state.scanTimer);
  state.scanTimer = setInterval(async () => {
    try {
      const status = await API.get("scan/status");
      if (status.running) {
        el.scanHint.textContent = `Сканирование ${status.done}/${status.total}`;
        return;
      }
      clearInterval(state.scanTimer);
      el.scanHint.textContent = "";
      if (status.error) toast(`Сканирование: ${status.error}`);
      else if (status.result) {
        const { added, updated, removed } = status.result;
        toast(`Добавлено ${added}, обновлено ${updated}, удалено ${removed}`);
      }
      await loadTracks();
      if (state.view === "folders") await renderFolders();
      if (state.view === "folder" && state.collection?.path) {
        await openFolder(state.collection.path, false);
      }
    } catch (error) {
      clearInterval(state.scanTimer);
      el.scanHint.textContent = "";
    }
  }, 700);
}

/* ---------------------------------------------------------------- editor */
const EDIT_FIELDS = [
  ["title", "Название"],
  ["artist", "Исполнитель"],
  ["album", "Альбом"],
  ["album_artist", "Исполнитель альбома"],
  ["track", "Трек"],
  ["disc", "Диск"],
  ["year", "Год"],
  ["genre", "Жанр"],
  ["video_url", "Клип YouTube"],
  ["video_offset", "Сдвиг клипа, с"],
];

function fieldValue(track, key) {
  if (key === "track") return track.track_no ?? "";
  if (key === "disc") return track.disc_no ?? "";
  if (key === "video_offset") return track.video_offset ?? 0;
  return track[key] ?? "";
}

function commonValue(tracks, key) {
  const values = new Set(tracks.map((track) => String(fieldValue(track, key))));
  return values.size === 1 ? [...values][0] : null;
}

function openEditor(trackId) {
  openEditorFor([Number(trackId)]);
}

function openEditorFor(ids) {
  const tracks = ids.map((id) => trackById(Number(id))).filter(Boolean);
  if (!tracks.length) {
    toast("Сначала выберите трек");
    return;
  }
  const single = tracks.length === 1;
  state.editTracks = tracks;
  state.editing = tracks[0];
  state.editBaseline = {};
  state.editCover = { action: "keep", dataUrl: null };
  el.editFile.textContent = single ? tracks[0].path : `Выбрано треков: ${tracks.length}`;
  el.editMultiHint.hidden = single;
  el.editCoverFile.value = "";
  el.editCoverAlbum.checked = false;
  el.editCoverAlbum.closest("label").hidden = !single;
  const preview = tracks.find((track) => track.cover_hash);
  setEditCoverPreview(preview ? API.thumb(preview.cover_hash, 320) : "");
  el.editCoverHint.textContent = preview ? "Текущая обложка" : "JPG или PNG, квадрат от 1000×1000";
  el.editCoverResults.hidden = true;
  el.editCoverResults.innerHTML = "";
  el.editFields.innerHTML = EDIT_FIELDS.map(([key, label]) => {
    const value = commonValue(tracks, key);
    state.editBaseline[key] = value;
    return `
      <div class="field">
        <label for="edit-${key}">${label}</label>
        <input id="edit-${key}" data-key="${key}" value="${escapeHtml(value ?? "")}">
      </div>`;
  }).join("");
  el.editModal.hidden = false;
  if (single) refreshEditorBackup(tracks[0].id);
  else el.editRestore.hidden = true;
  requestAnimationFrame(() => el.editFields.querySelector("input")?.focus());
}

function setEditCoverPreview(url) {
  el.editCoverPreview.style.backgroundImage = url ? `url("${url}")` : "";
}

async function runCoverSearch({ artist, album, title, results, hint, button }) {
  results.hidden = false;
  results.innerHTML = '<div class="hint">Ищу обложки в интернете…</div>';
  const label = button.textContent;
  button.disabled = true;
  button.textContent = "Ищу…";
  try {
    const data = await API.get("cover-search", { artist, album, title });
    if (!data.results.length) {
      results.innerHTML =
        '<div class="hint">Ничего не нашлось. Заполните исполнителя и альбом и попробуйте снова.</div>';
      return;
    }
    results.innerHTML = data.results
      .map(
        (item) => `
      <button type="button" class="cover-choice" data-key="${item.key}"
        title="${escapeHtml(item.source)}${item.label ? ": " + escapeHtml(item.label) : ""}">
        <img src="${item.thumb}" alt="" loading="lazy">
        <span>${escapeHtml(item.source)}</span>
      </button>`
      )
      .join("");
    results.scrollTop = 0;
    hint.textContent = "Ваша обложка главнее — найденная применится, только если выбрать её.";
  } catch (error) {
    results.innerHTML =
      '<div class="hint">Не удалось получить обложки. Проверьте подключение к интернету.</div>';
  } finally {
    button.disabled = false;
    button.textContent = label || "Найти в интернете";
  }
}

async function findCoverOnline() {
  const track = state.editing;
  if (!track) return;
  const field = (key) => {
    const input = el.editFields.querySelector(`input[data-key="${key}"]`);
    const typed = input ? input.value.trim() : "";
    return typed || String(track[key] || "");
  };
  await runCoverSearch({
    artist: field("artist"),
    album: field("album"),
    title: field("title"),
    results: el.editCoverResults,
    hint: el.editCoverHint,
    button: el.editCoverFind,
  });
}

async function pickOnlineCover(key, button) {
  try {
    const data = await API.get(`cover/${key}`);
    state.editCover = { action: "set", dataUrl: data.cover };
    setEditCoverPreview(data.cover);
    el.editCoverResults
      .querySelectorAll(".cover-choice")
      .forEach((node) => node.classList.toggle("active", node === button));
    el.editCoverHint.textContent = "Выбрана обложка из интернета — применится после «Сохранить».";
  } catch (error) {
    toast("Не удалось загрузить обложку");
  }
}

function closeEditor() {
  el.editModal.hidden = true;
  state.editing = null;
  state.editTracks = [];
  state.editBaseline = {};
  state.editCover = { action: "keep", dataUrl: null };
}

/* --------------------------------------------------------------- settings */
const CUSTOM_ACCENT_FALLBACK = "#0a9fc4";
const ACCENT_NAMES = new Set(["green", "burgundy", "turquoise", "custom"]);
const accentPicker = {
  hue: 190,
  sat: 0.95,
  val: 0.77,
  dragging: false,
  frame: 0,
  saveTimer: 0,
};

function hexToRgb(value) {
  const text = String(value || "").trim().replace(/^#/, "");
  const full = text.length === 3 ? text.split("").map((part) => part + part).join("") : text;
  if (!/^[0-9a-f]{6}$/i.test(full)) return null;
  return [0, 2, 4].map((index) => parseInt(full.slice(index, index + 2), 16));
}

function rgbToHex(r, g, b) {
  return `#${[r, g, b]
    .map((value) => {
      const channel = Math.max(0, Math.min(255, Math.round(value)));
      return channel.toString(16).padStart(2, "0");
    })
    .join("")}`;
}

function rgbToHsv(r, g, b) {
  const channelMax = Math.max(r, g, b);
  const channelMin = Math.min(r, g, b);
  const delta = channelMax - channelMin;
  let hue = 0;
  if (delta) {
    if (channelMax === r) hue = ((g - b) / delta) % 6;
    else if (channelMax === g) hue = (b - r) / delta + 2;
    else hue = (r - g) / delta + 4;
    hue *= 60;
    if (hue < 0) hue += 360;
  }
  return {
    h: hue,
    s: channelMax ? delta / channelMax : 0,
    v: channelMax / 255,
  };
}

function hsvToRgb(h, s, v) {
  const hue = ((h % 360) + 360) % 360;
  const chroma = v * s;
  const x = chroma * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = v - chroma;
  let rgb;
  if (hue < 60) rgb = [chroma, x, 0];
  else if (hue < 120) rgb = [x, chroma, 0];
  else if (hue < 180) rgb = [0, chroma, x];
  else if (hue < 240) rgb = [0, x, chroma];
  else if (hue < 300) rgb = [x, 0, chroma];
  else rgb = [chroma, 0, x];
  return rgb.map((channel) => (channel + m) * 255);
}

function linearChannel(value) {
  const channel = value / 255;
  return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
}

function relativeLuminance(rgb) {
  const [r, g, b] = rgb;
  return 0.2126 * linearChannel(r) + 0.7152 * linearChannel(g) + 0.0722 * linearChannel(b);
}

function contrastBetween(first, second) {
  const high = Math.max(first, second);
  const low = Math.min(first, second);
  return (high + 0.05) / (low + 0.05);
}

function customAccentVars(value) {
  const rgb = hexToRgb(value) || hexToRgb(CUSTOM_ACCENT_FALLBACK);
  const [r, g, b] = rgb;
  const luminance = relativeLuminance(rgb);
  const dark = contrastBetween(luminance, relativeLuminance([4, 26, 32]));
  const light = contrastBetween(luminance, 1);
  return {
    "--accent": rgbToHex(r, g, b),
    "--accent-soft": `rgba(${r}, ${g}, ${b}, 0.16)`,
    "--accent-glow": `rgba(${r}, ${g}, ${b}, 0.4)`,
    "--on-accent": dark >= light ? "#041a20" : "#ffffff",
  };
}

function applyCustomAccent(value) {
  const root = document.documentElement;
  for (const [key, cssValue] of Object.entries(customAccentVars(value))) {
    root.style.setProperty(key, cssValue);
  }
}

function saveAccentSoon() {
  clearTimeout(accentPicker.saveTimer);
  accentPicker.saveTimer = window.setTimeout(saveAccentNow, 200);
}

function saveAccentNow() {
  clearTimeout(accentPicker.saveTimer);
  savePreference("ui.accent", state.accent);
  savePreference("ui.accentCustom", state.accentCustom);
}

function updateAccentUi() {
  if (el.accentHex && document.activeElement !== el.accentHex) {
    el.accentHex.value = state.accentCustom;
  }
  if (el.accentValue) el.accentValue.value = String(Math.round(accentPicker.val * 100));
  if (el.accentPreview) el.accentPreview.style.background = state.accentCustom;
  if (el.accentCustomSwatch) el.accentCustomSwatch.style.background = state.accentCustom;
  if (el.accentHandle) {
    const radius = accentPicker.sat * 50;
    const angle = (accentPicker.hue * Math.PI) / 180;
    el.accentHandle.style.left = `${50 + Math.cos(angle) * radius}%`;
    el.accentHandle.style.top = `${50 + Math.sin(angle) * radius}%`;
  }
}

function drawAccentWheel() {
  if (!el.accentWheel) return;
  const canvas = el.accentWheel;
  const ctx = canvas.getContext("2d");
  const size = canvas.width;
  const radius = size / 2;
  const image = ctx.createImageData(size, size);
  const data = image.data;
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const dx = x - radius + 0.5;
      const dy = y - radius + 0.5;
      const distance = Math.hypot(dx, dy);
      const index = (y * size + x) * 4;
      if (distance > radius) {
        data[index + 3] = 0;
        continue;
      }
      const hue = (Math.atan2(dy, dx) * 180) / Math.PI;
      const saturation = Math.min(1, distance / radius);
      const [r, g, b] = hsvToRgb(hue, saturation, accentPicker.val);
      data[index] = r;
      data[index + 1] = g;
      data[index + 2] = b;
      data[index + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
}

function scheduleAccentWheel() {
  if (accentPicker.frame) return;
  accentPicker.frame = requestAnimationFrame(() => {
    accentPicker.frame = 0;
    drawAccentWheel();
  });
}

function renderAccentPicker() {
  const rgb = hexToRgb(state.accentCustom) || hexToRgb(CUSTOM_ACCENT_FALLBACK);
  state.accentCustom = rgbToHex(rgb[0], rgb[1], rgb[2]);
  const hsv = rgbToHsv(rgb[0], rgb[1], rgb[2]);
  accentPicker.hue = hsv.h;
  accentPicker.sat = hsv.s;
  accentPicker.val = hsv.v;
  updateAccentUi();
  drawAccentWheel();
}

function syncAccentPicker() {
  const [r, g, b] = hsvToRgb(accentPicker.hue, accentPicker.sat, accentPicker.val);
  state.accentCustom = rgbToHex(r, g, b);
  applyCustomAccent(state.accentCustom);
  updateAccentUi();
  saveAccentSoon();
}

function pickAccent(event) {
  const rect = el.accentWheel.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  const distance = Math.hypot(x, y);
  if (distance > 0.0001) {
    accentPicker.hue = ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
  }
  accentPicker.sat = Math.min(1, distance / 0.5);
  syncAccentPicker();
}

function selectCustomAccent() {
  if (state.accent === "custom" && !el.accentPicker.hidden) {
    el.accentPicker.hidden = true;
    return;
  }
  if (!hexToRgb(state.accentCustom)) {
    const current = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
    state.accentCustom = hexToRgb(current) ? current : CUSTOM_ACCENT_FALLBACK;
  }
  state.accent = "custom";
  applyTheme();
  el.accentPicker.hidden = false;
  renderAccentPicker();
  saveAccentNow();
}

function applyTheme() {
  const root = document.documentElement;
  if (!ACCENT_NAMES.has(state.accent)) state.accent = "green";
  if (state.accent === "custom") {
    const rgb = hexToRgb(state.accentCustom);
    state.accentCustom = rgb ? rgbToHex(rgb[0], rgb[1], rgb[2]) : CUSTOM_ACCENT_FALLBACK;
    applyCustomAccent(state.accentCustom);
  } else {
    ["--accent", "--accent-soft", "--accent-glow", "--on-accent"].forEach((key) => {
      root.style.removeProperty(key);
    });
  }
  root.dataset.accent = state.accent;
  root.dataset.base = state.base;
  el.accentChoices.querySelectorAll("[data-accent]").forEach((button) => {
    button.classList.toggle("active", button.dataset.accent === state.accent);
  });
  el.baseChoices.querySelectorAll("[data-base]").forEach((button) => {
    button.classList.toggle("active", button.dataset.base === state.base);
  });
  const customColor =
    state.accentCustom ||
    getComputedStyle(root).getPropertyValue("--accent").trim() ||
    CUSTOM_ACCENT_FALLBACK;
  if (el.accentCustomSwatch) el.accentCustomSwatch.style.background = customColor;
  if (el.accentPreview) el.accentPreview.style.background = customColor;
  if (!el.nowplaying.hidden) startSpectrum();
}

function accentRgb() {
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue("--accent")
    .trim();
  const match = /^#([0-9a-f]{6})$/i.exec(value);
  if (!match) return [34, 197, 94];
  const number = parseInt(match[1], 16);
  return [(number >> 16) & 255, (number >> 8) & 255, number & 255];
}

async function openSettings() {
  el.settingsModal.hidden = false;
  applyTheme();
  el.settingAutoLyrics.checked = state.autoLyrics;
  el.settingGenius.value = "";
  el.settingVersion.textContent = "";
  el.geniusHint.textContent = "Проверяю…";
  el.cacheHint.textContent = "…";
  el.lyricsCacheHint.textContent = "…";
  el.backupHint.textContent = "Считаю…";
  el.settingBackupClear.disabled = true;
  API.get("backups")
    .then((data) => {
      el.backupHint.textContent = data.count
        ? `${data.count} файлов · ${formatBytes(data.bytes)}`
        : "Копий нет";
      el.settingBackupClear.disabled = !data.count;
      state.backups = data;
    })
    .catch(() => {
      el.backupHint.textContent = "Не удалось посчитать";
    });
  try {
    const data = await API.get("diagnostics");
    state.diagnostics = data;
    el.settingVersion.textContent = `χορεία ${data.version}`;
    el.updateHint.textContent = `Версия ${data.version}`;
    el.settingUpdate.textContent = "Проверить";
    state.update = null;
    el.dataHint.textContent = data.data_dir;
    el.lyricsCacheHint.textContent = data.lyrics_cached
      ? `Хранится текстов: ${data.lyrics_cached} · ${formatBytes(data.lyrics_bytes)}`
      : "Сохранённых текстов нет";
    el.cacheHint.textContent = data.cache_bytes
      ? `Занято ${formatBytes(data.cache_bytes)}`
      : "Кэш пуст";
    el.geniusHint.textContent = {
      none: "Не задан — Genius не используется, обложки ищутся в iTunes, Deezer и Cover Art Archive",
      ok: "Токен действителен — Genius участвует в поиске обложек",
      invalid: "Токен не принят Genius (401) — удалите его или вставьте новый",
      error: "Не удалось проверить токен — нет связи с Genius",
    }[data.genius_state] || "Не задан — Genius не используется, обложки ищутся в iTunes, Deezer и Cover Art Archive";
  } catch (error) {
    el.geniusHint.textContent = "Не удалось прочитать настройки";
  }
}

function closeSettings() {
  el.settingsModal.hidden = true;
}

function setAutoLyrics(enabled) {
  state.autoLyrics = enabled;
  savePreference("ui.autoLyrics", enabled ? "1" : "0");
  if (enabled && state.currentId && !lyricsHaveText()) loadLyrics(state.currentId);
}

async function saveGeniusToken() {
  const value = el.settingGenius.value.trim();
  el.settingGeniusSave.disabled = true;
  try {
    await API.post("settings", { key: "genius_token", value });
    el.settingGenius.value = "";
    el.geniusHint.textContent = value
      ? "Токен действителен — Genius участвует в поиске обложек"
      : "Не задан — Genius не используется, обложки ищутся в iTunes, Deezer и Cover Art Archive";
    toast(value ? "Токен Genius сохранён" : "Токен Genius удалён");
  } catch (error) {
    el.geniusHint.textContent = error.message;
    toast("Токен не сохранён");
  } finally {
    el.settingGeniusSave.disabled = false;
  }
}

async function checkUpdates() {
  el.settingUpdate.disabled = true;
  el.settingUpdate.textContent = "Проверяю…";
  try {
    const data = await API.get("update/check");
    state.update = data;
    if (data.available) {
      el.updateHint.textContent = `Доступна версия ${data.latest} (у вас ${data.current})`;
      el.settingUpdate.textContent = "Обновить";
    } else {
      el.updateHint.textContent = `Последняя версия — ${data.latest || data.current}`;
      el.settingUpdate.textContent = "Проверить";
    }
  } catch (error) {
    el.updateHint.textContent = "Не удалось проверить обновления";
    el.settingUpdate.textContent = "Проверить";
  } finally {
    el.settingUpdate.disabled = false;
  }
}

async function applyUpdate() {
  const update = state.update;
  if (!update || !update.available) {
    await checkUpdates();
    return;
  }
  const agreed = await askConfirm(
    "Обновить приложение?",
    `Версия ${update.latest} будет скачана и установлена. Приложение закроется и запустится заново.`
  );
  if (!agreed) return;
  el.settingUpdate.disabled = true;
  el.settingUpdate.textContent = "Скачиваю…";
  try {
    await API.post("update/apply", {});
    toast("Обновление скачано — приложение перезапустится");
  } catch (error) {
    el.settingUpdate.disabled = false;
    el.settingUpdate.textContent = "Обновить";
    toast(`Не удалось обновить: ${error.message}`);
  }
}

async function clearBackups() {
  const agreed = await askConfirm(
    "Удалить резервные копии?",
    "Все файлы .bak в папках библиотеки будут удалены безвозвратно."
  );
  if (!agreed) return;
  el.settingBackupClear.disabled = true;
  try {
    const result = await API.del("backups");
    el.backupHint.textContent = "Копий нет";
    toast(
      result.removed
        ? `Удалено копий: ${result.removed} · ${formatBytes(result.freed)}`
        : "Копий не было"
    );
    if (!el.backupsModal.hidden) await openBackups();
  } catch (error) {
    toast("Не удалось удалить копии");
  }
}

function closeBackups() {
  el.backupsModal.hidden = true;
}

async function openBackups() {
  el.backupsModal.hidden = false;
  el.backupsList.innerHTML = '<div class="lyrics-search-empty">Считаю копии…</div>';
  try {
    const data = await API.get("backups/list");
    const items = data.items || [];
    if (!items.length) {
      el.backupsList.innerHTML =
        '<div class="lyrics-search-empty">Резервных копий нет. Они появляются после первой записи тегов.</div>';
      return;
    }
    el.backupsList.innerHTML = items
      .map(
        (item) => `<div class="backup-row">
          <div class="backup-main">
            <div class="backup-title">${escapeHtml(item.title || item.name)}</div>
            <div class="backup-meta">${escapeHtml(
              [item.artist, item.album].filter(Boolean).join(" · ") || item.name
            )} · ${formatBytes(item.size)} · ${new Date(item.mtime * 1000).toLocaleDateString("ru-RU")}</div>
          </div>
          <button type="button" class="ghost" data-restore-backup="${item.track_id}">Вернуть</button>
        </div>`
      )
      .join("");
  } catch (error) {
    el.backupsList.innerHTML =
      '<div class="lyrics-search-empty">Не удалось прочитать список копий</div>';
  }
}

async function restoreBackup(trackId) {
  const track = trackById(trackId) || state.editTracks.find((item) => item.id === trackId);
  const title = track?.title || "этого трека";
  const agreed = await askConfirm(
    "Вернуть исходную версию?",
    `Текущие теги и обложка трека «${title}» будут заменены данными из .bak. Сама копия останется на диске.`
  );
  if (!agreed) return;
  try {
    await API.post("backups/restore", { track_id: trackId });
    if (!el.editModal.hidden && state.editTracks[0]?.id === trackId) closeEditor();
    await refreshAfterEdit();
    await loadHome();
    if (!el.backupsModal.hidden) await openBackups();
    toast("Исходная версия восстановлена");
  } catch (error) {
    toast(`Не удалось восстановить: ${error.message}`);
  }
}

async function refreshEditorBackup(trackId) {
  el.editRestore.hidden = true;
  try {
    const data = await API.get(`tracks/${trackId}`);
    if (el.editModal.hidden || state.editTracks[0]?.id !== trackId) return;
    el.editRestore.hidden = !data.track?.has_backup;
  } catch (error) {
    /* no backup status is not fatal for the editor */
  }
}

async function clearLyricsCache() {
  const agreed = await askConfirm(
    "Удалить все тексты?",
    "Сохранённые и найденные тексты будут удалены. При включённом автопоиске они снова найдутся при воспроизведении."
  );
  if (!agreed) return;
  el.settingLyricsClear.disabled = true;
  try {
    const result = await API.del("lyrics");
    state.lyricsSkipped.clear();
    el.lyricsCacheHint.textContent = "Сохранённых текстов нет";
    toast(result.removed ? `Удалено текстов: ${result.removed}` : "Сохранённых текстов не было");
    if (state.currentId) {
      // Do not fetch again right now: the next play will search when enabled.
      state.lyrics = null;
      state.lyricLines = [];
      state.lyricIndex = -1;
      renderLyrics();
    }
  } catch (error) {
    toast("Не удалось очистить тексты");
  } finally {
    el.settingLyricsClear.disabled = false;
  }
}

async function clearThumbCache() {
  el.settingCacheClear.disabled = true;
  try {
    const result = await API.del("cache");
    el.cacheHint.textContent = "Кэш пуст";
    toast(result.removed ? `Освобождено ${formatBytes(result.freed)}` : "Кэш уже пуст");
  } catch (error) {
    toast("Не удалось очистить кэш");
  } finally {
    el.settingCacheClear.disabled = false;
  }
}

async function openDataFolder() {
  const path = state.diagnostics?.data_dir;
  if (!path) return;
  try {
    await API.post("reveal", { path });
  } catch (error) {
    toast("Папка не найдена");
  }
}

/* ------------------------------------------------------------ album cover */
function openAlbumCover() {
  if (state.view !== "album" || !state.collection?.album) {
    toast("Откройте альбом, чтобы сменить его обложку");
    return;
  }
  const tracks = state.collection.tracks || [];
  state.albumCover = {
    album: state.collection.album,
    artist: state.collection.artist || "",
    tracks,
    action: "keep",
    dataUrl: null,
  };
  const subtitle = state.collection.artist ? ` — ${state.collection.artist}` : "";
  el.coverAlbum.textContent = `${state.collection.album}${subtitle} · треков: ${tracks.length}`;
  el.coverFile.value = "";
  el.coverResults.hidden = true;
  el.coverResults.innerHTML = "";
  const preview = state.collection.cover_hash;
  setCoverDialogPreview(preview ? API.thumb(preview, 320) : "");
  el.coverHint.textContent = tracks.length
    ? "Обложка хранится в приложении, файлы и теги не меняются"
    : "В альбоме нет треков";
  el.coverSave.disabled = !tracks.length;
  el.coverModal.hidden = false;
}

function closeAlbumCover() {
  el.coverModal.hidden = true;
  el.coverResults.hidden = true;
  el.coverResults.innerHTML = "";
  state.albumCover = null;
}

function setCoverDialogPreview(url) {
  el.coverPreview.style.backgroundImage = url ? `url("${url}")` : "";
}

async function findAlbumCover() {
  const albumCover = state.albumCover;
  if (!albumCover) return;
  await runCoverSearch({
    artist: albumCover.artist,
    album: albumCover.album,
    title: albumCover.tracks[0]?.title || "",
    results: el.coverResults,
    hint: el.coverHint,
    button: el.coverFind,
  });
}

async function pickAlbumCover(key, button) {
  const albumCover = state.albumCover;
  if (!albumCover) return;
  try {
    const data = await API.get(`cover/${key}`);
    albumCover.action = "set";
    albumCover.dataUrl = data.cover;
    setCoverDialogPreview(data.cover);
    el.coverResults
      .querySelectorAll(".cover-choice")
      .forEach((node) => node.classList.toggle("active", node === button));
    el.coverHint.textContent = "Обложка сохранится в приложении после «Сохранить». Файлы не меняются.";
  } catch (error) {
    toast("Не удалось загрузить обложку");
  }
}

async function saveAlbumCover() {
  const albumCover = state.albumCover;
  if (!albumCover) return;
  if (albumCover.action === "keep") {
    closeAlbumCover();
    return;
  }
  el.coverSave.disabled = true;
  el.coverSave.textContent = "Сохраняю…";
  try {
    const payload = {
      album: albumCover.album,
      album_artist: albumCover.artist,
      action: albumCover.action,
    };
    if (albumCover.action === "set") payload.cover = albumCover.dataUrl;
    await API.post("album-cover", payload);
    closeAlbumCover();
    await refreshAfterEdit();
    toast(
      albumCover.action === "remove"
        ? "Обложка альбома сброшена"
        : "Обложка альбома сохранена в приложении"
    );
  } catch (error) {
    toast(`Не удалось записать обложку: ${error.message}`);
  } finally {
    el.coverSave.disabled = false;
    el.coverSave.textContent = "Сохранить";
  }
}

async function saveEditor(event) {
  event.preventDefault();
  const tracks = state.editTracks || [];
  if (!tracks.length) return;
  const multi = tracks.length > 1;
  const payload = {};
  el.editFields.querySelectorAll("input").forEach((input) => {
    const key = input.dataset.key;
    const value = input.value;
    if (!multi) {
      payload[key] = value;
      return;
    }
    const baseline = state.editBaseline[key];
    if ((baseline === null ? "" : baseline) !== value) payload[key] = value;
  });
  if (multi && !Object.keys(payload).length && state.editCover.action === "keep") {
    toast("Ничего не изменено");
    return;
  }
  payload.cover_action = state.editCover.action;
  if (!multi) payload.apply_to_album = state.editCover.action === "set" && el.editCoverAlbum.checked;
  if (state.editCover.action === "set" && state.editCover.dataUrl) {
    payload.cover = state.editCover.dataUrl;
  }

  el.editSave.disabled = true;
  el.editSave.textContent = "Сохраняю…";
  let done = 0;
  let albumUpdated = 0;
  try {
    for (const track of tracks) {
      const response = await API.post(`tracks/${track.id}`, payload);
      albumUpdated += response.album_updated || 0;
      done += 1;
    }
    closeEditor();
    await refreshAfterEdit();
    toast(
      done > 1
        ? `Записано треков: ${done}`
        : albumUpdated
          ? `Обложка записана во весь альбом, файлов: ${albumUpdated + 1}`
          : "Метаданные записаны, файл сохранён"
    );
  } catch (error) {
    toast(`Не удалось сохранить: ${error.message}`);
  } finally {
    el.editSave.disabled = false;
    el.editSave.textContent = "Сохранить";
  }
}

async function refreshAfterEdit() {
  await loadTracks();
  if (state.view === "folder" && state.collection?.path) {
    await openFolder(state.collection.path, false);
  } else if (state.view === "album" && state.collection?.album) {
    await openAlbum(state.collection.album, state.collection.artist);
  }
  syncTransport();
  await refreshPlayingTrack();
}

async function refreshPlayingTrack() {
  if (!state.currentId) return;
  let fresh =
    state.tracks.find((track) => track.id === state.currentId) ||
    state.collection?.tracks?.find((track) => track.id === state.currentId) ||
    null;
  try {
    const data = await API.get(`tracks/${state.currentId}`);
    if (data.track) fresh = data.track;
  } catch (error) {
    /* fall back to the row we already know */
  }
  if (!fresh) return;
  const snapshot = [fresh.title, fresh.artist, fresh.album, fresh.cover_hash, fresh.video_url].join("\u0000");
  if (snapshot === state.nowSnapshot) return;
  updateNow(fresh);
}

/* ---------------------------------------------------------------- lyrics */
async function loadLyrics(trackId) {
  state.lyrics = null;
  state.lyricLines = [];
  state.lyricIndex = -1;
  state.followPauseUntil = 0;
  try {
    const data = await API.get(`lyrics/${trackId}`);
    state.lyrics = data.lyrics;
  } catch (error) {
    state.lyrics = null;
  }
  if (!state.lyrics && state.autoLyrics && !state.lyricsSkipped.has(trackId)) {
    el.npLyrics.innerHTML = '<div class="lyrics-empty">Ищу текст…</div>';
    try {
      const found = await API.post(`lyrics/${trackId}/fetch`, {});
      state.lyrics = found.lyrics;
    } catch (error) {
      state.lyricsSkipped.add(trackId);
    }
  }
  renderLyrics();
}

function lyricsHaveText() {
  return Boolean(
    state.lyrics && ((state.lyrics.synced || "").trim() || (state.lyrics.plain || "").trim())
  );
}

let lyricsAnimToken = 0;

function slideLeftIntoPlace(first) {
  const last = el.npLeft.getBoundingClientRect();
  const shift = first.left - last.left;
  if (Math.abs(shift) < 1 || !el.npLeft.animate) return;
  el.npLeft.getAnimations().forEach((animation) => animation.cancel());
  el.npLeft.animate(
    [{ transform: `translateX(${shift}px)` }, { transform: "translateX(0)" }],
    { duration: 420, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
  );
}

async function applyLyricsVisibility(animated = true) {
  const hasText = lyricsHaveText();
  const shown = hasText && state.lyricsVisible;
  const wasShown = el.npBody.classList.contains("with-lyrics");


  if (shown === wasShown) return;

  const token = ++lyricsAnimToken;
  if (!animated) {
    el.npBody.classList.toggle("with-lyrics", shown);
    return;
  }

  if (!shown) {
    try {
      const fade = el.npRight.animate(
        [{ opacity: 1, transform: "translateX(0)" }, { opacity: 0, transform: "translateX(14px)" }],
        { duration: 200, easing: "ease", fill: "forwards" }
      );
      await fade.finished;
    } catch (error) {
      /* animation cancelled by a newer toggle */
    }
    if (token !== lyricsAnimToken) return;
    const first = el.npLeft.getBoundingClientRect();
    el.npBody.classList.remove("with-lyrics");
    slideLeftIntoPlace(first);
    return;
  }

  const first = el.npLeft.getBoundingClientRect();
  el.npBody.classList.add("with-lyrics");
  slideLeftIntoPlace(first);
  if (el.npRight.animate) {
    el.npRight.getAnimations().forEach((animation) => animation.cancel());
    el.npRight.animate(
      [{ opacity: 0, transform: "translateX(18px)" }, { opacity: 1, transform: "translateX(0)" }],
      { duration: 340, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
    );
  }
}

function toggleLyrics() {
  state.lyricsVisible = !state.lyricsVisible;
  savePreference("ui.lyricsVisible", state.lyricsVisible ? "1" : "0");
  applyLyricsVisibility();
}

function savePreference(key, value) {
  API.post("settings", { key, value }).catch(() => {});
}

async function loadPreferences() {
  try {
    const data = await API.get("preferences");
    const prefs = data.preferences || {};
    if (prefs["ui.lyricsVisible"] !== undefined) {
      state.lyricsVisible = prefs["ui.lyricsVisible"] !== "0";
    }
    if (prefs["ui.autoLyrics"] !== undefined) {
      state.autoLyrics = prefs["ui.autoLyrics"] !== "0";
    }
    if (prefs["ui.accent"] && ACCENT_NAMES.has(prefs["ui.accent"])) {
      state.accent = prefs["ui.accent"];
    }
    if (prefs["ui.accentCustom"]) {
      const rgb = hexToRgb(prefs["ui.accentCustom"]);
      if (rgb) state.accentCustom = rgbToHex(rgb[0], rgb[1], rgb[2]);
    }
    if (prefs["ui.base"]) state.base = prefs["ui.base"];
    if (prefs["ui.downloadFolder"]) state.onlineFolder = prefs["ui.downloadFolder"];
    if (prefs["ui.hiddenClips"]) {
      try {
        const saved = JSON.parse(prefs["ui.hiddenClips"]);
        if (Array.isArray(saved)) {
          state.hiddenClips = new Set(saved.filter((id) => Number.isInteger(id)));
        }
      } catch (error) {
        /* a broken hidden list must not block startup */
      }
    }
    if (prefs["ui.resumeTrack"]) {
      const id = Number(prefs["ui.resumeTrack"]);
      if (Number.isInteger(id)) state.resume.track = id;
    }
    if (prefs["ui.resumePosition"]) {
      state.resume.position = Math.max(0, Number(prefs["ui.resumePosition"]) || 0);
    }
    if (prefs["ui.queue"]) {
      try {
        const saved = JSON.parse(prefs["ui.queue"]);
        if (Array.isArray(saved) && saved.length) {
          state.queue = saved.filter((id) => Number.isInteger(id));
          state.queueIndex = -1;
        }
      } catch (error) {
        /* a broken saved queue must not block startup */
      }
    }
  } catch (error) {
    /* first launch: keep the defaults */
  }
  applyTheme();
  applyLyricsVisibility(false);
}

function renderLyrics() {
  const box = el.npLyrics;
  applyLyricsVisibility();
  if (!state.lyrics) {
    box.innerHTML = '<div class="lyrics-empty">Текста нет — нажмите кнопку текста внизу.</div>';
    return;
  }
  const synced = state.lyrics.synced;
  if (synced) {
    const lines = [];
    for (const raw of synced.split("\n")) {
      const match = raw.match(/^\[(\d{1,3}):(\d{1,2}(?:[.,]\d{1,3})?)\]\s*(.*)$/);
      if (match) {
        lines.push({
          time: Number(match[1]) * 60 + Number(match[2].replace(",", ".")),
          text: match[3].trim(),
        });
      }
    }
    state.lyricLines = lines;
    box.innerHTML = '<div class="lyrics-spacer"></div>' +
      lines
        .map((line) => `<div class="lyric-line" data-time="${line.time}">${escapeHtml(line.text || "♪")}</div>`)
        .join("") +
      '<div class="lyrics-spacer"></div>';
    state.lyricIndex = -1;
    syncLyric();
  } else {
    box.innerHTML = `<div class="lyrics-plain">${escapeHtml(state.lyrics.plain || "")}</div>`;
  }
}

function scrollToLine(index, smooth = true) {
  const nodes = el.npLyrics.querySelectorAll(".lyric-line");
  const node = nodes[index];
  if (!node) return;
  const containerRect = el.npLyrics.getBoundingClientRect();
  const nodeRect = node.getBoundingClientRect();
  const delta = nodeRect.top - containerRect.top;
  const top = el.npLyrics.scrollTop + delta - (el.npLyrics.clientHeight - node.clientHeight) / 2;
  el.npLyrics.scrollTo({ top, behavior: smooth ? "smooth" : "auto" });
}

function syncLyric() {
  if (!state.lyricLines.length) return;
  const current = el.audio.currentTime;
  let index = 0;
  for (let i = 0; i < state.lyricLines.length; i += 1) {
    if (state.lyricLines[i].time <= current) index = i;
    else break;
  }
  if (index === state.lyricIndex) return;
  state.lyricIndex = index;
  el.npLyrics.querySelectorAll(".lyric-line").forEach((node, i) => {
    node.classList.toggle("active", i === index);
  });
  if (!el.nowplaying.hidden && Date.now() >= state.followPauseUntil) {
    scrollToLine(index);
  }
}

function openLyricsEditor() {
  const track = trackById(state.currentId);
  if (!track) {
    toast("Сначала включите трек");
    return;
  }
  el.lyricsFile.textContent = `${track.artist || ""} — ${track.title || ""}`;
  el.lyricsText.value = state.lyrics ? state.lyrics.synced || state.lyrics.plain || "" : "";
  updateLyricsFormat();
  el.lyricsModal.hidden = false;
  requestAnimationFrame(() => el.lyricsText.focus());
}

function updateLyricsFormat() {
  const text = el.lyricsText.value;
  const timed = text.match(/^\[\d{1,3}:\d{1,2}(?:[.,]\d{1,3})?\]/gm) || [];
  const lines = text.split("\n").filter((line) => line.trim()).length;
  if (!lines) {
    el.lyricsFormat.textContent = "Можно вставить обычный текст или LRC — формат определится сам";
  } else if (timed.length) {
    el.lyricsFormat.textContent = `LRC: ${timed.length} строк с таймкодами — текст будет синхронизирован`;
  } else {
    el.lyricsFormat.textContent = `Обычный текст: ${lines} строк — без синхронизации`;
  }
}

function closeLyricsEditor() {
  el.lyricsModal.hidden = true;
}

async function saveLyrics(event) {
  event.preventDefault();
  if (!state.currentId) return;
  try {
    await API.post(`lyrics/${state.currentId}`, { text: el.lyricsText.value });
    closeLyricsEditor();
    await loadLyrics(state.currentId);
    toast("Текст сохранён");
  } catch (error) {
    toast(`Не удалось сохранить текст: ${error.message}`);
  }
}

async function clearLyrics() {
  if (!state.currentId) return;
  if (!(await askConfirm("Удалить текст?", "Текст будет удалён у этого трека."))) return;
  try {
    await API.del(`lyrics/${state.currentId}`);
    state.lyricsSkipped.add(state.currentId);
    closeLyricsEditor();
    await loadLyrics(state.currentId);
    toast("Текст удалён");
  } catch (error) {
    toast(`Не удалось удалить текст: ${error.message}`);
  }
}

async function findLyrics() {
  const trackId = state.currentId || state.editing?.id;
  if (!trackId) return;
  el.lyricsFind.disabled = true;
  el.lyricsFind.textContent = "Ищу…";
  try {
    const found = await API.post(`lyrics/${trackId}/fetch`, { force: true });
    state.lyrics = found.lyrics;
    state.lyricsSkipped.delete(trackId);
    el.lyricsText.value = found.lyrics.synced || found.lyrics.plain || "";
    renderLyrics();
    toast("Текст найден");
  } catch (error) {
    toast("Текст не найден");
  } finally {
    el.lyricsFind.disabled = false;
    el.lyricsFind.textContent = "Найти в интернете";
  }
}

/* ------------------------------------------------------- lyrics search */
function openLyricsSearch() {
  el.lyricsSearchModal.hidden = false;
  el.lyricsSearchInput.value = "";
  el.lyricsSearchResults.innerHTML =
    '<div class="lyrics-search-empty">Введите строку из текста песни</div>';
  requestAnimationFrame(() => el.lyricsSearchInput.focus());
}

function closeLyricsSearch() {
  el.lyricsSearchModal.hidden = true;
}

function searchSnippet(value) {
  return escapeHtml(value || "")
    .replace(/\u0001/g, "<mark>")
    .replace(/\u0002/g, "</mark>");
}

async function runLyricsSearch() {
  const query = el.lyricsSearchInput.value.trim();
  const sequence = ++state.lyricsSearchSeq;
  if (!query) {
    el.lyricsSearchResults.innerHTML =
      '<div class="lyrics-search-empty">Введите строку из текста песни</div>';
    return;
  }
  el.lyricsSearchResults.innerHTML = '<div class="lyrics-search-empty">Ищу…</div>';
  try {
    const data = await API.get("lyrics/search", { q: query });
    if (sequence !== state.lyricsSearchSeq) return;
    const results = data.results || [];
    if (!results.length) {
      el.lyricsSearchResults.innerHTML =
        '<div class="lyrics-search-empty">Ничего не найдено</div>';
      return;
    }
    el.lyricsSearchResults.innerHTML = results
      .map(
        (item) => `
        <button class="lyrics-result" data-lyrics-track="${item.id}">
          <span class="lyrics-result-cover">${
            item.cover_hash
              ? `<img loading="lazy" src="${API.thumb(item.cover_hash, 80)}" alt="">`
              : ""
          }</span>
          <span class="lyrics-result-main">
            <span class="lyrics-result-title">${escapeHtml(item.title || "Без названия")}</span>
            <span class="lyrics-result-artist">${escapeHtml(item.artist || "Неизвестный исполнитель")}${
              item.album ? ` · ${escapeHtml(item.album)}` : ""
            }</span>
            <span class="lyrics-result-snippet">${searchSnippet(item.snippet)}</span>
          </span>
        </button>`
      )
      .join("");
  } catch (error) {
    if (sequence !== state.lyricsSearchSeq) return;
    el.lyricsSearchResults.innerHTML =
      '<div class="lyrics-search-empty">Не удалось выполнить поиск</div>';
  }
}

/* ---------------------------------------------------------------- wiring */
el.view.addEventListener("click", async (event) => {
  const homeTrack = event.target.closest("[data-home-track]");
  if (homeTrack) {
    const ids = (homeTrack.dataset.homeIds || "")
      .split(",")
      .filter(Boolean)
      .map(Number);
    playHomeTrack(Number(homeTrack.dataset.homeTrack), ids, Number(homeTrack.dataset.homePosition || 0));
    return;
  }
  const homeMix = event.target.closest("[data-home-mix]");
  if (homeMix) {
    const ids = (homeMix.dataset.homeMix || "").split(",").filter(Boolean).map(Number);
    if (ids.length) playHomeTrack(ids[0], ids);
    return;
  }
  const homeLink = event.target.closest("[data-home-link]");
  if (homeLink) {
    switchView(homeLink.dataset.homeLink);
    return;
  }
  if (event.target.id === "online-go") {
    await searchOnline();
    return;
  }
  if (event.target.id === "online-folder") {
    await chooseOnlineFolder();
    return;
  }
  const download = event.target.closest("[data-download]");
  if (download) {
    await downloadOnline(download.dataset.download, download);
    return;
  }
  const keepDup = event.target.closest("[data-dup-keep]");
  if (keepDup) {
    await deleteDuplicateExtras(Number(keepDup.dataset.dupKeep));
    return;
  }
  if (event.target.id === "duplicates") {
    await openDuplicates();
    return;
  }
  const removeTrack = event.target.closest("[data-delete]");
  if (removeTrack) {
    event.stopPropagation();
    await deleteTrack(Number(removeTrack.dataset.delete));
    return;
  }
  const add = event.target.closest(".row-add");
  if (add) {
    event.stopPropagation();
    openAddMenu(add, Number(add.dataset.add));
    return;
  }
  if (event.target.id === "playlist-new") {
    createPlaylistPrompt();
    return;
  }
  if (event.target.id === "playlist-play") {
    if (state.queue.length) playTrack(state.queue[0]);
    return;
  }
  if (event.target.id === "playlist-delete" && state.playlist) {
    const playlistName = state.playlist.playlist.name;
    if (await askConfirm(`Удалить плейлист «${playlistName}»?`, "Треки останутся в библиотеке.")) {
      await API.del(`playlists/${state.playlist.playlist.id}`);
      state.playlist = null;
      renderPlaylists();
    }
    return;
  }
  const playlistRow = event.target.closest("[data-playlist]");
  if (playlistRow) {
    openPlaylist(Number(playlistRow.dataset.playlist));
    return;
  }
  if (event.target.id === "collection-back") {
    await folderBack();
    return;
  }
  if (event.target.id === "album-cover") {
    openAlbumCover();
    return;
  }
  if (event.target.id === "folder-new") {
    await createFolder();
    return;
  }
  if (event.target.id === "folders-add") {
    await addFolder();
    return;
  }
  if (event.target.id === "folder-upload") {
    await uploadTracks();
    return;
  }
  const subfolder = event.target.closest("[data-subfolder]");
  if (subfolder) {
    event.stopPropagation();
    await openFolder(subfolder.dataset.subfolder);
    return;
  }
  const albumCard = event.target.closest(".album-card");
  if (albumCard) {
    await openAlbum(albumCard.dataset.album, albumCard.dataset.artist);
    return;
  }
  const rescan = event.target.closest("[data-rescan]");
  if (rescan) {
    event.stopPropagation();
    API.post("scan", { path: rescan.dataset.rescan }).then(pollScan).catch(() => {});
    return;
  }
  const open = event.target.closest(".row-open");
  if (open) {
    event.stopPropagation();
    API.post("reveal", { path: open.dataset.open }).catch((error) => toast(`Не удалось открыть: ${error.message}`));
    return;
  }
  const remove = event.target.closest(".row-remove");
  if (remove) {
    event.stopPropagation();
    removeFolder(Number(remove.dataset.remove));
    return;
  }
  const edit = event.target.closest(".row-edit");
  if (edit) {
    event.stopPropagation();
    openEditor(Number(edit.dataset.edit));
    return;
  }
  const collectionRow = event.target.closest(".row[data-id]");
  if (collectionRow && (state.view === "folder" || state.view === "album")) {
    selectTrack(Number(collectionRow.dataset.id), event);
    return;
  }
  const row = event.target.closest(".row");
  if (!row) return;
  if (row.dataset.folder) {
    state.folderStack = [];
    await openFolder(row.dataset.folder);
    return;
  }
  if (row.dataset.id) {
    const id = Number(row.dataset.id);
    if (id === state.currentId) {
      togglePlay();
      return;
    }
    playTrack(id);
  }
});

el.nav.addEventListener("click", (event) => {
  const item = event.target.closest(".nav-item");
  if (item) switchView(item.dataset.view);
});

let searchTimer = null;
el.search.addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    state.query = el.search.value.trim();
    loadTracks();
  }, 220);
});

el.duplicates.addEventListener("click", openDuplicates);
el.sort.addEventListener("change", () => {
  state.sort = el.sort.value;
  loadTracks();
});

el.play.addEventListener("click", togglePlay);
el.prev.addEventListener("click", () => nextTrack(-1));
el.next.addEventListener("click", () => nextTrack(1));

el.shuffle.addEventListener("click", () => {
  state.shuffle = !state.shuffle;
  el.shuffle.classList.toggle("on", state.shuffle);
  toast(state.shuffle ? "Случайный порядок" : "Обычный порядок");
});

el.repeat.addEventListener("click", () => {
  state.repeat = state.repeat === "off" ? "all" : state.repeat === "all" ? "one" : "off";
  el.repeat.classList.toggle("on", state.repeat !== "off");
  el.repeat.textContent = state.repeat === "one" ? "↻¹" : "↻";
  toast(state.repeat === "off" ? "Повтор выключен" : state.repeat === "all" ? "Повтор списка" : "Повтор трека");
});

el.audio.addEventListener("play", syncPlayIcon);
el.audio.addEventListener("pause", syncPlayIcon);
el.audio.addEventListener("pause", () => saveResume(true));
el.audio.addEventListener("play", () => videoCommand("playVideo"));
el.audio.addEventListener("pause", () => videoCommand("pauseVideo"));
el.audio.addEventListener("loadedmetadata", syncTransport);
el.audio.addEventListener("durationchange", syncTransport);
el.audio.addEventListener("timeupdate", syncTransport);
el.audio.addEventListener("seeked", seekVideoToAudio);
el.audio.addEventListener("ended", () => nextTrack(1));
el.audio.addEventListener("error", () => toast("Не удалось воспроизвести файл"));
window.addEventListener("beforeunload", () => saveResume(true));

el.seek.addEventListener("input", () => {
  const duration = el.audio.duration || 0;
  if (duration) el.audio.currentTime = (Number(el.seek.value) / 1000) * duration;
});

el.volume.addEventListener("input", () => {
  el.audio.volume = Number(el.volume.value) / 100;
  el.mute.textContent = el.audio.volume === 0 ? "▯" : "▮";
});

el.mute.addEventListener("click", () => {
  el.audio.muted = !el.audio.muted;
  el.mute.textContent = el.audio.muted ? "▯" : "▮";
});

el.now.addEventListener("click", openNowPlaying);
el.npExit.addEventListener("click", closeNowPlaying);
el.nowplaying.addEventListener("click", (event) => {
  if (event.target === el.nowplaying || event.target === el.npBackdrop) closeNowPlaying();
});

el.npPlay.addEventListener("click", togglePlay);
el.npPrev.addEventListener("click", () => nextTrack(-1));
el.npNext.addEventListener("click", () => nextTrack(1));
el.npShuffle.addEventListener("click", () => el.shuffle.click());
el.npRepeat.addEventListener("click", () => el.repeat.click());
el.npSeek.addEventListener("input", () => {
  const duration = el.audio.duration || 0;
  if (duration) el.audio.currentTime = (Number(el.npSeek.value) / 1000) * duration;
});
el.npVolume.addEventListener("input", () => {
  el.audio.volume = Number(el.npVolume.value) / 100;
  el.volume.value = el.npVolume.value;
});
el.npMute.addEventListener("click", () => {
  el.audio.muted = !el.audio.muted;
  syncTransport();
});

el.editCurrent.addEventListener("click", () => openEditor(state.currentId));
el.editForm.addEventListener("submit", saveEditor);
el.editClose.addEventListener("click", closeEditor);
el.editCancel.addEventListener("click", closeEditor);

el.editCoverPick.addEventListener("click", () => el.editCoverFile.click());
el.editCoverFile.addEventListener("change", () => {
  const file = el.editCoverFile.files && el.editCoverFile.files[0];
  if (!file) return;
  if (file.size > 12_000_000) {
    toast("Файл больше 12 МБ — уменьшите обложку");
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    const dataUrl = String(reader.result);
    state.editCover = { action: "set", dataUrl };
    setEditCoverPreview(dataUrl);
    el.editCoverHint.textContent = file.name;
  };
  reader.readAsDataURL(file);
});
el.editCoverRemove.addEventListener("click", () => {
  state.editCover = { action: "remove", dataUrl: null };
  setEditCoverPreview("");
  el.editCoverHint.textContent = "Обложка будет удалена из файла";
});
el.editCoverFind.addEventListener("click", findCoverOnline);
el.editCoverResults.addEventListener("click", (event) => {
  const choice = event.target.closest("[data-key]");
  if (choice) pickOnlineCover(choice.dataset.key, choice);
});

el.coverFind.addEventListener("click", findAlbumCover);
el.coverResults.addEventListener("click", (event) => {
  const choice = event.target.closest("[data-key]");
  if (choice) pickAlbumCover(choice.dataset.key, choice);
});
el.coverPick.addEventListener("click", () => el.coverFile.click());
el.coverRemove.addEventListener("click", () => {
  if (!state.albumCover) return;
  state.albumCover.action = "remove";
  state.albumCover.dataUrl = null;
  setCoverDialogPreview("");
  el.coverResults.querySelectorAll(".cover-choice").forEach((node) => node.classList.remove("active"));
  el.coverHint.textContent = "Обложка вернётся к картинке из файлов";
});
el.coverFile.addEventListener("change", () => {
  const file = el.coverFile.files && el.coverFile.files[0];
  if (!file || !state.albumCover) return;
  if (file.size > 12_000_000) {
    toast("Файл больше 12 МБ — уменьшите обложку");
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    const dataUrl = String(reader.result);
    state.albumCover.action = "set";
    state.albumCover.dataUrl = dataUrl;
    setCoverDialogPreview(dataUrl);
    el.coverResults.querySelectorAll(".cover-choice").forEach((node) => node.classList.remove("active"));
    el.coverHint.textContent = file.name;
  };
  reader.readAsDataURL(file);
});
el.coverSave.addEventListener("click", saveAlbumCover);
el.coverCancel.addEventListener("click", closeAlbumCover);
el.coverClose.addEventListener("click", closeAlbumCover);
function bindBackdropClose(modal, close) {
  let pressed = false;
  modal.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    pressed = event.target === modal;
  });
  modal.addEventListener("click", (event) => {
    if (pressed && event.target === modal) close();
    pressed = false;
  });
}

bindBackdropClose(el.coverModal, closeAlbumCover);

el.openSettings.addEventListener("click", openSettings);
el.settingsClose.addEventListener("click", closeSettings);
el.settingsDone.addEventListener("click", closeSettings);
bindBackdropClose(el.settingsModal, closeSettings);
el.settingAutoLyrics.addEventListener("change", () => setAutoLyrics(el.settingAutoLyrics.checked));
el.accentChoices.addEventListener("click", (event) => {
  const button = event.target.closest("[data-accent]");
  if (!button) return;
  if (button.dataset.accent === "custom") {
    selectCustomAccent();
    return;
  }
  state.accent = button.dataset.accent;
  el.accentPicker.hidden = true;
  savePreference("ui.accent", state.accent);
  applyTheme();
});

el.accentWheel.addEventListener("pointerdown", (event) => {
  event.preventDefault();
  accentPicker.dragging = true;
  el.accentWheel.setPointerCapture(event.pointerId);
  pickAccent(event);
});
el.accentWheel.addEventListener("pointermove", (event) => {
  if (accentPicker.dragging) pickAccent(event);
});
["pointerup", "pointercancel"].forEach((name) => {
  el.accentWheel.addEventListener(name, () => {
    if (!accentPicker.dragging) return;
    accentPicker.dragging = false;
    saveAccentNow();
  });
});

el.accentValue.addEventListener("input", () => {
  accentPicker.val = Number(el.accentValue.value) / 100;
  syncAccentPicker();
  scheduleAccentWheel();
});
el.accentValue.addEventListener("change", saveAccentNow);

el.accentHex.addEventListener("input", () => {
  const rgb = hexToRgb(el.accentHex.value);
  if (!rgb) return;
  const hsv = rgbToHsv(rgb[0], rgb[1], rgb[2]);
  accentPicker.hue = hsv.h;
  accentPicker.sat = hsv.s;
  accentPicker.val = hsv.v;
  syncAccentPicker();
  scheduleAccentWheel();
});
el.accentHex.addEventListener("blur", () => {
  el.accentHex.value = state.accentCustom;
  if (state.accent === "custom") saveAccentNow();
});
el.accentHex.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    el.accentHex.blur();
  }
});
el.baseChoices.addEventListener("click", (event) => {
  const button = event.target.closest("[data-base]");
  if (!button) return;
  state.base = button.dataset.base;
  savePreference("ui.base", state.base);
  applyTheme();
});
el.settingGeniusSave.addEventListener("click", saveGeniusToken);
el.settingGenius.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    saveGeniusToken();
  }
});
el.settingCacheClear.addEventListener("click", clearThumbCache);
el.settingLyricsClear.addEventListener("click", clearLyricsCache);
el.settingDataOpen.addEventListener("click", openDataFolder);
bindBackdropClose(el.editModal, closeEditor);

el.askOk.addEventListener("click", () => {
  closeAsk(state.askMode === "text" ? el.askInput.value.trim() : true);
});
el.askCancel.addEventListener("click", () => {
  closeAsk(state.askMode === "text" ? null : false);
});
el.askInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    el.askOk.click();
  }
});
bindBackdropClose(el.askModal, () => closeAsk(state.askMode === "text" ? null : false));

el.selectionEdit.addEventListener("click", () => openEditorFor([...state.selection]));
el.selectionPlay.addEventListener("click", () => {
  const ids = [...state.selection];
  if (!ids.length) return;
  state.queue = ids;
  state.queueIndex = 0;
  state.history = [];
  playTrack(ids[0]);
});
el.selectionClear.addEventListener("click", () => {
  state.selection = new Set();
  state.lastSelected = null;
  updateSelection();
});
el.selectionDelete.addEventListener("click", deleteTracksFromSelection);

el.queueToggle.addEventListener("click", toggleQueue);
el.queueClose.addEventListener("click", toggleQueue);
el.queueList.addEventListener("click", (event) => {
  const remove = event.target.closest("[data-queue-remove]");
  if (remove) {
    removeQueueItem(Number(remove.dataset.queueRemove));
    return;
  }
  const next = event.target.closest("[data-queue-next]");
  if (next) {
    playQueueNext(Number(next.dataset.queueNext));
    return;
  }
  const row = event.target.closest("[data-queue-index]");
  if (row) playQueueItem(Number(row.dataset.queueIndex));
});
let queueDragIndex = null;
el.queueList.addEventListener("dragstart", (event) => {
  const row = event.target.closest("[data-queue-index]");
  if (!row) return;
  queueDragIndex = Number(row.dataset.queueIndex);
  row.classList.add("dragging");
});
el.queueList.addEventListener("dragend", (event) => {
  event.target.closest("[data-queue-index]")?.classList.remove("dragging");
  queueDragIndex = null;
});
el.queueList.addEventListener("dragover", (event) => {
  event.preventDefault();
});
el.queueList.addEventListener("drop", (event) => {
  event.preventDefault();
  const row = event.target.closest("[data-queue-index]");
  if (!row || queueDragIndex === null) return;
  moveQueueItem(queueDragIndex, Number(row.dataset.queueIndex));
  queueDragIndex = null;
});

let playlistDragIndex = null;
el.view.addEventListener("dragstart", (event) => {
  if (state.view !== "playlist") return;
  const row = event.target.closest("[data-playlist-index]");
  if (!row) return;
  playlistDragIndex = Number(row.dataset.playlistIndex);
  row.classList.add("dragging");
});
el.view.addEventListener("dragend", (event) => {
  event.target.closest("[data-playlist-index]")?.classList.remove("dragging");
  playlistDragIndex = null;
});
el.view.addEventListener("dragover", (event) => {
  if (state.view === "playlist" && playlistDragIndex !== null) event.preventDefault();
});
el.view.addEventListener("drop", async (event) => {
  if (state.view !== "playlist" || playlistDragIndex === null) return;
  const row = event.target.closest("[data-playlist-index]");
  const source = playlistDragIndex;
  playlistDragIndex = null;
  if (!row) return;
  event.preventDefault();
  const target = Number(row.dataset.playlistIndex);
  const playlistId = state.playlist?.playlist?.id;
  if (!playlistId || source === target) return;
  try {
    await API.post(`playlists/${playlistId}/move`, { from: source, to: target });
    await openPlaylist(playlistId);
  } catch (error) {
    toast("Не удалось изменить порядок");
  }
});

el.settingBackupClear.addEventListener("click", clearBackups);
el.backupsOpen.addEventListener("click", () => {
  closeSettings();
  openBackups();
});
bindBackdropClose(el.backupsModal, closeBackups);
el.backupsClose.addEventListener("click", closeBackups);
el.backupsDone.addEventListener("click", closeBackups);
el.backupsList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-restore-backup]");
  if (button) restoreBackup(Number(button.dataset.restoreBackup));
});
el.editRestore.addEventListener("click", () => {
  const id = state.editTracks[0]?.id;
  if (id) restoreBackup(id);
});
el.settingUpdate.addEventListener("click", () => {
  if (state.update?.available) applyUpdate();
  else checkUpdates();
});
el.npMore.addEventListener("click", () => openNowMenu(el.npMore));
el.lyricsText.addEventListener("input", updateLyricsFormat);
el.uploadFiles.addEventListener("change", async () => {
  const files = [...el.uploadFiles.files];
  el.uploadFiles.value = "";
  if (files.length) await handleUpload(files);
});
loadPreferences();

let dragDepth = 0;

function draggingFiles(event) {
  return Array.from(event.dataTransfer?.types || []).includes("Files");
}

window.addEventListener("dragenter", (event) => {
  if (!draggingFiles(event)) return;
  dragDepth += 1;
  el.dropOverlay.hidden = false;
});
window.addEventListener("dragover", (event) => {
  if (!draggingFiles(event)) return;
  event.preventDefault();
});
window.addEventListener("dragleave", () => {
  dragDepth = Math.max(0, dragDepth - 1);
  if (!dragDepth) el.dropOverlay.hidden = true;
});
window.addEventListener("drop", async (event) => {
  if (!draggingFiles(event)) return;
  event.preventDefault();
  dragDepth = 0;
  el.dropOverlay.hidden = true;
  const files = [...(event.dataTransfer?.files || [])].filter((file) =>
    /\.(mp3|flac|m4a|m4b|mp4|ogg|oga|opus|aac|wav)$/i.test(file.name)
  );
  if (!files.length) {
    toast("Это не аудиофайлы — папку целиком добавьте в разделе «Папки»");
    return;
  }
  const folder =
    state.view === "folder" && state.collection?.path
      ? state.collection.path
      : state.folders[0]?.path;
  if (!folder) {
    toast("Сначала добавьте папку в библиотеку");
    return;
  }
  await handleUpload(files, folder);
});

window.addEventListener("focus", () => {
  refreshCurrentView();
});
setInterval(() => {
  refreshCurrentView();
}, 8000);

el.lyricsForm.addEventListener("submit", saveLyrics);
el.lyricsClose.addEventListener("click", closeLyricsEditor);
el.lyricsCancel.addEventListener("click", closeLyricsEditor);
el.lyricsClear.addEventListener("click", clearLyrics);
el.lyricsFind.addEventListener("click", findLyrics);
bindBackdropClose(el.lyricsModal, closeLyricsEditor);

el.lyricsSearchOpen.addEventListener("click", openLyricsSearch);
el.lyricsSearchClose.addEventListener("click", closeLyricsSearch);
bindBackdropClose(el.lyricsSearchModal, closeLyricsSearch);
let lyricsSearchTimer = null;
el.lyricsSearchInput.addEventListener("input", () => {
  clearTimeout(lyricsSearchTimer);
  lyricsSearchTimer = setTimeout(runLyricsSearch, 240);
});
el.lyricsSearchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    clearTimeout(lyricsSearchTimer);
    runLyricsSearch();
  }
});
el.lyricsSearchResults.addEventListener("click", (event) => {
  const result = event.target.closest("[data-lyrics-track]");
  if (!result) return;
  const id = Number(result.dataset.lyricsTrack);
  closeLyricsSearch();
  playTrack(id);
});

el.miniToggle.addEventListener("click", () => setMiniMode(true));
el.miniExpand.addEventListener("click", () => setMiniMode(false));
el.miniPlay.addEventListener("click", togglePlay);
el.miniPrev.addEventListener("click", () => nextTrack(-1));
el.miniNext.addEventListener("click", () => nextTrack(1));
el.miniSeek.addEventListener("input", () => {
  const duration = el.audio.duration || 0;
  if (duration) el.audio.currentTime = (Number(el.miniSeek.value) / 1000) * duration;
});

el.npLyrics.addEventListener("wheel", () => {
  state.followPauseUntil = Date.now() + 3000;
}, { passive: true });
el.npLyrics.addEventListener("touchmove", () => {
  state.followPauseUntil = Date.now() + 3000;
}, { passive: true });
el.npLyrics.addEventListener("click", (event) => {
  const line = event.target.closest(".lyric-line");
  if (!line || line.dataset.time === undefined) return;
  el.audio.currentTime = Number(line.dataset.time);
  syncLyric();
});

document.addEventListener("keydown", (event) => {
  if (event.ctrlKey && event.code === "KeyM") {
    event.preventDefault();
    setMiniMode(!document.body.classList.contains("mini"));
    return;
  }
  if (event.target instanceof HTMLInputElement || event.target instanceof HTMLSelectElement) return;
  if (event.code === "Space") { event.preventDefault(); togglePlay(); }
  if (event.code === "ArrowRight") { event.preventDefault(); el.audio.currentTime += 5; }
  if (event.code === "ArrowLeft") { event.preventDefault(); el.audio.currentTime -= 5; }
  if (event.code === "KeyN") nextTrack(1);
  if (event.code === "KeyP") nextTrack(-1);
  if (event.code === "KeyM") { el.audio.muted = !el.audio.muted; setIcon(el.mute, el.audio.muted ? "mute" : "volume"); setIcon(el.npMute, el.audio.muted ? "mute" : "volume"); }
  if (event.code === "KeyL") toggleLyrics();
  if (event.code === "Escape") {
    if (document.body.classList.contains("mini")) {
      setMiniMode(false);
      return;
    }
    if (!el.askModal.hidden) closeAsk(state.askMode === "text" ? null : false);
    else if (!el.settingsModal.hidden) closeSettings();
    else if (!el.coverModal.hidden) closeAlbumCover();
    else if (!el.lyricsModal.hidden) closeLyricsEditor();
    else if (!el.lyricsSearchModal.hidden) closeLyricsSearch();
    else if (!el.backupsModal.hidden) closeBackups();
    else if (!el.editModal.hidden) closeEditor();
    else if (!el.queuePanel.hidden) toggleQueue();
    else closeNowPlaying();
  }
  if (event.key === "/") { event.preventDefault(); el.search.focus(); }
});

if ("mediaSession" in navigator) {
  navigator.mediaSession.setActionHandler("play", () => el.audio.play());
  navigator.mediaSession.setActionHandler("pause", () => el.audio.pause());
  navigator.mediaSession.setActionHandler("nexttrack", () => nextTrack(1));
  navigator.mediaSession.setActionHandler("previoustrack", () => nextTrack(-1));
  navigator.mediaSession.setActionHandler("seekbackward", () => {
    el.audio.currentTime = Math.max(0, el.audio.currentTime - 10);
  });
  navigator.mediaSession.setActionHandler("seekforward", () => {
    el.audio.currentTime = Math.min(el.audio.duration || 0, el.audio.currentTime + 10);
  });
  navigator.mediaSession.setActionHandler("stop", () => el.audio.pause());
}

el.audio.volume = 0.8;

loadFolders();
loadTracks();
switchView("home");
