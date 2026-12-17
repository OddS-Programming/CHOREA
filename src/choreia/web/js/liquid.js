/* Liquid Stage — full stage UI for χορεία, wired to the real audio engine and library.
   Classic stays the default. Everything renders only while html[data-style="liquid"]. */
(() => {
  "use strict";

  const root = document.documentElement;
  const STYLE_KEY = "ui.style";
  const HOTKEYS_KEY = "ui.hotkeys";
  const ICON_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  const ICON_PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h4v16H7zm6 0h4v16h-4z"/></svg>';
  const ICON_VOLUME = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z"/></svg>';
  const ICON_MUTE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4zm12.7.3-1.4 1.4 1.6 1.6-1.6 1.6 1.4 1.4 1.6-1.6 1.6 1.6 1.4-1.4-1.6-1.6 1.6-1.6-1.4-1.4-1.6 1.6z"/></svg>';
  const SVGS = {
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.5 4a6.5 6.5 0 1 0 3.9 11.7l4.9 4.9 1.4-1.4-4.9-4.9A6.5 6.5 0 0 0 10.5 4zm0 2a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9z"/></svg>',
    home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10.7 12 4l8 6.7V20h-5.2v-6H9.2v6H4z"/></svg>',
    library: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v2H4zm0 5h11v2H4zm0 5h16v2H4z"/></svg>',
    queue: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h12v2H4zm0 5h12v2H4zm0 5h8v2H4zm13-7v9.2a2.6 2.6 0 1 0 2 2.5V9h2V6h-2v3z"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.4 5 12 10.6 17.6 5 19 6.4 13.4 12 19 17.6 17.6 19 12 13.4 6.4 19 5 17.6 10.6 12 5 6.4z"/></svg>',
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h2v14H6zm2 7 12-7v14z"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 5h2v14h-2zM4 5l12 7-12 7z"/></svg>',
    gear: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.14 12.94a7.43 7.43 0 0 0 0-1.88l2-1.54a.5.5 0 0 0 .12-.64l-1.9-3.28a.5.5 0 0 0-.6-.22l-2.39.96a7.3 7.3 0 0 0-1.62-.94l-.36-2.54a.5.5 0 0 0-.5-.42H10a.5.5 0 0 0-.5.42L9.14 5.4a7.3 7.3 0 0 0-1.62.94L5.13 5.38a.5.5 0 0 0-.6.22L2.63 8.88a.5.5 0 0 0 .12.64l2 1.54a7.43 7.43 0 0 0 0 1.88l-2 1.54a.5.5 0 0 0-.12.64l1.9 3.28a.5.5 0 0 0 .6.22l2.39-.96a7.3 7.3 0 0 0 1.62.94l.36 2.54a.5.5 0 0 0 .5.42h4a.5.5 0 0 0 .5-.42l.36-2.54a7.3 7.3 0 0 0 1.62-.94l2.39.96a.5.5 0 0 0 .6-.22l1.9-3.28a.5.5 0 0 0-.12-.64ZM12 15.6A3.6 3.6 0 1 1 15.6 12 3.6 3.6 0 0 1 12 15.6Z"/></svg>',
    dots: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>',
    eyeOff: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78 3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z"/></svg>',
    eye: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>',
    folder: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-8l-2-2z"/></svg>',
    playlist: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h12v2H4zm0 5h12v2H4zm0 5h8v2H4zm13-7v9.2a2.6 2.6 0 1 0 2 2.5V9h2V6h-2v3z"/></svg>',
  };
  const MI = {
    shuffle: '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>',
    repeat: '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>',
    text: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h11M4 18h8"/></svg>',
    edit: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    tag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="1.4"/></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    globe: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><line x1="3" y1="12" x2="21" y2="12"/><path d="M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    folder: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>',
    filePlus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/></svg>',
    eyeOff: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>',
    gear: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    layout: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/></svg>',
  };
  const NO_COVER = {
    theme: "ice",
    accent: "#1b4dff",
    accentInk: "#ffffff",
    blob1: "#06080b",
    blob2: "#1b4dff",
    blob3: "#bdeff7",
  };

  let style = "classic";
  let fieldEl = null;
  let fieldCoverEls = null;
  let activeCoverSlot = 0;
  let fieldCoverHash = "";
  let fieldCoverSeq = 0;
  let stageEl = null;
  let L = {};
  let lqModal = null;
  let lqOpener = null;
  let lqMenuOpen = false;
  let closeTimer = 0;
  let closeToken = 0;
  let stagePicker = null;
  let hotkeysEnabled = true;
  let modalReturnFocus = null;
  let classicModalWasOpen = false;
  let pendingLyricRowFocus = false;
  let lyricsFollowPauseUntil = 0;

  let immersive = false;
  let hintTimer = 0;
  let idleTimer = 0;

  let paletteKey = "";
  let paletteSeq = 0;
  let paletteCache = new Map();

  let stageKey = "";
  let nextKey = "";
  let tracksKey = "";
  let queueKey = "";
  let libraryQuery = "";
  let lastPlayState = null;
  let lastMuted = null;
  let lastTimeText = "";
  let progressDragging = false;
  let rafId = 0;
  let lastSyncAt = 0;

  let lqTab = "tracks";
  let libDrill = null;
  let libFolderStack = [];
  let libCache = { albums: null, folders: null, playlists: null };
  let libReq = 0;
  let libRescanTimer = 0;
  let onlineState = { query: "", searched: false, loading: false, error: "", results: [] };
  let onlineSeq = 0;
  const stageOnlineDownloads = new Map();
  const stageOnlineDone = new Set();
  let stageOnlineTimer = 0;

  let lyricsRef;
  let lyricsOwner = undefined;
  let lyricsParsed = null;
  let lyricsVersion = 0;
  let currentLyricIndex = -1;
  let heroRoll = { version: -1, mode: "empty", index: -1 };
  let overlayRoll = { version: -1, mode: "empty", index: -1 };

  /* ------------------------------------------------------------ color math */
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[ch]));

  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const l = (max + min) / 2;
    let h = 0;
    let s = 0;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
      else if (max === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h /= 6;
    }
    return [h * 360, s, l];
  }

  function hslToRgb(h, s, l) {
    h = (((h % 360) + 360) % 360) / 360;
    if (s <= 0) {
      const v = Math.round(l * 255);
      return [v, v, v];
    }
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    const hue = (t) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };
    return [Math.round(hue(h + 1 / 3) * 255), Math.round(hue(h) * 255), Math.round(hue(h - 1 / 3) * 255)];
  }

  function rgbToHex([r, g, b]) {
    return "#" + [r, g, b].map((v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, "0")).join("");
  }

  function hexToRgb(hex) {
    const match = /^#?([0-9a-f]{6})$/i.exec(String(hex).trim());
    if (!match) return [0, 0, 0];
    const value = parseInt(match[1], 16);
    return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
  }

  function rgba(hex, alpha) {
    const [r, g, b] = hexToRgb(hex);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function relativeLuminance([r, g, b]) {
    const channel = (value) => {
      const v = value / 255;
      return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
  }

  function contrast(first, second) {
    const a = relativeLuminance(first);
    const b = relativeLuminance(second);
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  }

  function averagePixels(list) {
    let r = 0, g = 0, b = 0, s = 0, l = 0, lum = 0, hx = 0, hy = 0;
    for (const p of list) {
      r += p.r; g += p.g; b += p.b;
      s += p.s; l += p.l; lum += p.lum;
      const rad = (p.h * Math.PI) / 180;
      hx += Math.cos(rad) * p.s;
      hy += Math.sin(rad) * p.s;
    }
    const n = Math.max(1, list.length);
    if (Math.abs(hx) + Math.abs(hy) < 1e-6) { hx = 1; hy = 0; }
    const h = ((Math.atan2(hy, hx) * 180) / Math.PI + 360) % 360;
    return { r: r / n, g: g / n, b: b / n, h, s: s / n, l: l / n, lum: lum / n };
  }

  function readImageData(src) {
    return new Promise((resolve) => {
      const image = new Image();
      image.decoding = "async";
      image.onload = () => {
        try {
          const size = 36;
          const canvas = document.createElement("canvas");
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext("2d", { willReadFrequently: true });
          ctx.drawImage(image, 0, 0, size, size);
          resolve(ctx.getImageData(0, 0, size, size).data);
        } catch (error) {
          resolve(null);
        }
      };
      image.onerror = () => resolve(null);
      image.src = src;
    });
  }

  function buildPalette(data) {
    const pixels = [];
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 128) continue;
      const r = data[i], g = data[i + 1], b = data[i + 2];
      const [h, s, l] = rgbToHsl(r, g, b);
      pixels.push({ r, g, b, h, s, l, lum: relativeLuminance([r, g, b]) });
    }
    if (!pixels.length) return null;
    const count = pixels.length;
    const avg = averagePixels(pixels);
    const sorted = [...pixels].sort((a, b) => a.lum - b.lum);
    const edge = Math.max(1, Math.round(count * 0.12));
    const dark = averagePixels(sorted.slice(0, edge));
    const light = averagePixels(sorted.slice(count - edge));
    const vivid = pixels.filter((p) => p.s >= 0.35 && p.l >= 0.18 && p.l <= 0.86);
    const vividRatio = vivid.length / count;
    const buckets = new Map();
    for (const p of vivid) {
      const key = Math.floor(p.h / 30) % 12;
      if (!buckets.has(key)) buckets.set(key, []);
      buckets.get(key).push(p);
    }
    const bucketList = [...buckets.values()].sort((a, b) => b.length - a.length);
    const vividMain = bucketList.length ? averagePixels(bucketList[0]) : null;
    let secondary = null;
    if (vividMain) {
      for (const bucket of bucketList.slice(1)) {
        const candidate = averagePixels(bucket);
        const diff = Math.abs(candidate.h - vividMain.h);
        if (Math.min(diff, 360 - diff) >= 45) { secondary = candidate; break; }
      }
    }

    const lightCover = avg.lum > 0.5;
    const warm = avg.r - avg.b > 14;
    let theme;
    if (lightCover) theme = warm && (vividRatio < 0.22 || !vividMain) ? "bone" : "ice";
    else theme = vividRatio > 0.06 && vividMain ? "holo" : "ash";

    if (theme === "ice") {
      let h = vividMain ? vividMain.h : 226;
      let s = vividMain ? clamp(vividMain.s, 0.66, 0.96) : 0.9;
      let l = vividMain ? clamp(vividMain.l, 0.38, 0.46) : 0.55;
      let accentRgb = vividMain ? hslToRgb(h, s, l) : [27, 77, 255];
      for (let guard = 0; guard < 14 && contrast(accentRgb, [237, 242, 245]) < 4.5; guard += 1) {
        l = Math.max(0.22, l - 0.025);
        accentRgb = hslToRgb(h, s, l);
      }
      const accent = vividMain ? rgbToHex(accentRgb) : "#1b4dff";
      const accentInk = contrast([255, 255, 255], accentRgb) >= contrast([8, 10, 13], accentRgb) ? "#ffffff" : "#080a0d";
      return {
        theme, accent, accentInk,
        blob1: rgbToHex(hslToRgb(dark.h, clamp(dark.s, 0.08, 0.42), clamp(dark.l, 0.04, 0.1))),
        blob2: accent,
        blob3: rgbToHex(hslToRgb(vividMain ? h : 196, clamp(vividMain ? s * 0.6 : 0.45, 0.28, 0.6), clamp(light.l + 0.04, 0.86, 0.94))),
      };
    }

    if (theme === "bone") {
      return {
        theme, accent: "#0d0c0b", accentInk: "#f7f3eb",
        blob1: rgbToHex(hslToRgb(dark.h, clamp(dark.s, 0.04, 0.22), clamp(dark.l, 0.04, 0.09))),
        blob2: rgbToHex(hslToRgb(avg.h, clamp(avg.s, 0.05, 0.2), 0.24)),
        blob3: rgbToHex(hslToRgb(light.h, clamp(light.s, 0.08, 0.3), 0.9)),
      };
    }

    if (theme === "holo") {
      const h = vividMain.h;
      const s = clamp(Math.max(vividMain.s, secondary ? secondary.s : 0, 0.72), 0.72, 1);
      let l = clamp(vividMain.l, 0.56, 0.64);
      let accentRgb = hslToRgb(h, s, l);
      for (let guard = 0; guard < 12 && contrast(accentRgb, [8, 10, 9]) < 5; guard += 1) {
        l = Math.min(0.82, l + 0.03);
        accentRgb = hslToRgb(h, s, l);
      }
      const accent = rgbToHex(accentRgb);
      const accentInk = contrast([8, 10, 9], accentRgb) >= contrast([255, 255, 255], accentRgb) ? "#080a09" : "#ffffff";
      const blob3 = secondary
        ? rgbToHex(hslToRgb(secondary.h, clamp(secondary.s, 0.68, 0.96), clamp(secondary.l, 0.52, 0.66)))
        : rgbToHex(hslToRgb((h + 150) % 360, 0.76, 0.6));
      return {
        theme, accent, accentInk,
        blob1: rgbToHex(hslToRgb((h + 336) % 360, clamp(s, 0.68, 0.95), clamp(l * 0.72, 0.34, 0.48))),
        blob2: accent,
        blob3,
      };
    }

    return {
      theme: "ash", accent: "#edf0f2", accentInk: "#0f1113",
      blob1: rgbToHex(hslToRgb(avg.h, clamp(avg.s, 0.05, 0.2), clamp(dark.l + 0.22, 0.38, 0.5))),
      blob2: rgbToHex(hslToRgb(light.h, clamp(light.s, 0.04, 0.16), clamp(light.l, 0.78, 0.86))),
      blob3: rgbToHex(hslToRgb(avg.h, clamp(avg.s, 0.05, 0.2), 0.62)),
    };
  }

  function applyPalette(palette) {
    root.dataset.lqTheme = palette.theme;
    root.style.setProperty("--lq-accent", palette.accent);
    root.style.setProperty("--lq-accent-ink", palette.accentInk);
    root.style.setProperty("--lq-accent-soft", rgba(palette.accent, palette.theme === "holo" ? 0.16 : 0.13));
    let accentText = palette.accent;
    if (palette.theme === "holo") {
      const [r, g, b] = hexToRgb(palette.accent);
      const [h, s, l] = rgbToHsl(r, g, b);
      // A lighter tint keeps accent words readable over dark cover-coloured blobs.
      accentText = rgbToHex(hslToRgb(h, clamp(s, 0.6, 0.92), clamp(l + 0.2, 0.7, 0.86)));
    }
    root.style.setProperty("--lq-accent-text", accentText);
    root.style.setProperty("--lq-blob-1", palette.blob1);
    root.style.setProperty("--lq-blob-2", palette.blob2);
    root.style.setProperty("--lq-blob-3", palette.blob3);
    // On the dark holo field the cover accent drives the active pill too, so pink/green/blue
    // covers do not clash with a fixed lime highlight.
    if (palette.theme === "holo") {
      root.style.setProperty("--lq-active-bg", palette.accent);
      root.style.setProperty("--lq-active-ink", palette.accentInk);
      root.style.setProperty("--lq-active-ink-rgb", hexToRgb(palette.accentInk).join(", "));
      root.style.setProperty("--lq-active-accent", palette.accentInk);
    } else {
      ["--lq-active-bg", "--lq-active-ink", "--lq-active-ink-rgb", "--lq-active-accent"].forEach((name) => {
        root.style.removeProperty(name);
      });
    }
  }

  /* ------------------------------------------------------------ formatting */
  function fmt(seconds) {
    const total = Number.isFinite(seconds) && seconds > 0 ? Math.round(seconds) : 0;
    return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
  }

  function plural(count, one, few, many) {
    const n = Math.abs(Math.trunc(count));
    const n100 = n % 100;
    const n10 = n % 10;
    if (n10 === 1 && n100 !== 11) return one;
    if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return few;
    return many;
  }

  function coverThumb(track, size) {
    return track && track.cover_hash ? API.thumb(track.cover_hash, size) : "";
  }

  function libraryStats() {
    const tracks = (state.tracks || []).filter(Boolean);
    const seconds = tracks.reduce((sum, track) => sum + (Number(track.duration) || 0), 0);
    return {
      count: state.total && state.total > tracks.length ? state.total : tracks.length,
      seconds,
      minutes: seconds > 0 ? Math.max(1, Math.round(seconds / 60)) : 0,
    };
  }

  /* ------------------------------------------------------------------ stage DOM */
  function stageMarkup() {
    return `
      <div class="lq-base" id="lq-base">
        <header class="lq-top">
          <span class="lq-brand">χορεία<i></i></span>
          <div class="lq-crumbs"><span class="lq-crumb-label">Сейчас играет</span><i></i><b id="lq-crumb">—</b></div>
          <div class="lq-top-right">
            <button class="lq-icon-cmd" id="lq-open-menu" type="button" title="Ещё" aria-label="Дополнительно" aria-haspopup="menu" aria-expanded="false" aria-controls="lq-menu">${SVGS.dots}</button>
            <button class="lq-icon-cmd" id="lq-hide-ui" type="button" title="Скрыть интерфейс (H)" aria-label="Скрыть интерфейс" aria-keyshortcuts="H">${SVGS.eyeOff}</button>
            <button class="lq-cmd" id="lq-open-search" type="button" aria-label="Поиск по библиотеке" aria-keyshortcuts="Control+K" title="Поиск по библиотеке">
              ${SVGS.search}<span>Поиск</span><kbd>Ctrl&nbsp;K</kbd>
            </button>
          </div>
        </header>
        <nav class="lq-rail" aria-label="Разделы">
          <button class="lq-rail-btn is-active" id="lq-rail-home" type="button" title="Сейчас" aria-label="Сейчас" aria-current="true" data-lq-action="home">${SVGS.home}</button>
          <button class="lq-rail-btn" id="lq-rail-library" type="button" title="Библиотека" aria-label="Библиотека" aria-expanded="false">${SVGS.library}</button>
          <span class="lq-rail-sep" aria-hidden="true"></span>
          <button class="lq-rail-btn" id="lq-rail-queue" type="button" title="Очередь" aria-label="Очередь" aria-controls="lq-queue" aria-expanded="false">${SVGS.queue}</button>
        </nav>
        <main class="lq-hero">
          <div class="lq-artwork is-empty" id="lq-artwork"><img id="lq-cover" alt=""></div>
          <div class="lq-copy">
            <div class="lq-name" id="lq-artist">—</div>
            <h1 id="lq-title" data-size="lg">—</h1>
            <div class="lq-album" id="lq-album"></div>
            <div class="lq-year" id="lq-year"></div>
            <div class="lq-stage-line is-empty" id="lq-line" role="button" tabindex="0" aria-label="Открыть текст песни" lang="ru">
              <div class="lq-line-cta" aria-hidden="true"><span class="lq-line-a">Текст песни</span><span class="lq-line-b">открыть&nbsp;→</span></div>
              <div class="lq-roll-window" id="lq-hero-window" aria-hidden="true"><div class="lq-roll-track" id="lq-hero-track" data-mode="synced"></div></div>
            </div>
            <div class="lq-wave" aria-hidden="true">
              <svg viewBox="0 0 570 46" preserveAspectRatio="none">
                <path class="lq-wave-base" id="lq-wave-base" d=""></path>
                <defs><clipPath id="lq-wave-clip"><rect id="lq-wave-clip-rect" x="0" y="0" width="0%" height="46"></rect></clipPath></defs>
                <path class="lq-wave-active" id="lq-wave-active" d="" clip-path="url(#lq-wave-clip)"></path>
              </svg>
            </div>
          </div>
        </main>
        <div class="lq-dock">
          <button class="lq-next" id="lq-next-preview" type="button" aria-label="Далее">
            <span class="lq-next-cover" id="lq-next-cover"><span class="lq-next-ph"></span></span>
            <span class="lq-next-copy">
              <span class="lq-next-label">Далее</span>
              <span class="lq-next-title" id="lq-next-title">—</span>
              <span class="lq-next-artist" id="lq-next-artist"></span>
            </span>
          </button>
          <div class="lq-transport" role="group" aria-label="Управление воспроизведением">
            <div class="lq-controls">
              <button class="lq-t-btn" id="lq-prev" type="button" aria-label="Предыдущий трек" title="Предыдущий трек">${SVGS.prev}</button>
              <button class="lq-t-play" id="lq-play" type="button" aria-label="Играть" title="Играть">${ICON_PLAY}</button>
              <button class="lq-t-btn" id="lq-next" type="button" aria-label="Следующий трек" title="Следующий трек">${SVGS.next}</button>
            </div>
            <div class="lq-transport-track">
              <span class="lq-time lq-time-current" id="lq-time-current">0:00</span>
              <div class="lq-progress is-disabled" id="lq-progress" role="slider" tabindex="0" aria-label="Перемотка трека" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-valuetext="0:00 из 0:00"><span></span></div>
              <span class="lq-time lq-time-total" id="lq-time-total">0:00</span>
            </div>
            <button class="lq-t-btn lq-volume" id="lq-volume" type="button" aria-label="Выключить звук" title="Выключить звук">${ICON_VOLUME}</button>
          </div>
          <div class="lq-meta">
            <b id="lq-meta-title">Локальная библиотека</b>
            <span id="lq-meta-line"></span><br><span id="lq-meta-sub"></span>
          </div>
        </div>
        <button class="lq-gear" id="lq-open-settings" type="button" title="Настройки" aria-label="Настройки">${SVGS.gear}</button>
        <div class="lq-menu" id="lq-menu" role="menu" aria-label="Дополнительно" hidden>
          <button type="button" role="menuitemcheckbox" data-lq-menu="shuffle" aria-checked="false"><span class="lq-mm-ico">${MI.shuffle}</span><span class="lq-mm-label">Перемешать</span><kbd id="lq-mm-shuffle">выкл</kbd></button>
          <button type="button" role="menuitem" data-lq-menu="repeat"><span class="lq-mm-ico">${MI.repeat}</span><span class="lq-mm-label">Повтор</span><kbd id="lq-mm-repeat">выкл</kbd></button>
          <div class="lq-menu-sep" role="separator"></div>
          <button type="button" role="menuitem" data-lq-menu="lyrics"><span class="lq-mm-ico">${MI.text}</span><span class="lq-mm-label">Текст песни</span><kbd>L</kbd></button>
          <button type="button" role="menuitem" data-lq-menu="edit-lyrics"><span class="lq-mm-ico">${MI.edit}</span><span class="lq-mm-label">Редактировать текст</span></button>
          <button type="button" role="menuitem" data-lq-menu="edit-meta"><span class="lq-mm-ico">${MI.tag}</span><span class="lq-mm-label">Метаданные трека</span></button>
          <button type="button" role="menuitem" data-lq-menu="lyrics-search"><span class="lq-mm-ico">${MI.search}</span><span class="lq-mm-label">Поиск по текстам</span></button>
          <button type="button" role="menuitem" data-lq-menu="online"><span class="lq-mm-ico">${MI.globe}</span><span class="lq-mm-label">Поиск в интернете</span></button>
          <div class="lq-menu-sep" role="separator"></div>
          <button type="button" role="menuitem" data-lq-menu="add-folder"><span class="lq-mm-ico">${MI.folder}</span><span class="lq-mm-label">Добавить папку…</span></button>
          <button type="button" role="menuitem" data-lq-menu="add-files"><span class="lq-mm-ico">${MI.filePlus}</span><span class="lq-mm-label">Добавить файлы…</span></button>
          <div class="lq-menu-sep" role="separator"></div>
          <button type="button" role="menuitem" data-lq-menu="hide"><span class="lq-mm-ico">${MI.eyeOff}</span><span class="lq-mm-label">Скрыть интерфейс</span><kbd>H</kbd></button>
          <button type="button" role="menuitem" data-lq-menu="settings"><span class="lq-mm-ico">${MI.gear}</span><span class="lq-mm-label">Настройки</span></button>
          <div class="lq-menu-sep" role="separator"></div>
          <button type="button" role="menuitem" data-lq-menu="classic"><span class="lq-mm-ico">${MI.layout}</span><span class="lq-mm-label">Классический интерфейс</span></button>
        </div>
      </div>

      <button class="lq-reveal" id="lq-reveal" type="button" title="Показать интерфейс (Esc или H)" aria-label="Показать интерфейс" aria-keyshortcuts="H">${SVGS.eye}<span>Показать интерфейс</span><kbd>H</kbd></button>
      <div class="lq-immersive-hint" id="lq-immersive-hint" aria-hidden="true">Нажмите в любом месте или Esc, чтобы вернуть интерфейс</div>

      <div class="lq-scrim" id="lq-scrim" aria-hidden="true"></div>
      <aside class="lq-queue" id="lq-queue" role="dialog" aria-modal="true" aria-label="Очередь" aria-hidden="true" inert>
        <div class="lq-queue-head">
          <b>Очередь</b>
          <button type="button" id="lq-queue-close" aria-label="Закрыть очередь">${SVGS.x}</button>
        </div>
        <div class="lq-queue-list" id="lq-queue-list"></div>
        <div class="lq-queue-hint">Нажмите — играть<br><span class="lq-qh-esc">Esc — закрыть</span></div>
      </aside>

      <section class="lq-overlay" id="lq-library" role="dialog" aria-modal="true" aria-label="Библиотека" hidden>
        <div class="lq-ov-top">
          <span class="lq-brand">χορεία<i></i></span>
          <div class="lq-ov-actions">
            <div class="lq-lib-tabs" role="tablist" aria-label="Разделы библиотеки">
              <button type="button" class="is-active" role="tab" id="lq-tab-tracks" aria-controls="lq-lib-grid" aria-selected="true" data-lq-tab="tracks">Треки</button>
              <button type="button" role="tab" id="lq-tab-albums" aria-controls="lq-lib-grid" aria-selected="false" data-lq-tab="albums">Альбомы</button>
              <button type="button" role="tab" id="lq-tab-folders" aria-controls="lq-lib-grid" aria-selected="false" data-lq-tab="folders">Папки</button>
              <button type="button" role="tab" id="lq-tab-playlists" aria-controls="lq-lib-grid" aria-selected="false" data-lq-tab="playlists">Плейлисты</button>
              <button type="button" role="tab" id="lq-tab-online" aria-controls="lq-lib-grid" aria-selected="false" data-lq-tab="online">Интернет</button>
            </div>
            <button class="lq-ov-close" type="button" data-lq-close="library">Закрыть <kbd aria-hidden="true">Esc</kbd></button>
          </div>
        </div>
        <div class="lq-ov-body lq-library-grid" id="lq-lib-grid" role="tabpanel" aria-labelledby="lq-tab-tracks">
          <div class="lq-lib-left">
            <div class="lq-ov-kicker" id="lq-lib-kicker">Библиотека</div>
            <h2 class="lq-ov-title" id="lq-lib-title"><span id="lq-lib-count">0 треков</span><small id="lq-lib-meta">локальные файлы</small></h2>
            <div class="lq-lib-note" id="lq-lib-note" hidden></div>
            <div class="lq-lib-bar" id="lq-lib-bar" hidden>
              <button type="button" class="lq-lib-back" id="lq-lib-back" hidden>← Назад</button>
              <button type="button" class="lq-ov-action" id="lq-lib-action" hidden></button>
              <button type="button" class="lq-lib-folder" id="lq-lib-action2" hidden></button>
            </div>
            <label class="lq-search" id="lq-lib-search-wrap">
              ${SVGS.search}
              <input id="lq-lib-input" type="search" placeholder="Найти трек, альбом или строку" aria-label="Найти трек, альбом или строку" autocomplete="off">
            </label>
            <div class="lq-lib-list" id="lq-lib-list"></div>
            <div class="lq-sr-only" id="lq-lib-status" role="status" aria-live="polite"></div>
          </div>
          <div class="lq-lib-right" id="lq-lib-right">
            <div class="lq-stack-kicker" id="lq-stack-kicker">Сейчас играет</div>
            <div class="lq-cover-stack" role="group" aria-label="Обложки альбомов">
              <div class="lq-stack-cover lq-stack-back-2" id="lq-stack-2"><img alt="" hidden></div>
              <div class="lq-stack-cover lq-stack-back" id="lq-stack-1"><img alt="" hidden></div>
              <div class="lq-stack-cover lq-stack-front" id="lq-stack-0"><img alt="" hidden></div>
            </div>
            <div class="lq-stack-caption"><b id="lq-stack-album"></b><span id="lq-stack-meta"></span></div>
          </div>
        </div>
      </section>

      <section class="lq-overlay" id="lq-lyrics" role="dialog" aria-modal="true" aria-label="Текст песни" hidden>
        <div class="lq-ov-top">
          <span class="lq-brand">χορεία<i></i></span>
          <span class="lq-ov-kicker lq-ov-kicker-inline" id="lq-lyrics-kicker">Текст песни</span>
          <div class="lq-ov-actions">
            <button class="lq-ov-action" id="lq-lyrics-edit" type="button">Редактировать</button>
            <button class="lq-ov-close" type="button" data-lq-close="lyrics">Закрыть <kbd aria-hidden="true">Esc</kbd></button>
          </div>
        </div>
        <div class="lq-ov-body lq-lyrics-body" id="lq-lyrics-body">
          <div class="lq-lyrics-viewport" id="lq-lyrics-viewport">
            <div class="lq-lyrics-track" id="lq-lyrics-track"></div>
          </div>
        </div>
        <div class="lq-ov-body lq-lyrics-empty" id="lq-lyrics-empty" hidden>
          <h2 class="lq-lyrics-empty-title">Текста<br>пока нет</h2>
          <p class="lq-lyrics-empty-text">Поиск по LRCLIB не дал результата. Свой текст можно добавить вручную.</p>
          <button class="lq-ov-action lq-lyrics-add" id="lq-lyrics-add" type="button">Добавить текст</button>
        </div>
      </section>
    `;
  }

  function ensureField() {
    if (fieldEl) return;
    fieldEl = document.createElement("div");
    fieldEl.className = "lq-field";
    fieldEl.setAttribute("aria-hidden", "true");
    fieldEl.innerHTML =
      '<div class="lq-cover-bg"><img class="lq-field-cover" id="lq-field-cover-a" alt=""><img class="lq-field-cover" id="lq-field-cover-b" alt=""></div>' +
      '<div class="lq-glow"></div>' +
      '<div class="lq-haze"></div>' +
      '<div class="lq-aurora"><i></i><i></i></div>' +
      '<div class="lq-liquid"><div class="lq-blob-a"></div><div class="lq-blob-b"></div><div class="lq-blob-c"></div><div class="lq-blob-d"></div></div>' +
      '<div class="lq-vignette"></div>' +
      '<div class="lq-grain"></div>';
    fieldCoverEls = [fieldEl.querySelector("#lq-field-cover-a"), fieldEl.querySelector("#lq-field-cover-b")];
    document.body.insertBefore(fieldEl, document.body.firstChild);
  }

  // Crossfades a heavily blurred copy of the cover into the field so the backdrop carries
  // the cover's real colours and texture instead of only three flat accent blobs.
  function applyFieldCover(track) {
    if (!fieldEl || !fieldCoverEls) return;
    const hash = (track && track.cover_hash) || "";
    if (hash === fieldCoverHash) return;
    fieldCoverHash = hash;
    const seq = (fieldCoverSeq += 1);
    if (!hash) {
      fieldCoverEls.forEach((img) => img.classList.remove("is-on"));
      return;
    }
    const src = API.thumb(hash, 640);
    const nextIndex = 1 - activeCoverSlot;
    const current = fieldCoverEls[activeCoverSlot];
    const incoming = fieldCoverEls[nextIndex];
    const show = () => {
      if (seq !== fieldCoverSeq) return;
      incoming.classList.add("is-on");
      current.classList.remove("is-on");
      activeCoverSlot = nextIndex;
    };
    const loader = new Image();
    loader.onload = () => {
      if (seq !== fieldCoverSeq) return;
      incoming.src = src;
      const reveal = () => {
        if (seq !== fieldCoverSeq) return;
        requestAnimationFrame(show);
      };
      if (incoming.decode) incoming.decode().then(reveal).catch(reveal);
      else reveal();
    };
    loader.onerror = () => {
      if (seq !== fieldCoverSeq) return;
      incoming.src = src;
      requestAnimationFrame(show);
    };
    loader.src = src;
  }

  function ensureStage() {
    if (stageEl) return;
    stageEl = document.createElement("div");
    stageEl.id = "lq-stage";
    stageEl.className = "lq-stage";
    stageEl.innerHTML = stageMarkup();
    document.body.appendChild(stageEl);
    L = {
      base: stageEl.querySelector("#lq-base"),
      crumb: stageEl.querySelector("#lq-crumb"),
      cover: stageEl.querySelector("#lq-cover"),
      artwork: stageEl.querySelector("#lq-artwork"),
      artist: stageEl.querySelector("#lq-artist"),
      title: stageEl.querySelector("#lq-title"),
      album: stageEl.querySelector("#lq-album"),
      year: stageEl.querySelector("#lq-year"),
      line: stageEl.querySelector("#lq-line"),
      heroWindow: stageEl.querySelector("#lq-hero-window"),
      heroTrack: stageEl.querySelector("#lq-hero-track"),
      waveBase: stageEl.querySelector("#lq-wave-base"),
      waveActive: stageEl.querySelector("#lq-wave-active"),
      waveClip: stageEl.querySelector("#lq-wave-clip-rect"),
      nextPreview: stageEl.querySelector("#lq-next-preview"),
      nextCover: stageEl.querySelector("#lq-next-cover"),
      nextLabel: stageEl.querySelector(".lq-next-label"),
      nextTitle: stageEl.querySelector("#lq-next-title"),
      nextArtist: stageEl.querySelector("#lq-next-artist"),
      prev: stageEl.querySelector("#lq-prev"),
      play: stageEl.querySelector("#lq-play"),
      next: stageEl.querySelector("#lq-next"),
      timeCurrent: stageEl.querySelector("#lq-time-current"),
      timeTotal: stageEl.querySelector("#lq-time-total"),
      progress: stageEl.querySelector("#lq-progress"),
      volume: stageEl.querySelector("#lq-volume"),
      metaTitle: stageEl.querySelector("#lq-meta-title"),
      metaLine: stageEl.querySelector("#lq-meta-line"),
      metaSub: stageEl.querySelector("#lq-meta-sub"),
      openMenu: stageEl.querySelector("#lq-open-menu"),
      menu: stageEl.querySelector("#lq-menu"),
      mmShuffle: stageEl.querySelector("#lq-mm-shuffle"),
      mmRepeat: stageEl.querySelector("#lq-mm-repeat"),
      hideUi: stageEl.querySelector("#lq-hide-ui"),
      reveal: stageEl.querySelector("#lq-reveal"),
      hint: stageEl.querySelector("#lq-immersive-hint"),
      openSearch: stageEl.querySelector("#lq-open-search"),
      railHome: stageEl.querySelector("#lq-rail-home"),
      railLibrary: stageEl.querySelector("#lq-rail-library"),
      railQueue: stageEl.querySelector("#lq-rail-queue"),
      gear: stageEl.querySelector("#lq-open-settings"),
      scrim: stageEl.querySelector("#lq-scrim"),
      queue: stageEl.querySelector("#lq-queue"),
      queueClose: stageEl.querySelector("#lq-queue-close"),
      queueList: stageEl.querySelector("#lq-queue-list"),
      library: stageEl.querySelector("#lq-library"),
      libTitle: stageEl.querySelector("#lq-lib-title"),
      libKicker: stageEl.querySelector("#lq-lib-kicker"),
      libCount: stageEl.querySelector("#lq-lib-count"),
      libMeta: stageEl.querySelector("#lq-lib-meta"),
      libBar: stageEl.querySelector("#lq-lib-bar"),
      libBack: stageEl.querySelector("#lq-lib-back"),
      libNote: stageEl.querySelector("#lq-lib-note"),
      libAction: stageEl.querySelector("#lq-lib-action"),
      libAction2: stageEl.querySelector("#lq-lib-action2"),
      libGrid: stageEl.querySelector("#lq-lib-grid"),
      libTabs: Array.from(stageEl.querySelectorAll("[data-lq-tab]")),
      libInput: stageEl.querySelector("#lq-lib-input"),
      libList: stageEl.querySelector("#lq-lib-list"),
      libStatus: stageEl.querySelector("#lq-lib-status"),
      stacks: ["#lq-stack-0", "#lq-stack-1", "#lq-stack-2"].map((selector) => stageEl.querySelector(selector)),
      stackKicker: stageEl.querySelector("#lq-stack-kicker"),
      stackAlbum: stageEl.querySelector("#lq-stack-album"),
      stackMeta: stageEl.querySelector("#lq-stack-meta"),
      lyrics: stageEl.querySelector("#lq-lyrics"),
      lyricsKicker: stageEl.querySelector("#lq-lyrics-kicker"),
      lyricsBody: stageEl.querySelector("#lq-lyrics-body"),
      lyricsViewport: stageEl.querySelector("#lq-lyrics-viewport"),
      lyricsTrack: stageEl.querySelector("#lq-lyrics-track"),
      lyricsEdit: stageEl.querySelector("#lq-lyrics-edit"),
      lyricsAdd: stageEl.querySelector("#lq-lyrics-add"),
      lyricsEmpty: stageEl.querySelector("#lq-lyrics-empty"),
    };
    bindStageEvents();
  }

  /* ----------------------------------------------------------- stage logic */
  function stageTrack() {
    try {
      if (state.currentId !== null && state.currentId !== undefined) {
        const current = trackById(state.currentId);
        if (current) return current;
      }
      const cont = state.home && state.home.continue && state.home.continue.track;
      if (cont) return cont;
      if (state.homeTracks && state.homeTracks.length) return state.homeTracks[0];
      if (state.tracks && state.tracks.length) return state.tracks[0];
    } catch (error) {
      /* app.js not ready */
    }
    return null;
  }

  function isCurrent(track) {
    return Boolean(track && state.currentId === track.id);
  }

  function neighborTrack(step) {
    const track = stageTrack();
    if (!track) return null;
    if (step === 1 && isCurrent(track) && state.repeat === "one") return track;
    if (isCurrent(track) && state.queue && state.queue.length) {
      let index = state.queueIndex;
      const position = state.queue.indexOf(state.currentId);
      if (position >= 0 && (index < 0 || state.queue[index] !== state.currentId)) index = position;
      if (index >= 0) {
        const nextIndex = index + step;
        if (nextIndex >= state.queue.length) {
          if (step > 0 && state.repeat !== "all") return null;
          const next = trackById(state.queue[0]);
          if (next) return next;
        } else if (nextIndex < 0) {
          if (state.repeat !== "all") return null;
          const next = trackById(state.queue[state.queue.length - 1]);
          if (next) return next;
        } else {
          const next = trackById(state.queue[nextIndex]);
          if (next) return next;
        }
      }
    }
    const list = state.tracks && state.tracks.length ? state.tracks : state.homeTracks || [];
    if (list.length > 1) {
      const index = list.findIndex((item) => item.id === track.id);
      if (index >= 0) {
        const nextIndex = index + step;
        if (nextIndex >= list.length || nextIndex < 0) {
          if (state.repeat !== "all") return null;
          return list[(nextIndex + list.length) % list.length];
        }
        return list[nextIndex];
      }
    }
    return null;
  }

  function parseLyricsObject(source) {
    if (!source) return null;
    const syncedRaw = (source.synced || "").trim();
    if (syncedRaw) {
      const lines = [];
      for (const raw of syncedRaw.split(/\r?\n/)) {
        const match = raw.match(/^\[(\d{1,3}):(\d{1,2}(?:[.,]\d{1,3})?)\]\s*(.*)$/);
        if (match) {
          const text = match[3].trim();
          if (text) lines.push({ time: Number(match[1]) * 60 + Number(match[2].replace(",", ".")), text });
        }
      }
      if (lines.length) return { synced: lines };
    }
    const plainRaw = (source.plain || "").trim();
    if (plainRaw) {
      const lines = plainRaw.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
      if (lines.length) return { plain: lines };
    }
    return null;
  }

  function refreshLyricsState() {
    let changed = false;
    if (state.lyrics !== lyricsRef || state.currentId !== lyricsOwner) {
      lyricsRef = state.lyrics;
      lyricsOwner = state.currentId;
      lyricsParsed = parseLyricsObject(lyricsRef);
      lyricsVersion += 1;
      changed = true;
    }
    const active = lyricsParsed && lyricsParsed.synced ? activeLyricIndex() : -1;
    return { active, changed };
  }

  function activeLyricIndex() {
    if (!lyricsParsed || !lyricsParsed.synced) return -1;
    const track = stageTrack();
    const time = isCurrent(track) ? Number(el.audio.currentTime) || 0 : 0;
    let index = 0;
    const lines = lyricsParsed.synced;
    for (let i = 0; i < lines.length; i += 1) {
      if (lines[i].time <= time) index = i;
      else break;
    }
    return index;
  }

  /* Each synced line is rendered once as words; playback only moves the reel and
     toggles classes, so lyric changes never rebuild DOM or reflow the layout. */
  function lineWordHtml(text) {
    const words = String(text).trim().split(/\s+/).filter(Boolean);
    if (!words.length) return "&nbsp;";
    return words.map((word, i) => {
      const last = i === words.length - 1;
      const tag = last ? "em" : "span";
      return `<${tag} class="lq-w${last ? " lq-w-last" : ""}" style="--w:${i}">${esc(word)}</${tag}>`;
    }).join(" ");
  }

  function lyricLang(text) {
    return /[А-Яа-яЁё]/.test(text || "") ? "ru" : "en";
  }

  function rollGhost() {
    return '<div class="lq-roll-row lq-roll-ghost" aria-hidden="true">&nbsp;</div>';
  }

  // Shrink each lyric line just enough to fit the preview width, so no line is ever cut with "…".
  function fitHeroLines() {
    if (!L.heroTrack || !L.heroWindow) return;
    const rows = Array.from(L.heroTrack.querySelectorAll(".lq-roll-row[data-i]"));
    if (!rows.length) return;
    const full = L.heroWindow.clientWidth;
    if (!full) return;
    rows.forEach((row) => row.style.removeProperty("--fit"));
    const fits = rows.map((row) => {
      const textEl = row.querySelector(".lq-roll-text");
      if (!textEl) return 1;
      const natural = textEl.scrollWidth;
      return natural > full + 0.5 ? Math.max(0.42, Math.min(1, (full - 1) / natural)) : 1;
    });
    rows.forEach((row, i) => {
      if (fits[i] < 0.995) row.style.setProperty("--fit", fits[i].toFixed(3));
    });
  }

  function buildHeroRoll(track, mode) {
    const trackEl = L.heroTrack;
    heroRoll = { version: lyricsVersion, mode, index: -1 };
    L.line.classList.toggle("is-empty", mode === "empty");
    L.line.classList.toggle("has-lyric", mode !== "empty");
    if (mode === "empty") {
      trackEl.innerHTML = "";
      trackEl.dataset.mode = "empty";
      L.line.lang = "ru";
      L.line.setAttribute("aria-label", "Открыть текст песни");
      return;
    }
    if (mode === "synced") {
      const lines = lyricsParsed.synced;
      trackEl.dataset.mode = "synced";
      trackEl.innerHTML = rollGhost() +
        lines.map((line, i) => `<div class="lq-roll-row" data-i="${i}"><span class="lq-roll-text">${lineWordHtml(line.text)}</span></div>`).join("") +
        rollGhost();
      L.line.lang = lyricLang(lines[0].text);
      L.line.setAttribute("aria-label", "Открыть текст песни");
      fitHeroLines();
      return;
    }
    const lines = (lyricsParsed.plain || []).slice(0, 3);
    trackEl.dataset.mode = "plain";
    trackEl.innerHTML = lines.map((text, i) => `<div class="lq-roll-row${i === 0 ? " is-active" : i === 1 ? " is-next" : ""}" data-i="${i}"><span class="lq-roll-text">${lineWordHtml(text)}</span></div>`).join("") +
      Array.from({ length: Math.max(0, 3 - lines.length) }, rollGhost).join("");
    L.line.lang = lyricLang(lines[0] || "");
    const firstLine = String(lines[0] || "");
    L.line.setAttribute("aria-label", firstLine ? `Открыть текст песни: ${firstLine.length > 100 ? `${firstLine.slice(0, 100)}…` : firstLine}` : "Открыть текст песни");
    fitHeroLines();
  }

  function updateRollRows(trackEl, index, { instant = false, focusable = false } = {}) {
    const rows = trackEl.querySelectorAll(".lq-roll-row[data-i]");
    rows.forEach((row) => {
      const i = Number(row.dataset.i);
      const rel = i - index;
      row.classList.toggle("is-active", rel === 0);
      row.classList.toggle("is-prev", rel === -1);
      row.classList.toggle("is-next", rel === 1);
      row.classList.toggle("is-far", Math.abs(rel) > 1);
      if (focusable) {
        const near = Math.abs(rel) <= 1;
        row.tabIndex = near ? 0 : -1;
        row.setAttribute("aria-hidden", near ? "false" : "true");
        if (rel === 0) row.setAttribute("aria-current", "true");
        else row.removeAttribute("aria-current");
      }
    });
    trackEl.style.setProperty("--lq-roll", String(index));
    if (instant) {
      trackEl.classList.add("is-instant");
      void trackEl.offsetWidth;
      requestAnimationFrame(() => trackEl.classList.remove("is-instant"));
    }
  }

  function updateHeroLyric(track, active = -1, { instant = false } = {}) {
    const usable = Boolean(lyricsParsed && isCurrent(track));
    const mode = usable && lyricsParsed.synced && lyricsParsed.synced.length
      ? "synced"
      : usable && lyricsParsed.plain && lyricsParsed.plain.length
        ? "plain"
        : "empty";
    let jump = instant;
    if (heroRoll.version !== lyricsVersion || heroRoll.mode !== mode) {
      buildHeroRoll(track, mode);
      jump = true;
    }
    if (mode !== "synced") return;
    const lines = lyricsParsed.synced;
    const index = clamp(active >= 0 ? active : 0, 0, lines.length - 1);
    if (index === heroRoll.index) return;
    const first = heroRoll.index < 0;
    heroRoll.index = index;
    const currentLine = lines[index].text || "";
    L.line.setAttribute("aria-label", currentLine ? `Открыть текст песни: ${currentLine.length > 100 ? `${currentLine.slice(0, 100)}…` : currentLine}` : "Открыть текст песни");
    updateRollRows(L.heroTrack, index, { instant: jump || first });
  }

  function syncLyricsNow() {
    if (!lyricsParsed || !lyricsParsed.synced) return;
    if (lyricsOwner !== state.currentId) return;
    const track = stageTrack();
    if (!isCurrent(track)) return;
    const index = activeLyricIndex();
    if (index === currentLyricIndex) return;
    currentLyricIndex = index;
    updateHeroLyric(track, index);
    if (lqModal === "lyrics") setOverlayIndex(index);
  }

  function applyPaletteForTrack(track) {
    const key = (track && track.cover_hash) || "plain";
    if (key === paletteKey) return;
    paletteKey = key;
    if (!track || !track.cover_hash) {
      paletteSeq += 1;
      applyPalette(NO_COVER);
      return;
    }
    const src = API.thumb(track.cover_hash, 160);
    if (paletteCache.has(src)) {
      paletteSeq += 1;
      applyPalette(paletteCache.get(src));
      return;
    }
    const seq = (paletteSeq += 1);
    readImageData(src).then((data) => {
      const palette = (data && buildPalette(data)) || NO_COVER;
      paletteCache.set(src, palette);
      if (seq === paletteSeq && style === "liquid" && paletteKey === key) applyPalette(palette);
    });
  }

  function makeWave(seed) {
    const width = 570;
    const mid = 23;
    const shift = seed * 1.618;
    let d = "";
    for (let x = 0; x <= width; x += 6) {
      const t = x / width;
      const envelope = Math.sin(Math.PI * t) * 0.68 + 0.32;
      const value =
        Math.sin(t * 92 + shift) * 0.35 +
        Math.sin(t * 41 + shift * 2.3) * 0.28 +
        Math.sin(t * 173 + 1.4 + shift * 0.7) * 0.12;
      const y = mid + value * envelope * 19;
      d += (x === 0 ? "M" : "L") + x.toFixed(1) + " " + y.toFixed(1) + " ";
    }
    return d.trim();
  }

  function renderHero(track) {
    if (!track) {
      L.crumb.textContent = "—";
      L.cover.removeAttribute("src");
      L.artwork.classList.add("is-empty");
      L.artist.textContent = "—";
      L.title.textContent = "Ничего не играет";
      L.title.dataset.size = "lg";
      L.album.textContent = "";
      L.year.textContent = "";
      renderMeta(null);
      applyFieldCover(null);
      applyPaletteForTrack(null);
      return;
    }
    const title = track.title || "Без названия";
    const artist = track.artist || "Неизвестный исполнитель";
    const album = track.album || "";
    const year = track.year ? String(track.year) : "";
    L.crumb.textContent = album || "Без альбома";
    L.artist.textContent = artist;
    L.title.textContent = title;
    const length = title.length;
    L.title.dataset.size = length <= 9 ? "xl" : length <= 14 ? "lg" : length <= 26 ? "md" : "sm";
    L.album.textContent = album || "Без альбома";
    L.year.textContent = year;
    const coverUrl = coverThumb(track, 640);
    if (coverUrl) {
      if (L.cover.getAttribute("src") !== coverUrl) L.cover.src = coverUrl;
      L.cover.alt = "Обложка альбома " + (album || title);
      L.artwork.classList.remove("is-empty");
    } else {
      L.cover.removeAttribute("src");
      L.cover.alt = "";
      L.artwork.classList.add("is-empty");
    }
    applyFieldCover(track);
    applyPaletteForTrack(track);
    const seed = ((Number(track.id) || 0) % 19) + 1;
    const wave = makeWave(seed);
    L.waveBase.setAttribute("d", wave);
    L.waveActive.setAttribute("d", wave);
    renderMeta(track);
  }

  function renderMeta(track) {
    if (!track) {
      L.metaTitle.textContent = "Локальная библиотека";
      L.metaLine.textContent = "";
      L.metaSub.textContent = "";
      return;
    }
    const stats = libraryStats();
    const extMatch = /\.([a-z0-9]+)(?:[?#].*)?$/i.exec(track.path || "");
    const ext = extMatch ? extMatch[1].toUpperCase() : "";
    const rawBitrate = Number(track.bitrate) || 0;
    const bitrate = rawBitrate > 2000 ? Math.round(rawBitrate / 1000) : Math.round(rawBitrate);
    const lossless = ["FLAC", "WAV", "ALAC", "AIFF", "APE"].includes(ext) || bitrate >= 700;
    const format = [ext, bitrate ? `${bitrate} кбит/с` : ""].filter(Boolean).join(" · ");
    L.metaTitle.textContent = lossless ? "Lossless" : "Локальная библиотека";
    L.metaLine.textContent = format || "локальный файл";
    L.metaSub.textContent = `${stats.count} ${plural(stats.count, "трек", "трека", "треков")} · ${stats.minutes} ${plural(stats.minutes, "минута", "минуты", "минут")}`;
  }

  function nextPreviewInfo() {
    const track = stageTrack();
    if (!track) return null;
    if (isCurrent(track) && state.shuffle) return { shuffle: true };
    const next = neighborTrack(1);
    if (!next) return null;
    return { track: next, repeatOne: isCurrent(track) && state.repeat === "one" };
  }

  function nextPreviewKey(info) {
    if (!info) return "none";
    if (info.shuffle) return "shuffle";
    return `${info.track.id}|${info.repeatOne ? "one" : "next"}`;
  }

  function renderNextPreview(info) {
    if (!info) {
      L.nextPreview.hidden = true;
      return;
    }
    L.nextPreview.hidden = false;
    if (info.shuffle) {
      L.nextCover.innerHTML = `<span class="lq-next-shuffle">${MI.shuffle}</span>`;
      L.nextLabel.textContent = "Дальше";
      L.nextTitle.textContent = "Случайный трек";
      L.nextArtist.textContent = "Перемешивание включено";
      L.nextPreview.setAttribute("aria-label", "Далее: случайный трек");
      return;
    }
    const next = info.track;
    const title = next.title || "Без названия";
    const artist = next.artist || "Неизвестный исполнитель";
    const coverUrl = coverThumb(next, 160);
    L.nextCover.innerHTML = coverUrl ? `<img src="${esc(coverUrl)}" alt="">` : '<span class="lq-next-ph"></span>';
    L.nextLabel.textContent = info.repeatOne ? "Повтор" : "Далее";
    L.nextTitle.textContent = title;
    L.nextArtist.textContent = artist;
    L.nextPreview.setAttribute("aria-label", info.repeatOne ? `Повтор: ${title} — ${artist}` : `Далее: ${title} — ${artist}`);
  }

  /* --------------------------------------------------------------- playback */
  function stagePrev() {
    if (!stageTrack()) return;
    if (state.currentId) { nextTrack(-1); return; }
    const track = neighborTrack(-1);
    if (track) playTrack(track.id);
  }

  function stageNext() {
    if (!stageTrack()) return;
    if (state.currentId) { nextTrack(1); return; }
    const track = neighborTrack(1);
    if (track) playTrack(track.id);
  }

  function stageTogglePlay() {
    const track = stageTrack();
    if (!track) return;
    if (!isCurrent(track)) {
      playTrack(track.id);
      return;
    }
    togglePlay();
  }

  function seekToRatio(ratio) {
    const audio = el.audio;
    const track = stageTrack();
    if (!isCurrent(track) || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
    audio.currentTime = clamp(ratio, 0, 1) * audio.duration;
    updateLive(true);
  }

  function seekFromPointer(event) {
    const rect = L.progress.getBoundingClientRect();
    if (!rect.width) return;
    seekToRatio((event.clientX - rect.left) / rect.width);
  }

  function setPlayIcon(playing) {
    L.play.innerHTML = playing ? ICON_PAUSE : ICON_PLAY;
    const label = playing ? "Пауза" : "Играть";
    L.play.setAttribute("aria-label", label);
    L.play.setAttribute("title", label);
  }

  function updateVolumeUI(muted) {
    L.volume.classList.toggle("is-muted", muted);
    L.volume.innerHTML = muted ? ICON_MUTE : ICON_VOLUME;
    const label = muted ? "Включить звук" : "Выключить звук";
    L.volume.setAttribute("aria-label", label);
    L.volume.setAttribute("title", label);
  }

  function updateLive(force = false) {
    if (style !== "liquid" || !stageEl) return;
    const track = stageTrack();
    const current = isCurrent(track);
    const audio = el.audio;
    const duration = current && Number.isFinite(audio.duration) && audio.duration > 0
      ? audio.duration
      : track && Number.isFinite(Number(track.duration)) && Number(track.duration) > 0
        ? Number(track.duration)
        : 0;
    const time = current && Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
    const progress = duration ? clamp(time / duration, 0, 1) : 0;
    const enabled = current && Number.isFinite(audio.duration) && audio.duration > 0;
    const percent = (progress * 100).toFixed(2);
    const timeKey = `${fmt(time)}|${fmt(duration)}|${percent}|${enabled ? 1 : 0}`;

    if (force || timeKey !== lastTimeText) {
      lastTimeText = timeKey;
      L.progress.style.setProperty("--p", percent + "%");
      L.progress.classList.toggle("is-disabled", !enabled);
      L.progress.setAttribute("aria-valuenow", String(Math.round(progress * 100)));
      L.progress.setAttribute("aria-valuetext", `${fmt(time)} из ${fmt(duration)}`);
      L.timeCurrent.textContent = fmt(time);
      L.timeTotal.textContent = fmt(duration);
      L.waveClip.setAttribute("width", percent + "%");
    }

    const playing = Boolean(current && !audio.paused && !audio.ended);
    if (force || playing !== lastPlayState) {
      lastPlayState = playing;
      setPlayIcon(playing);
    }
    const muted = Boolean(audio.muted);
    if (force || muted !== lastMuted) {
      lastMuted = muted;
      updateVolumeUI(muted);
    }
  }

  /* ---------------------------------------------------------- library dialog */
  function libQueryText() {
    return (libraryQuery || "").trim().toLowerCase();
  }

  function trackMatches(track, query) {
    if (!query) return true;
    return [track.title, track.artist, track.album].filter(Boolean).join(" ").toLowerCase().includes(query);
  }

  function updateLibraryHeader() {
    const stats = libraryStats();
    const drill = libDrill;
    let kicker = "Библиотека";
    let title = "";
    let meta = "";
    let small = false;
    if (lqTab === "tracks") {
      if (state.loading && !stats.count) {
        title = "Загружаю…";
        meta = "читаю библиотеку";
      } else {
        title = `${stats.count} ${plural(stats.count, "трек", "трека", "треков")}`;
        meta = `локальные файлы · ${stats.minutes} ${plural(stats.minutes, "минута", "минуты", "минут")}`;
      }
    } else if (lqTab === "online") {
      kicker = "Интернет";
      const folder = onlineFolderLabel();
      if (onlineState.loading) {
        title = "Ищу…";
        meta = "hitmos.fm";
      } else if (onlineState.searched && onlineState.error) {
        title = "Поиск недоступен";
        meta = onlineState.error;
        small = true;
      } else if (onlineState.searched) {
        title = onlineState.results.length
          ? `Найдено: ${onlineState.results.length}`
          : "Ничего не найдено";
        meta = `hitmos.fm${folder ? ` · скачивание в ${folder}` : " · выберите папку для скачивания"}`;
      } else {
        title = "Поиск в интернете";
        meta = `hitmos.fm${folder ? ` · скачивание в ${folder}` : " · выберите папку для скачивания"}`;
      }
    } else if (lqTab === "albums") {
      if (drill && drill.kind === "album") {
        kicker = "Альбом";
        title = drill.album;
        meta = [drill.artist || "Неизвестный исполнитель", `${drill.tracks.length} ${plural(drill.tracks.length, "трек", "трека", "треков")}`].join(" · ");
        small = true;
      } else if (!libCache.albums) {
        title = "Альбомы";
        meta = "загружаю…";
      } else {
        const count = libCache.albums.length;
        title = `${count} ${plural(count, "альбом", "альбома", "альбомов")}`;
        meta = "обложки и треки по тегам";
      }
    } else if (lqTab === "folders") {
      if (drill && drill.kind === "folder") {
        kicker = "Папка";
        title = String(drill.path || "").split(/[\\/]/).filter(Boolean).pop() || drill.path;
        const folders = (drill.folders || []).length;
        const tracks = (drill.tracks || []).length;
        meta = `${folders} ${plural(folders, "папка", "папки", "папок")} · ${tracks} ${plural(tracks, "трек", "трека", "треков")}`;
        small = true;
      } else if (!libCache.folders) {
        title = "Папки";
        meta = "загружаю…";
      } else {
        const count = libCache.folders.length;
        title = `${count} ${plural(count, "папка", "папки", "папок")}`;
        meta = "корневые папки библиотеки";
      }
    } else if (lqTab === "playlists") {
      if (drill && drill.kind === "playlist") {
        kicker = "Плейлист";
        title = drill.name;
        meta = `${drill.tracks.length} ${plural(drill.tracks.length, "трек", "трека", "треков")}`;
        small = true;
      } else if (!libCache.playlists) {
        title = "Плейлисты";
        meta = "загружаю…";
      } else {
        const count = libCache.playlists.length;
        title = `${count} ${plural(count, "плейлист", "плейлиста", "плейлистов")}`;
        meta = "свои подборки треков";
      }
    }
    L.libKicker.textContent = kicker;
    L.libCount.textContent = title;
    L.libMeta.textContent = meta;
    L.libTitle.classList.toggle("is-drill", small);
    L.libTitle.title = title;
  }

  function libEmpty(text) {
    return `<div class="lq-lib-empty">${esc(text)}</div>`;
  }

  function coverTile(hash, size = 96) {
    return hash ? `<img src="${esc(API.thumb(hash, size))}" alt="" loading="lazy">` : '<span class="lq-tile-ph"></span>';
  }

  function libTrackItem(track, index, { addable = true } = {}) {
    const current = stageTrack();
    const active = Boolean(current && track.id === current.id);
    const sub = [track.artist || "Неизвестный исполнитель", track.album || "Без альбома"].join(" · ");
    const add = addable
      ? `<button type="button" class="row-add lq-l-add" data-add="${track.id}" title="Добавить в плейлист" aria-label="Добавить в плейлист" aria-haspopup="menu">＋</button>`
      : "";
    return `<div class="lq-lib-item${active ? " active" : ""}" data-lq-track-item="${track.id}">
      <button type="button" class="lq-lib-row" data-lq-track="${track.id}"${active ? ' aria-current="true"' : ""}>
        <span class="lq-l-index">${String(index + 1).padStart(2, "0")}</span>
        <span class="lq-l-main"><span class="lq-l-title">${esc(track.title || "Без названия")}</span><span class="lq-l-sub">${esc(sub)}</span></span>
        <span class="lq-l-time">${fmt(track.duration)}</span>
      </button>${add}
    </div>`;
  }

  function libAlbumItem(album) {
    const count = Number(album.tracks) || 0;
    return `<div class="lq-lib-item">
      <button type="button" class="lq-lib-row lq-lib-row-cover" data-lq-album="${esc(album.album)}" data-lq-album-artist="${esc(album.album_artist || "")}">
        <span class="lq-l-cover">${coverTile(album.cover_hash)}</span>
        <span class="lq-l-main"><span class="lq-l-title">${esc(album.album)}</span><span class="lq-l-sub">${esc(album.album_artist || "Неизвестный исполнитель")}</span></span>
        <span class="lq-l-meta">${count} ${plural(count, "трек", "трека", "треков")}<i aria-hidden="true">›</i></span>
      </button>
    </div>`;
  }

  function libFolderItem(folder, isRoot = false) {
    const path = String((folder && folder.path) || "");
    const name = (folder && folder.name) || path.split(/[\\/]/).filter(Boolean).pop() || path;
    const count = folder && Number(folder.tracks) > 0
      ? `${folder.tracks} ${plural(folder.tracks, "трек", "трека", "треков")}`
      : isRoot ? "папка" : "";
    return `<div class="lq-lib-item">
      <button type="button" class="lq-lib-row lq-lib-row-cover" data-lq-folder="${esc(path)}">
        <span class="lq-l-cover lq-l-cover-folder">${SVGS.folder}</span>
        <span class="lq-l-main"><span class="lq-l-title">${esc(name)}</span><span class="lq-l-sub">${esc(path)}</span></span>
        <span class="lq-l-meta">${esc(count)}<i aria-hidden="true">›</i></span>
      </button>
    </div>`;
  }

  function libPlaylistItem(playlist) {
    const count = Number(playlist.tracks) || 0;
    return `<div class="lq-lib-item">
      <button type="button" class="lq-lib-row lq-lib-row-cover" data-lq-playlist="${playlist.id}">
        <span class="lq-l-cover lq-l-cover-playlist">${SVGS.playlist}</span>
        <span class="lq-l-main"><span class="lq-l-title">${esc(playlist.name)}</span><span class="lq-l-sub">плейлист</span></span>
        <span class="lq-l-meta">${count} ${plural(count, "трек", "трека", "треков")}<i aria-hidden="true">›</i></span>
      </button>
    </div>`;
  }

  /* --------------------------------------------------- online (hitmos.fm) */
  function onlineFolderLabel() {
    const path = state.onlineFolder || "";
    return path ? path.split(/[\\/]/).filter(Boolean).pop() || path : "";
  }

  function insideLibraryFolder(folder) {
    const key = String(folder || "").replace(/[\\/]+$/, "").toLowerCase();
    return (state.folders || []).some((item) => {
      const root = String(item.path || "").replace(/[\\/]+$/, "").toLowerCase();
      return key === root || key.startsWith(root + "\\");
    });
  }

  function onlineDownloadView(songId) {
    const key = String(songId);
    if (stageOnlineDone.has(key)) return { label: "Готово", disabled: true };
    const entry = stageOnlineDownloads.get(key);
    if (entry) return { label: entry.label || "…", disabled: true };
    return { label: "Скачать", disabled: false };
  }

  function libOnlineItem(item) {
    const id = String(item.id);
    const view = onlineDownloadView(id);
    const cover = item.cover ? `<img src="${esc(item.cover)}" alt="" loading="lazy">` : '<span class="lq-tile-ph"></span>';
    return `<div class="lq-lib-item lq-online-item" data-lq-online-item="${esc(id)}">
      <div class="lq-lib-row lq-lib-row-cover lq-online-row">
        <span class="lq-l-cover">${cover}</span>
        <span class="lq-l-main"><span class="lq-l-title">${esc(item.title || "Без названия")}</span><span class="lq-l-sub">${esc(item.artist || "Неизвестный исполнитель")}</span></span>
        <span class="lq-l-time">${esc(item.duration || "")}</span>
      </div>
      <button type="button" class="lq-ov-action lq-online-dl" data-lq-download="${esc(id)}"${view.disabled ? " disabled" : ""} aria-label="Скачать: ${esc(item.title || "Без названия")} — ${esc(item.artist || "")}">${esc(view.label)}</button>
    </div>`;
  }

  function renderOnlineListHtml() {
    if (onlineState.loading) return libEmpty("Ищу на hitmos.fm…");
    if (onlineState.error) return libEmpty(`Не удалось выполнить поиск: ${onlineState.error}`);
    if (!onlineState.searched) {
      return libEmpty("Введите название трека или исполнителя и нажмите Enter — результаты придут с hitmos.fm. Скачанные треки пополнят библиотеку.");
    }
    if (!onlineState.results.length) return libEmpty("Ничего не найдено. Попробуйте другой запрос.");
    return onlineState.results.map((item) => libOnlineItem(item)).join("");
  }

  async function runOnlineSearch() {
    if (lqTab !== "online") return;
    const query = (L.libInput.value || "").trim();
    if (!query) {
      toast("Введите название трека или исполнителя");
      L.libInput.focus({ preventScroll: true });
      return;
    }
    onlineState.query = query;
    onlineState.searched = true;
    onlineState.loading = true;
    onlineState.error = "";
    onlineState.results = [];
    const seq = (onlineSeq += 1);
    renderLibraryList({ resetScroll: true });
    try {
      const data = await API.get("online/search", { q: query });
      if (seq !== onlineSeq) return;
      onlineState.results = data.results || [];
    } catch (error) {
      if (seq !== onlineSeq) return;
      onlineState.results = [];
      onlineState.error = error.message || "нет связи";
    }
    onlineState.loading = false;
    if (lqModal === "library" && lqTab === "online") {
      renderLibraryList({ resetScroll: false });
    } else {
      updateLibraryHeader();
    }
  }

  function updateDownloadButton(songId) {
    if (!L.libList) return;
    const view = onlineDownloadView(songId);
    L.libList.querySelectorAll("[data-lq-download]").forEach((button) => {
      if (button.dataset.lqDownload !== String(songId)) return;
      button.textContent = view.label;
      button.disabled = view.disabled;
    });
  }

  function pollStageOnline() {
    if (stageOnlineTimer) return;
    stageOnlineTimer = setInterval(async () => {
      const active = Array.from(stageOnlineDownloads.entries()).filter(([, entry]) => entry.jobId);
      if (!active.length) {
        clearInterval(stageOnlineTimer);
        stageOnlineTimer = 0;
        return;
      }
      for (const [songId, entry] of active) {
        try {
          const data = await API.get("online/progress", { id: entry.jobId });
          const job = data.job;
          if (!job) continue;
          if (job.status === "done") {
            stageOnlineDownloads.delete(songId);
            stageOnlineDone.add(songId);
            updateDownloadButton(songId);
            toast(job.indexed
              ? `Скачано: ${String(job.path || "").split(/[\\/]/).pop() || ""}`
              : `Скачано вне библиотеки: ${String(job.path || "").split(/[\\/]/).pop() || ""}`);
            libCache.albums = null;
            libCache.folders = null;
            libCache.playlists = null;
            if (typeof loadTracks === "function") loadTracks();
          } else if (job.status === "error") {
            stageOnlineDownloads.delete(songId);
            updateDownloadButton(songId);
            toast(`Не удалось скачать: ${job.error || "ошибка"}`);
          } else {
            entry.label = job.total ? `${Math.round((job.received / job.total) * 100)}%` : "…";
            updateDownloadButton(songId);
          }
        } catch (error) {
          /* transient poll errors must not stop other downloads */
        }
      }
    }, 700);
  }

  async function downloadStageOnline(songId, button) {
    const key = String(songId);
    if (stageOnlineDone.has(key) || stageOnlineDownloads.has(key)) return;
    const folder = state.onlineFolder || (state.folders[0] && state.folders[0].path) || "";
    if (!folder) {
      toast("Сначала выберите папку для скачивания");
      return;
    }
    const song = onlineState.results.find((item) => String(item.id) === key);
    const entry = { jobId: "", label: "…" };
    stageOnlineDownloads.set(key, entry);
    button.disabled = true;
    button.textContent = "…";
    try {
      const data = await API.post("online/download", {
        id: key,
        folder,
        title: song ? song.title : "",
        artist: song ? song.artist : "",
        cover: song ? song.cover : "",
      });
      entry.jobId = data.job;
      pollStageOnline();
    } catch (error) {
      stageOnlineDownloads.delete(key);
      button.disabled = false;
      button.textContent = "Скачать";
      toast(`Не удалось начать загрузку: ${error.message}`);
    }
  }

  async function chooseOnlineFolderStage() {
    const initial = state.onlineFolder || (state.folders[0] && state.folders[0].path) || "";
    try {
      const picked = await API.post("pick-folder", { initial });
      if (!picked || picked.cancelled || !picked.path) return;
      state.onlineFolder = picked.path;
      API.post("settings", { key: "ui.downloadFolder", value: picked.path }).catch(() => {});
      toast(insideLibraryFolder(picked.path)
        ? "Скачанные треки попадут в библиотеку"
        : "Папка вне библиотеки: файл сохранится, но в список не попадёт");
      if (lqModal === "library" && lqTab === "online") renderLibraryList({ resetScroll: false });
    } catch (error) {
      toast("Не удалось открыть проводник");
    }
  }

  function renderLibraryBar() {
    let backLabel = "";
    let actionLabel = "";
    let actionKind = "";
    let noteText = "";
    let folderLabel = "";
    let actionDisabled = false;
    if (lqTab === "albums" && libDrill && libDrill.kind === "album") {
      backLabel = "← Альбомы";
      if (libDrill.tracks.length) { actionLabel = "▶ Слушать"; actionKind = "play"; }
    } else if (lqTab === "folders") {
      if (libDrill && libDrill.kind === "folder") {
        backLabel = "← Назад";
        actionLabel = "⟳ Пересканировать";
        actionKind = "rescan";
        noteText = libDrill.path || "";
      } else {
        actionLabel = "＋ Добавить папку";
        actionKind = "add-folder";
      }
    } else if (lqTab === "playlists") {
      if (libDrill && libDrill.kind === "playlist") {
        backLabel = "← Плейлисты";
        if (libDrill.tracks.length) { actionLabel = "▶ Слушать"; actionKind = "play"; }
      } else {
        actionLabel = "＋ Новый плейлист";
        actionKind = "add-playlist";
      }
    } else if (lqTab === "online") {
      actionLabel = onlineState.loading ? "Ищу…" : "Найти";
      actionKind = "online-search";
      actionDisabled = onlineState.loading;
      folderLabel = `Куда: ${onlineFolderLabel() || "выбрать папку"}`;
    }
    L.libBack.hidden = !backLabel;
    L.libBack.textContent = backLabel || "← Назад";
    L.libAction.hidden = !actionLabel;
    L.libAction.textContent = actionLabel;
    L.libAction.dataset.lqLibAction = actionKind;
    L.libAction.disabled = actionDisabled;
    L.libAction2.hidden = !folderLabel;
    L.libAction2.textContent = folderLabel;
    L.libAction2.title = state.onlineFolder || "Папка для скачивания";
    L.libNote.hidden = !noteText;
    L.libNote.textContent = noteText;
    L.libNote.title = noteText;
    L.libBar.hidden = !backLabel && !actionLabel && !folderLabel;
  }

  function renderLibraryList({ resetScroll = true } = {}) {
    if (!L.libList) return;
    const q = libQueryText();
    updateLibraryHeader();
    renderLibraryBar();
    let html = "";
    if (lqTab === "tracks") {
      if (state.loading && !(state.tracks || []).length) {
        html = libEmpty("Загружаю библиотеку…", false);
      } else {
        const items = (state.tracks || []).filter(Boolean).filter((track) => trackMatches(track, q));
        html = items.map((track, index) => libTrackItem(track, index)).join("")
          || libEmpty(q ? "Ничего не найдено. Попробуйте изменить запрос." : "Библиотека пуста. Добавьте папку с музыкой через меню ⋯.");
      }
    } else if (lqTab === "albums") {
      if (libDrill && libDrill.kind === "album") {
        const items = libDrill.tracks.filter((track) => trackMatches(track, q));
        html = items.map((track, index) => libTrackItem(track, index)).join("")
          || libEmpty(q ? "В альбоме ничего не найдено." : "В этом альбоме нет треков.");
      } else if (!libCache.albums) {
        html = libEmpty("Загружаю альбомы…", false);
      } else {
        const items = libCache.albums.filter((album) => !q || `${album.album} ${album.album_artist || ""}`.toLowerCase().includes(q));
        html = items.map((album) => libAlbumItem(album)).join("")
          || libEmpty(q ? "Альбомы не найдены." : "Альбомов нет — у треков не заполнен тег «Альбом».");
      }
    } else if (lqTab === "folders") {
      if (libDrill && libDrill.kind === "folder") {
        const folders = (libDrill.folders || []).filter((folder) => !q || `${folder.name || ""} ${folder.path || ""}`.toLowerCase().includes(q));
        const tracks = (libDrill.tracks || []).filter((track) => trackMatches(track, q));
        html = folders.map((folder) => libFolderItem(folder, false)).join("") + tracks.map((track, index) => libTrackItem(track, index)).join("");
        if (!html) html = libEmpty(q ? "В папке ничего не найдено." : "В папке нет проиндексированных треков.");
      } else if (!libCache.folders) {
        html = libEmpty("Загружаю папки…", false);
      } else {
        const items = libCache.folders.filter((folder) => !q || String(folder.path || "").toLowerCase().includes(q));
        html = items.map((folder) => libFolderItem(folder, true)).join("")
          || libEmpty("Папок пока нет. Добавьте папку с музыкой.");
      }
    } else if (lqTab === "playlists") {
      if (libDrill && libDrill.kind === "playlist") {
        const items = libDrill.tracks.filter((track) => trackMatches(track, q));
        html = items.map((track, index) => libTrackItem(track, index, { addable: false })).join("")
          || libEmpty(q ? "В плейлисте ничего не найдено." : "Плейлист пуст. Добавляйте треки кнопкой ＋ в списках треков и альбомов.");
      } else if (!libCache.playlists) {
        html = libEmpty("Загружаю плейлисты…", false);
      } else {
        const items = libCache.playlists.filter((playlist) => !q || String(playlist.name || "").toLowerCase().includes(q));
        html = items.map((item) => libPlaylistItem(item)).join("")
          || libEmpty("Плейлистов пока нет. Создайте первый и добавляйте треки кнопкой ＋.");
      }
    } else if (lqTab === "online") {
      html = renderOnlineListHtml();
    }
    L.libList.innerHTML = html;
    if (resetScroll) L.libList.scrollTop = 0;
    updateLibraryActive();
    updateLibListFade();
    if (L.libStatus) {
      const emptyNode = L.libList.querySelector(".lq-lib-empty");
      let statusText = emptyNode ? emptyNode.textContent : (q ? `Найдено: ${L.libList.querySelectorAll(".lq-lib-item").length}` : "");
      if (lqTab === "online" && onlineState.searched && !onlineState.loading && !onlineState.error) {
        statusText = onlineState.results.length ? `Найдено треков: ${onlineState.results.length}` : "Ничего не найдено";
      }
      if (L.libStatus.textContent !== statusText) L.libStatus.textContent = statusText;
    }
  }

  function updateLibListFade() {
    if (!L.libList) return;
    const more = L.libList.scrollHeight - L.libList.scrollTop - L.libList.clientHeight > 6;
    L.libList.classList.toggle("can-scroll-down", more);
  }

  function updateLibraryActive() {
    if (!L.libList) return;
    const current = stageTrack();
    L.libList.querySelectorAll("[data-lq-track-item]").forEach((item) => {
      const active = Boolean(current && Number(item.dataset.lqTrackItem) === current.id);
      item.classList.toggle("active", active);
      const row = item.querySelector(".lq-lib-row");
      if (!row) return;
      if (active) row.setAttribute("aria-current", "true");
      else row.removeAttribute("aria-current");
    });
  }

  function updateLibInput() {
    const placeholders = {
      tracks: "Найти трек, альбом или строку",
      albums: libDrill ? "Найти трек в альбоме" : "Найти альбом или исполнителя",
      folders: libDrill ? "Найти папку или трек" : "Найти папку",
      playlists: libDrill ? "Найти трек в плейлисте" : "Найти плейлист",
      online: "Название трека или исполнитель",
    };
    L.libInput.placeholder = placeholders[lqTab] || placeholders.tracks;
    L.libInput.setAttribute("aria-label", L.libInput.placeholder);
  }

  function syncLibTabs() {
    L.libTabs.forEach((button) => {
      const active = button.dataset.lqTab === lqTab;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", active ? "true" : "false");
      button.tabIndex = active ? 0 : -1;
    });
    if (L.libGrid) {
      L.libGrid.setAttribute("aria-labelledby", `lq-tab-${lqTab}`);
      L.libGrid.classList.toggle("is-online", lqTab === "online");
    }
    updateLibInput();
  }

  function setLibraryTab(tab) {
    if (!["tracks", "albums", "folders", "playlists", "online"].includes(tab)) return;
    lqTab = tab;
    libDrill = null;
    libFolderStack = [];
    libraryQuery = "";
    L.libInput.value = tab === "online" ? (onlineState.query || "") : "";
    ++libReq;
    syncLibTabs();
    if (libCache[tab] || tab === "tracks" || tab === "online") {
      renderLibraryList();
    } else {
      updateLibraryHeader();
      renderLibraryBar();
      L.libList.innerHTML = libEmpty("Загружаю…");
    }
    updateLibraryStack();
    if (tab !== "tracks") ensureLibraryData(true);
    if (tab === "online") L.libInput.focus({ preventScroll: true });
  }

  async function ensureLibraryData(force = false) {
    const tab = lqTab;
    if (tab === "tracks") return;
    if (!force && libCache[tab]) return;
    const seq = ++libReq;
    try {
      if (tab === "albums") {
        const data = await API.get("albums");
        libCache.albums = data.albums || [];
      } else if (tab === "folders") {
        const data = await API.get("folders");
        libCache.folders = data.folders || [];
      } else if (tab === "playlists") {
        const data = await API.get("playlists");
        libCache.playlists = data.playlists || [];
      } else if (tab === "online") {
        const data = await API.get("folders");
        state.folders = data.folders || [];
        if (!state.onlineFolder) state.onlineFolder = (state.folders[0] && state.folders[0].path) || "";
      }
    } catch (error) {
      if (seq === libReq && lqTab === tab) {
        if (!libCache[tab]) libCache[tab] = [];
        toast(`Не удалось загрузить раздел: ${error.message}`);
        if (lqModal === "library" && lqTab === tab && !libDrill) renderLibraryList({ resetScroll: false });
      }
      return;
    }
    if (seq !== libReq) return;
    if (lqModal === "library" && lqTab === tab && !libDrill) {
      renderLibraryList({ resetScroll: false });
      updateLibraryStack();
    }
  }

  function currentPlayableTracks() {
    const q = libQueryText();
    if (lqTab === "tracks") return (state.tracks || []).filter(Boolean).filter((track) => trackMatches(track, q));
    if (libDrill && libDrill.tracks) return libDrill.tracks.filter((track) => trackMatches(track, q));
    return [];
  }

  function playCollection(ids, trackId) {
    if (!ids || !ids.length) return;
    state.queue = ids.slice();
    state.history = [];
    state.queueIndex = Math.max(0, state.queue.indexOf(trackId));
    playTrack(trackId);
  }

  function playDrillAll() {
    if (!libDrill || !libDrill.tracks || !libDrill.tracks.length) return;
    const ids = libDrill.tracks.map((track) => track.id);
    playCollection(ids, ids[0]);
  }

  async function openLibAlbum(album, artist) {
    const seq = ++libReq;
    try {
      const data = await API.get("albums/tracks", { album, artist });
      if (seq !== libReq) return;
      libFolderStack = [];
      libDrill = { kind: "album", album, artist, tracks: data.tracks || [], cover_hash: data.cover_hash || "" };
      libraryQuery = "";
      L.libInput.value = "";
      updateLibInput();
      renderLibraryList({ resetScroll: true });
      updateLibraryStack();
      L.libBack.focus({ preventScroll: true });
    } catch (error) {
      if (seq === libReq) toast(`Не удалось открыть альбом: ${error.message}`);
    }
  }

  async function openLibPlaylist(id) {
    const seq = ++libReq;
    try {
      const data = await API.get(`playlists/${id}`);
      if (seq !== libReq) return;
      libFolderStack = [];
      libDrill = { kind: "playlist", id, name: (data.playlist && data.playlist.name) || "Плейлист", tracks: data.tracks || [] };
      libraryQuery = "";
      L.libInput.value = "";
      updateLibInput();
      renderLibraryList({ resetScroll: true });
      L.libBack.focus({ preventScroll: true });
    } catch (error) {
      if (seq === libReq) toast(`Не удалось открыть плейлист: ${error.message}`);
    }
  }

  async function enterLibFolder(path, push = true) {
    const seq = ++libReq;
    try {
      const data = await API.get("browse", { path });
      if (seq !== libReq) return;
      if (push) libFolderStack.push(data.path);
      libDrill = { kind: "folder", path: data.path, folders: data.folders || [], tracks: data.tracks || [] };
      libraryQuery = "";
      L.libInput.value = "";
      updateLibInput();
      renderLibraryList({ resetScroll: true });
      L.libBack.focus({ preventScroll: true });
    } catch (error) {
      if (seq === libReq) toast(`Не удалось открыть папку: ${error.message}`);
    }
  }

  function libGoBack() {
    if (!libDrill) return;
    ++libReq;
    if (libDrill.kind === "folder" && libFolderStack.length > 1) {
      libFolderStack.pop();
      enterLibFolder(libFolderStack[libFolderStack.length - 1], false);
      return;
    }
    libDrill = null;
    libFolderStack = [];
    libraryQuery = "";
    L.libInput.value = "";
    updateLibInput();
    renderLibraryList({ resetScroll: true });
    updateLibraryStack();
    const activeTab = L.libTabs.find((button) => button.dataset.lqTab === lqTab);
    if (activeTab) activeTab.focus({ preventScroll: true });
  }

  async function libAddFolder() {
    try {
      if (typeof addFolder === "function") await addFolder();
    } catch (error) {
      toast(`Не удалось добавить папку: ${error.message}`);
    } finally {
      libFolderStack = [];
      libDrill = null;
      await ensureLibraryData(true);
      if (lqModal === "library" && lqTab === "folders") updateLibraryHeader();
    }
  }

  async function libNewPlaylist() {
    try {
      if (typeof createPlaylistPrompt === "function") await createPlaylistPrompt();
    } catch (error) {
      toast(`Не удалось создать плейлист: ${error.message}`);
    } finally {
      libDrill = null;
      await ensureLibraryData(true);
    }
  }

  async function rescanFolder() {
    if (!libDrill || libDrill.kind !== "folder") return;
    const path = libDrill.path;
    try {
      const result = await API.post("scan", { path });
      toast(result.started ? "Сканирую папку…" : "Сканирование уже идёт");
      if (typeof pollScan === "function") pollScan();
      if (libRescanTimer) clearInterval(libRescanTimer);
      libRescanTimer = setInterval(async () => {
        try {
          const status = await API.get("scan/status");
          if (status.running) return;
          clearInterval(libRescanTimer);
          libRescanTimer = 0;
          if (lqModal === "library" && libDrill && libDrill.kind === "folder" && libDrill.path === path) {
            const data = await API.get("browse", { path });
            libDrill = { kind: "folder", path: data.path, folders: data.folders || [], tracks: data.tracks || [] };
            renderLibraryList({ resetScroll: false });
          }
        } catch (error) {
          clearInterval(libRescanTimer);
          libRescanTimer = 0;
        }
      }, 900);
    } catch (error) {
      toast(`Не удалось запустить сканирование: ${error.message}`);
    }
  }

  function updateLibraryStack() {
    let front = null;
    let others = [];
    if (lqTab === "albums") {
      const coveredAlbums = (libCache.albums || []).filter((album) => album.cover_hash).map((album) => ({
        album: album.album || "Без названия", artist: album.album_artist || "", year: "", hash: album.cover_hash || "",
      }));
      if (libDrill && libDrill.kind === "album") {
        const fallbackHash = (libDrill.tracks.find((track) => track.cover_hash) || {}).cover_hash || "";
        front = { album: libDrill.album, artist: libDrill.artist || "", year: "", hash: libDrill.cover_hash || fallbackHash };
        const needle = String(libDrill.album || "").toLowerCase();
        others = front.hash
          ? coveredAlbums.filter((album) => album.album.toLowerCase() !== needle).slice(0, 2)
          : coveredAlbums.slice(0, 2);
      } else if (coveredAlbums.length) {
        front = coveredAlbums[0];
        others = coveredAlbums.slice(1, 3);
      }
    }
    if (!front) {
      const track = stageTrack();
      front = {
        album: (track && track.album) || "Без альбома",
        artist: (track && track.artist) || "",
        year: track && track.year ? String(track.year) : "",
        hash: (track && track.cover_hash) || "",
      };
      const seen = new Set([front.hash || `album:${front.album}`]);
      for (const item of state.tracks || []) {
        if (!item || !item.cover_hash) continue;
        if (seen.has(item.cover_hash)) continue;
        seen.add(item.cover_hash);
        others.push({ album: item.album || "Без названия", artist: item.artist || "", year: item.year ? String(item.year) : "", hash: item.cover_hash });
        if (others.length >= 2) break;
      }
    }
    const items = [front, others[0] || null, others[1] || null];
    items.forEach((item, index) => {
      const box = L.stacks[index];
      if (!box) return;
      const img = box.querySelector("img");
      if (item && item.hash) {
        img.src = API.thumb(item.hash, 480);
        img.alt = item.album + (item.artist ? " — " + item.artist : "");
        img.hidden = false;
        box.classList.remove("is-empty");
      } else {
        img.removeAttribute("src");
        img.alt = "";
        img.hidden = true;
        box.classList.add("is-empty");
      }
    });
    if (L.stackKicker) {
      L.stackKicker.textContent = lqTab === "albums"
        ? (libDrill && libDrill.kind === "album" ? "Обложка альбома" : "Обложки альбомов")
        : "Сейчас играет";
    }
    L.stackAlbum.textContent = front.album;
    L.stackMeta.textContent = [front.artist, front.year].filter(Boolean).join(" · ");
  }

  /* ------------------------------------------------- add-to-playlist picker */
  function closeStagePicker({ restore = true } = {}) {
    if (!stagePicker) return;
    const { el, anchor } = stagePicker;
    stagePicker = null;
    if (el && el.parentNode) el.parentNode.removeChild(el);
    if (anchor) {
      anchor.setAttribute("aria-expanded", "false");
      if (restore && document.contains(anchor) && typeof anchor.focus === "function") {
        anchor.focus({ preventScroll: true });
      }
    }
  }

  async function openStagePicker(anchor, trackId) {
    if (stagePicker) closeStagePicker({ restore: false });
    const rect = anchor.getBoundingClientRect();
    const el = document.createElement("div");
    el.className = "menu lq-pmenu";
    el.id = "lq-pmenu";
    el.setAttribute("role", "menu");
    el.setAttribute("aria-label", "Добавить в плейлист");
    el.innerHTML = '<div class="lq-pmenu-note">Добавить в плейлист…</div>';
    const position = () => {
      const width = el.offsetWidth || 240;
      const height = el.offsetHeight || 120;
      const left = clamp(rect.left + rect.width - width, 12, window.innerWidth - width - 12);
      const above = rect.bottom + 8 + height > window.innerHeight - 12;
      el.style.left = `${Math.round(left)}px`;
      el.style.top = `${Math.round(above ? Math.max(12, rect.top - height - 8) : rect.bottom + 8)}px`;
    };
    anchor.setAttribute("aria-haspopup", "menu");
    anchor.setAttribute("aria-expanded", "true");
    anchor.setAttribute("aria-controls", "lq-pmenu");
    stageEl.appendChild(el);
    stagePicker = { el, anchor, trackId };
    position();
    el.tabIndex = -1;
    el.focus({ preventScroll: true });
    let playlists = [];
    try {
      const data = await API.get("playlists");
      playlists = data.playlists || [];
    } catch (error) {
      playlists = [];
    }
    if (!stagePicker || stagePicker.el !== el) return;
    el.innerHTML = playlists.map((item) => `<button type="button" role="menuitem" data-lq-pick="${item.id}">${esc(item.name)}</button>`).join("")
      + '<button type="button" role="menuitem" data-lq-pick="new">＋ Новый плейлист…</button>';
    position();
    const first = el.querySelector("button");
    if (first) first.focus({ preventScroll: true });
    el.addEventListener("keydown", (event) => {
      const items = Array.from(el.querySelectorAll('button[role="menuitem"]'));
      const index = items.indexOf(document.activeElement);
      if (event.key === "ArrowDown") {
        event.preventDefault();
        event.stopPropagation();
        items[(index + 1) % items.length].focus();
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        event.stopPropagation();
        items[(index - 1 + items.length) % items.length].focus();
      } else if (event.key === "Home") {
        event.preventDefault();
        items[0].focus();
      } else if (event.key === "End") {
        event.preventDefault();
        items[items.length - 1].focus();
      } else if (event.key === "Escape") {
        event.preventDefault();
        event.stopImmediatePropagation();
        closeStagePicker();
      } else if (event.key === "Tab") {
        closeStagePicker();
      }
    });
    el.addEventListener("click", async (event) => {
      const button = event.target.closest("button[data-lq-pick]");
      if (!button) return;
      const pick = button.dataset.lqPick;
      if (pick === "new") {
        closeStagePicker({ restore: false });
        modalReturnFocus = anchor;
        let name = "";
        try {
          name = typeof askText === "function" ? await askText("Новый плейлист", "", "Название плейлиста") : "";
        } catch (error) {
          name = "";
        }
        if (!name || !name.trim()) {
          modalReturnFocus = null;
          if (document.contains(anchor)) anchor.focus({ preventScroll: true });
          return;
        }
        try {
          const created = await API.post("playlists", { name: name.trim() });
          await API.post(`playlists/${created.id}/tracks`, { track_id: trackId });
          toast(`Добавлено в плейлист «${name.trim()}»`);
          libCache.playlists = null;
          if (lqModal === "library" && lqTab === "playlists" && !libDrill) ensureLibraryData(true);
        } catch (error) {
          toast(`Не удалось добавить: ${error.message}`);
        }
        if (document.contains(anchor)) anchor.focus({ preventScroll: true });
        return;
      }
      const playlist = playlists.find((item) => String(item.id) === String(pick));
      closeStagePicker({ restore: true });
      try {
        await API.post(`playlists/${pick}/tracks`, { track_id: trackId });
        toast(playlist ? `Добавлено в плейлист «${playlist.name}»` : "Добавлено в плейлист");
        libCache.playlists = null;
        if (lqModal === "library" && lqTab === "playlists" && !libDrill) ensureLibraryData(true);
      } catch (error) {
        toast(`Не удалось добавить: ${error.message}`);
      }
    });
  }

  function openLibrary(opener, { tab = null } = {}) {
    ensureStage();
    if (lqModal === "library") {
      if (tab && tab !== lqTab) setLibraryTab(tab);
      L.libInput.focus({ preventScroll: true });
      return;
    }
    if (immersive) setImmersive(false, { restoreFocus: false });
    closeLqMenu({ restore: false });
    if (!lqModal) lqOpener = opener || document.activeElement;
    hideStageModals();
    if (tab && ["tracks", "albums", "folders", "playlists", "online"].includes(tab)) lqTab = tab;
    libDrill = null;
    libFolderStack = [];
    libraryQuery = "";
    L.libInput.value = lqTab === "online" ? (onlineState.query || "") : "";
    ++libReq;
    syncLibTabs();
    if (libCache[lqTab] || lqTab === "tracks" || lqTab === "online") {
      renderLibraryList({ resetScroll: true });
    } else {
      updateLibraryHeader();
      renderLibraryBar();
      L.libList.innerHTML = libEmpty("Загружаю…");
      updateLibraryActive();
    }
    updateLibraryStack();
    if (lqTab !== "tracks") ensureLibraryData(true);
    L.library.hidden = false;
    L.railLibrary.setAttribute("aria-expanded", "true");
    L.base.inert = true;
    lqModal = "library";
    updateLibListFade();
    L.libInput.focus({ preventScroll: true });
  }

  function refreshLibraryData() {
    updateLibraryHeader();
    if (lqModal === "library") {
      if (lqTab === "tracks" && !libDrill) renderLibraryList({ resetScroll: false });
      updateLibraryStack();
    }
  }

  /* ----------------------------------------------------------- lyrics dialog */
  function centerLyricLine(row, instant = false) {
    if (!row || !L.lyricsViewport) return;
    const viewport = L.lyricsViewport;
    const top = row.offsetTop - Math.max(16, (viewport.clientHeight - row.offsetHeight) / 2);
    viewport.scrollTo({ top: Math.max(0, top), behavior: instant ? "auto" : "smooth" });
  }

  function setOverlayIndex(active, { instant = false, forceScroll = false } = {}) {
    if (overlayRoll.mode !== "synced" || !lyricsParsed || !lyricsParsed.synced) return;
    const lines = lyricsParsed.synced;
    const index = clamp(active, 0, lines.length - 1);
    if (index === overlayRoll.index && !forceScroll) return;
    const changed = index !== overlayRoll.index;
    overlayRoll.index = index;
    const rows = L.lyricsTrack.querySelectorAll(".lq-lyric-line");
    rows.forEach((row) => {
      const i = Number(row.dataset.i);
      row.classList.toggle("is-active", i === index);
      row.classList.toggle("is-near", Math.abs(i - index) === 1);
      if (i === index) row.setAttribute("aria-current", "true");
      else row.removeAttribute("aria-current");
    });
    const target = rows[index];
    if (target && (forceScroll || (changed && Date.now() >= lyricsFollowPauseUntil))) {
      centerLyricLine(target, instant);
    }
  }

  // The overlay always shows the complete lyrics (scrollable); only the hero preview is a 3-line reel.
  function renderLyricsOverlay({ instant = false } = {}) {
    if (!L.lyricsTrack) return;
    const track = stageTrack();
    const usable = Boolean(lyricsParsed && isCurrent(track));
    const body = L.lyricsBody;
    const trackEl = L.lyricsTrack;
    const hadTrackFocus = Boolean(trackEl.contains(document.activeElement));
    const closeButton = L.lyrics.querySelector("[data-lq-close]");
    // Rebuilding rows replaces the focused line; keep keyboard/screen-reader focus inside the dialog.
    const focusOverlay = (allowRow) => {
      if (lqModal !== "lyrics") return;
      const row = allowRow ? trackEl.querySelector(".lq-lyric-line.is-active") : null;
      const target = row || closeButton;
      if (target && typeof target.focus === "function") target.focus({ preventScroll: true });
    };
    if (!usable || (!lyricsParsed.synced && !lyricsParsed.plain)) {
      L.lyricsKicker.textContent = "Текст песни";
      body.hidden = true;
      L.lyricsEmpty.hidden = false;
      overlayRoll = { version: -1, mode: "empty", index: -1 };
      trackEl.innerHTML = "";
      if (hadTrackFocus) pendingLyricRowFocus = true;
      if (hadTrackFocus || pendingLyricRowFocus) focusOverlay(false);
      return;
    }
    body.hidden = false;
    L.lyricsEmpty.hidden = true;
    body.className = "lq-ov-body lq-lyrics-body";
    if (lyricsParsed.synced) {
      const lines = lyricsParsed.synced;
      const rebuild = overlayRoll.version !== lyricsVersion || overlayRoll.mode !== "synced";
      if (rebuild) {
        overlayRoll = { version: lyricsVersion, mode: "synced", index: -1 };
        trackEl.dataset.mode = "synced";
        trackEl.innerHTML = lines.map((line, i) => `<button type="button" class="lq-lyric-line" data-i="${i}" aria-label="Перейти к строке ${fmt(line.time)}: ${esc(line.text)}"><span class="lq-lyric-time">${fmt(line.time)}</span><span class="lq-lyric-text">${lineWordHtml(line.text)}</span></button>`).join("");
        lyricsFollowPauseUntil = 0;
      }
      L.lyricsKicker.textContent = `Текст из LRCLIB · ${lines.length} ${plural(lines.length, "строка", "строки", "строк")}`;
      const active = currentLyricIndex >= 0 ? currentLyricIndex : 0;
      setOverlayIndex(active, { instant: instant || rebuild, forceScroll: rebuild || instant });
      if (hadTrackFocus || pendingLyricRowFocus) {
        pendingLyricRowFocus = false;
        focusOverlay(true);
      }
      return;
    }
    L.lyricsKicker.textContent = "Текст без синхронизации";
    if (overlayRoll.version !== lyricsVersion || overlayRoll.mode !== "plain") {
      overlayRoll = { version: lyricsVersion, mode: "plain", index: 0 };
      trackEl.dataset.mode = "plain";
      trackEl.innerHTML = lyricsParsed.plain.map((line) => `<p class="lq-plain-line">${esc(line)}</p>`).join("");
      L.lyricsViewport.scrollTop = 0;
      const shouldFocus = hadTrackFocus || pendingLyricRowFocus;
      pendingLyricRowFocus = false;
      if (shouldFocus) focusOverlay(false);
    }
  }

  function openLyrics(opener) {
    ensureStage();
    if (immersive) setImmersive(false, { restoreFocus: false });
    closeLqMenu({ restore: false });
    if (!lqModal) lqOpener = opener || document.activeElement;
    hideStageModals();
    pendingLyricRowFocus = false;
    lyricsFollowPauseUntil = 0;
    const { active } = refreshLyricsState();
    currentLyricIndex = active;
    renderLyricsOverlay({ instant: true });
    L.lyrics.hidden = false;
    L.base.inert = true;
    lqModal = "lyrics";
    const activeRow = L.lyricsTrack.querySelector(".lq-lyric-line.is-active");
    if (activeRow) centerLyricLine(activeRow, true);
    const closeButton = L.lyrics.querySelector("[data-lq-close]");
    if (closeButton) closeButton.focus({ preventScroll: true });
  }

  /* ------------------------------------------------------------ queue drawer */
  function renderQueueDrawer() {
    if (!L.queueList) return;
    const ids = state.queue || [];
    const rows = ids.map((id) => trackById(id)).filter(Boolean);
    if (!rows.length) {
      L.queueList.innerHTML = '<div class="lq-queue-empty">Очередь пуста — включите трек из библиотеки.</div>';
      return;
    }
    L.queueList.innerHTML = rows.map((track) => {
      const active = isCurrent(track);
      const thumb = coverThumb(track, 160);
      const sub = [track.artist || "Неизвестный исполнитель", track.album || "Без альбома"].join(" · ");
      return `<div class="lq-queue-item${active ? " current" : ""}" data-lq-queue-item="${track.id}">
        <button type="button" class="lq-queue-row${active ? " current" : ""}" data-lq-queue="${track.id}"${active ? ' aria-current="true"' : ""}>
          ${thumb ? `<img src="${esc(thumb)}" alt="">` : '<span class="lq-queue-ph"></span>'}
          <span class="lq-queue-copy"><b>${esc(track.title || "Без названия")}</b><span>${esc(sub)}</span></span>
          <span class="lq-queue-time">${fmt(track.duration)}</span>
        </button>
        <button type="button" class="lq-queue-remove" data-lq-queue-remove="${track.id}" title="Убрать из очереди" aria-label="Убрать из очереди: ${esc(track.title || "Без названия")}">${SVGS.x}</button>
      </div>`;
    }).join("");
  }

  function updateQueueActive() {
    if (!L.queueList || lqModal !== "queue") return;
    const currentId = state.currentId === null || state.currentId === undefined ? NaN : Number(state.currentId);
    L.queueList.querySelectorAll("[data-lq-queue-item]").forEach((item) => {
      const active = Number(item.dataset.lqQueueItem) === currentId;
      item.classList.toggle("current", active);
      const row = item.querySelector(".lq-queue-row");
      if (!row) return;
      row.classList.toggle("current", active);
      if (active) row.setAttribute("aria-current", "true");
      else row.removeAttribute("aria-current");
    });
  }

  function openQueue(opener) {
    ensureStage();
    if (lqModal === "queue") return;
    if (immersive) setImmersive(false, { restoreFocus: false });
    if (!lqModal) lqOpener = opener || document.activeElement;
    hideStageModals();
    renderQueueDrawer();
    L.queue.classList.add("open");
    L.scrim.classList.add("open");
    L.queue.removeAttribute("inert");
    L.queue.setAttribute("aria-hidden", "false");
    L.railQueue.setAttribute("aria-expanded", "true");
    L.base.inert = true;
    lqModal = "queue";
    L.queueClose.focus({ preventScroll: true });
  }

  function anyClassicModalOpen() {
    return Boolean(document.querySelector(".modal:not([hidden])"));
  }

  function hideStageModals() {
    if (closeTimer) { clearTimeout(closeTimer); closeTimer = 0; }
    closeToken += 1;
    if (lqMenuOpen) closeLqMenu({ restore: false });
    if (stagePicker) closeStagePicker({ restore: false });
    if (libRescanTimer) { clearInterval(libRescanTimer); libRescanTimer = 0; }
    L.library.classList.remove("is-closing");
    L.lyrics.classList.remove("is-closing");
    L.library.hidden = true;
    L.lyrics.hidden = true;
    L.queue.classList.remove("open");
    L.scrim.classList.remove("open");
    L.queue.setAttribute("inert", "");
    L.queue.setAttribute("aria-hidden", "true");
    L.railLibrary.setAttribute("aria-expanded", "false");
    L.railQueue.setAttribute("aria-expanded", "false");
    L.base.inert = anyClassicModalOpen();
    if (!L.base.inert) L.base.removeAttribute("aria-hidden");
    pendingLyricRowFocus = false;
    lqModal = null;
  }

  function closeStageModals({ restore = true, animate = true } = {}) {
    const modal = lqModal;
    const opener = lqOpener;
    const reduced = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (animate && !reduced && (modal === "library" || modal === "lyrics")) {
      const el = modal === "library" ? L.library : L.lyrics;
      lqModal = null;
      lqOpener = null;
      pendingLyricRowFocus = false;
      el.classList.add("is-closing");
      L.base.inert = true;
      const token = closeToken;
      // Let the overlay fade/slide out before hiding it and returning focus to the opener.
      closeTimer = setTimeout(() => {
        if (token !== closeToken) return;
        hideStageModals();
        if (restore && opener && document.contains(opener) && typeof opener.focus === "function") {
          opener.focus({ preventScroll: true });
        }
      }, 220);
      return;
    }
    hideStageModals();
    lqOpener = null;
    const target = opener;
    if (restore && target && document.contains(target) && typeof target.focus === "function") {
      target.focus({ preventScroll: true });
    }
  }

  /* ------------------------------------------------------------ top menu */
  function syncMenuState() {
    if (!L.menu) return;
    const shuffle = Boolean(state.shuffle);
    const repeat = state.repeat || "off";
    const shuffleItem = L.menu.querySelector('[data-lq-menu="shuffle"]');
    if (shuffleItem) shuffleItem.setAttribute("aria-checked", shuffle ? "true" : "false");
    const repeatItem = L.menu.querySelector('[data-lq-menu="repeat"]');
    if (repeatItem) repeatItem.classList.toggle("is-on", repeat !== "off");
    if (L.mmShuffle) L.mmShuffle.textContent = shuffle ? "вкл" : "выкл";
    if (L.mmRepeat) L.mmRepeat.textContent = repeat === "one" ? "трек" : repeat === "all" ? "список" : "выкл";
  }

  function openLqMenu() {
    if (!L.menu || !L.openMenu || immersive) return;
    syncMenuState();
    L.menu.hidden = false;
    const rect = L.openMenu.getBoundingClientRect();
    const width = L.menu.offsetWidth || 260;
    const right = Math.round(Math.max(12, Math.min(window.innerWidth - rect.right, window.innerWidth - width - 12)));
    L.menu.style.top = `${Math.round(rect.bottom + 10)}px`;
    L.menu.style.right = `${right}px`;
    L.menu.style.left = "auto";
    L.openMenu.setAttribute("aria-expanded", "true");
    lqMenuOpen = true;
    const first = L.menu.querySelector('[role^="menuitem"]');
    if (first) first.focus({ preventScroll: true });
  }

  function closeLqMenu({ restore = true } = {}) {
    if (!lqMenuOpen || !L.menu) return;
    lqMenuOpen = false;
    L.menu.hidden = true;
    if (L.openMenu) L.openMenu.setAttribute("aria-expanded", "false");
    if (restore && L.openMenu && !immersive) L.openMenu.focus({ preventScroll: true });
  }

  async function runMenuAction(action) {
    try {
      if (action === "lyrics") {
        openLyrics(L.line);
      } else if (action === "edit-lyrics") {
        if (state.currentId !== null && state.currentId !== undefined) {
          modalReturnFocus = L.openMenu;
          if (typeof openLyricsEditor === "function") openLyricsEditor();
        } else {
          toast("Сначала включите трек");
        }
      } else if (action === "edit-meta") {
        const track = stageTrack();
        if (track && typeof openEditor === "function") {
          modalReturnFocus = L.openMenu;
          openEditor(track.id);
        }
      } else if (action === "lyrics-search") {
        if (typeof openLyricsSearch === "function") {
          modalReturnFocus = L.openMenu;
          openLyricsSearch();
        }
      } else if (action === "online") {
        openLibrary(L.openMenu, { tab: "online" });
      } else if (action === "add-folder") {
        modalReturnFocus = L.openMenu;
        if (typeof addFolder === "function") await addFolder();
        libCache.folders = null;
        libCache.albums = null;
        if (lqModal === "library" && ["folders", "albums"].includes(lqTab)) ensureLibraryData(true);
      } else if (action === "add-files") {
        modalReturnFocus = L.openMenu;
        if (typeof addTracksFromPath === "function") await addTracksFromPath();
        libCache.albums = null;
        libCache.playlists = null;
        if (lqModal === "library" && ["albums", "playlists"].includes(lqTab) && !libDrill) {
          libCache[lqTab] = null;
          ensureLibraryData(true);
        }
      } else if (action === "hide") {
        setImmersive(true);
      } else if (action === "settings") {
        if (typeof openSettings === "function") {
          modalReturnFocus = L.openMenu;
          openSettings();
        }
      } else if (action === "classic") {
        setStyle("classic", true);
      }
    } catch (error) {
      toast(`Не получилось: ${error.message}`);
    }
  }

  /* -------------------------------------------------------- hide interface */
  function clearImmersiveTimers() {
    clearTimeout(hintTimer);
    clearTimeout(idleTimer);
    hintTimer = 0;
    idleTimer = 0;
  }

  function armIdleCursor(awake = true) {
    if (!stageEl || !immersive) return;
    if (awake) {
      stageEl.classList.add("is-awake");
      stageEl.classList.remove("is-idle");
    }
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      if (!immersive || !stageEl) return;
      stageEl.classList.add("is-idle");
      if (document.activeElement !== L.reveal) stageEl.classList.remove("is-awake");
    }, 1800);
  }

  function setImmersive(on, { restoreFocus = true, focusReveal = true } = {}) {
    if (!stageEl) return;
    const next = Boolean(on);
    if (next === immersive) return;
    if (next) {
      if (stagePicker) closeStagePicker({ restore: false });
      if (lqModal) closeStageModals({ restore: false, animate: false });
      if (lqMenuOpen) closeLqMenu({ restore: false });
      immersive = true;
      clearImmersiveTimers();
      stageEl.classList.add("is-immersive");
      L.base.inert = true;
      L.base.setAttribute("aria-hidden", "true");
      L.hint.classList.add("is-visible");
      hintTimer = setTimeout(() => {
        if (L.hint) L.hint.classList.remove("is-visible");
      }, 2600);
      if (focusReveal) {
        stageEl.classList.add("is-awake");
        if (typeof L.reveal.focus === "function") L.reveal.focus({ preventScroll: true });
      } else {
        stageEl.classList.remove("is-awake");
      }
      armIdleCursor(false);
      return;
    }
    immersive = false;
    clearImmersiveTimers();
    stageEl.classList.remove("is-immersive", "is-idle", "is-awake");
    L.base.inert = Boolean(lqModal) || anyClassicModalOpen();
    L.base.removeAttribute("aria-hidden");
    L.hint.classList.remove("is-visible");
    if (restoreFocus) {
      const target = L.hideUi || L.base;
      if (target && typeof target.focus === "function") target.focus({ preventScroll: true });
    }
  }

  /* ---------------------------------------------------------------- events */
  function bindStageEvents() {
    L.openSearch.addEventListener("click", () => openLibrary(L.openSearch, { tab: "tracks" }));
    L.railLibrary.addEventListener("click", () => openLibrary(L.railLibrary));
    L.railQueue.addEventListener("click", () => {
      if (lqModal === "queue") closeStageModals(); else openQueue(L.railQueue);
    });
    L.railHome.addEventListener("click", () => {
      closeStageModals({ restore: false });
    });
    L.gear.addEventListener("click", () => {
      closeLqMenu({ restore: false });
      modalReturnFocus = L.gear;
      if (typeof openSettings === "function") openSettings();
    });

    L.openMenu.addEventListener("click", (event) => {
      event.stopPropagation();
      if (lqMenuOpen) closeLqMenu(); else openLqMenu();
    });
    L.menu.addEventListener("click", (event) => {
      const item = event.target.closest("[data-lq-menu]");
      if (!item) return;
      const action = item.dataset.lqMenu;
      if (action === "shuffle" || action === "repeat") {
        if (action === "shuffle") state.shuffle = !state.shuffle;
        else state.repeat = state.repeat === "off" ? "all" : state.repeat === "all" ? "one" : "off";
        try { if (typeof syncTransport === "function") syncTransport(); } catch (error) { /* ignore */ }
        syncMenuState();
        return;
      }
      closeLqMenu({ restore: false });
      runMenuAction(action);
    });
    L.menu.addEventListener("keydown", (event) => {
      const items = Array.from(L.menu.querySelectorAll('[role^="menuitem"]'));
      const index = items.indexOf(document.activeElement);
      if (event.key === "ArrowDown") {
        event.preventDefault();
        items[(index + 1) % items.length].focus();
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        items[(index - 1 + items.length) % items.length].focus();
      } else if (event.key === "Home") {
        event.preventDefault();
        items[0].focus();
      } else if (event.key === "End") {
        event.preventDefault();
        items[items.length - 1].focus();
      } else if (event.key === "Tab") {
        // Restore focus to the menu button so Tab continues from it into the search pill.
        closeLqMenu();
      }
    });

    L.hideUi.addEventListener("click", (event) => {
      // Mouse clicks keep focus out of the reveal pill (no loud ring); keyboard activation focuses it.
      setImmersive(true, { focusReveal: event.detail === 0 });
    });
    stageEl.addEventListener("click", (event) => {
      if (immersive) {
        event.preventDefault();
        event.stopPropagation();
        setImmersive(false);
        return;
      }
      if (lqMenuOpen && !event.target.closest("#lq-menu") && !event.target.closest("#lq-open-menu")) {
        closeLqMenu({ restore: false });
      }
      if (stagePicker && !event.target.closest("#lq-pmenu") && !event.target.closest(".lq-l-add")) {
        closeStagePicker({ restore: false });
      }
    }, true);
    stageEl.addEventListener("pointermove", () => {
      if (immersive) armIdleCursor(true);
    });
    L.reveal.addEventListener("blur", () => {
      if (immersive) armIdleCursor(false);
    });

    L.prev.addEventListener("click", stagePrev);
    L.next.addEventListener("click", stageNext);
    L.play.addEventListener("click", stageTogglePlay);
    L.nextPreview.addEventListener("click", stageNext);
    L.volume.addEventListener("click", () => {
      el.audio.muted = !el.audio.muted;
      updateVolumeUI(el.audio.muted);
    });

    L.line.addEventListener("click", () => openLyrics(L.line));
    L.line.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLyrics(L.line);
      }
    });

    L.progress.addEventListener("pointerdown", (event) => {
      if (event.button !== 0 || L.progress.classList.contains("is-disabled")) return;
      event.preventDefault();
      progressDragging = true;
      if (L.progress.setPointerCapture) L.progress.setPointerCapture(event.pointerId);
      seekFromPointer(event);
    });
    L.progress.addEventListener("pointermove", (event) => {
      if (progressDragging) seekFromPointer(event);
    });
    ["pointerup", "pointercancel"].forEach((name) => {
      L.progress.addEventListener(name, () => { progressDragging = false; });
    });
    L.progress.addEventListener("keydown", (event) => {
      const track = stageTrack();
      const audio = el.audio;
      if (!isCurrent(track) || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
      const duration = audio.duration;
      let target = null;
      if (event.key === "ArrowRight" || event.key === "ArrowUp") target = audio.currentTime + 5;
      else if (event.key === "ArrowLeft" || event.key === "ArrowDown") target = audio.currentTime - 5;
      else if (event.key === "PageUp") target = audio.currentTime + 30;
      else if (event.key === "PageDown") target = audio.currentTime - 30;
      else if (event.key === "Home") target = 0;
      else if (event.key === "End") target = duration;
      if (target === null) return;
      event.preventDefault();
      event.stopPropagation();
      audio.currentTime = clamp(target, 0, duration);
      updateLive(true);
    });

    L.libTabs.forEach((button, index) => {
      button.addEventListener("click", () => setLibraryTab(button.dataset.lqTab));
      button.addEventListener("keydown", (event) => {
        if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
        event.preventDefault();
        event.stopPropagation();
        let next = index;
        if (event.key === "ArrowRight") next = (index + 1) % L.libTabs.length;
        else if (event.key === "ArrowLeft") next = (index - 1 + L.libTabs.length) % L.libTabs.length;
        else if (event.key === "Home") next = 0;
        else next = L.libTabs.length - 1;
        setLibraryTab(L.libTabs[next].dataset.lqTab);
        L.libTabs[next].focus();
      });
    });
    L.libBack.addEventListener("click", libGoBack);
    L.libAction.addEventListener("click", () => {
      const kind = L.libAction.dataset.lqLibAction;
      if (kind === "play") playDrillAll();
      else if (kind === "rescan") rescanFolder();
      else if (kind === "add-folder") libAddFolder();
      else if (kind === "add-playlist") libNewPlaylist();
      else if (kind === "online-search") runOnlineSearch();
    });
    L.libAction2.addEventListener("click", () => {
      if (lqTab === "online") chooseOnlineFolderStage();
    });

    L.libInput.addEventListener("input", () => {
      if (lqTab === "online") return;
      libraryQuery = L.libInput.value || "";
      renderLibraryList({ resetScroll: true });
    });
    L.libInput.addEventListener("keydown", (event) => {
      if (lqTab !== "online" || event.key !== "Enter") return;
      event.preventDefault();
      runOnlineSearch();
    });
    L.libList.addEventListener("scroll", updateLibListFade, { passive: true });
    window.addEventListener("resize", () => {
      if (lqModal === "library") updateLibListFade();
      fitHeroLines();
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => fitHeroLines()).catch(() => {});
    L.libList.addEventListener("click", (event) => {
      const download = event.target.closest("[data-lq-download]");
      if (download) {
        downloadStageOnline(download.dataset.lqDownload, download);
        return;
      }
      const add = event.target.closest(".lq-l-add");
      if (add) {
        event.stopPropagation();
        openStagePicker(add, Number(add.dataset.add));
        return;
      }
      const albumRow = event.target.closest("[data-lq-album]");
      if (albumRow) {
        openLibAlbum(albumRow.dataset.lqAlbum, albumRow.dataset.lqAlbumArtist || "");
        return;
      }
      const folderRow = event.target.closest("[data-lq-folder]");
      if (folderRow) {
        if (!libDrill) libFolderStack = [];
        enterLibFolder(folderRow.dataset.lqFolder, true);
        return;
      }
      const playlistRow = event.target.closest("[data-lq-playlist]");
      if (playlistRow) {
        openLibPlaylist(Number(playlistRow.dataset.lqPlaylist));
        return;
      }
      const row = event.target.closest("[data-lq-track]");
      if (!row) return;
      const id = Number(row.dataset.lqTrack);
      const ids = currentPlayableTracks().map((track) => track.id);
      // Stay in the library: playback starts in place and the active row follows the track.
      if (ids.length) playCollection(ids, id); else playTrack(id);
    });

    L.lyricsTrack.addEventListener("click", (event) => {
      const row = event.target.closest(".lq-lyric-line[data-i]");
      if (!row || !lyricsParsed || !lyricsParsed.synced) return;
      const item = lyricsParsed.synced[Number(row.dataset.i)];
      const track = stageTrack();
      if (!item || !isCurrent(track)) return;
      el.audio.currentTime = item.time;
      updateLive(true);
      lyricsFollowPauseUntil = 0;
      currentLyricIndex = -1;
      syncLyricsNow();
    });
    ["wheel", "touchmove"].forEach((name) => {
      L.lyricsViewport.addEventListener(name, () => {
        lyricsFollowPauseUntil = Date.now() + 4500;
      }, { passive: true });
    });
    L.lyricsEdit.addEventListener("click", () => {
      modalReturnFocus = L.lyricsEdit;
      if (typeof openLyricsEditor === "function") openLyricsEditor();
    });
    L.lyricsAdd.addEventListener("click", () => {
      modalReturnFocus = L.lyricsAdd;
      if (typeof openLyricsEditor === "function") openLyricsEditor();
    });

    L.queueClose.addEventListener("click", () => closeStageModals());
    L.scrim.addEventListener("click", () => closeStageModals());
    L.queueList.addEventListener("click", (event) => {
      const removeBtn = event.target.closest("[data-lq-queue-remove]");
      if (removeBtn) {
        const id = Number(removeBtn.dataset.lqQueueRemove);
        const index = state.queue.indexOf(id);
        if (index < 0) return;
        const removed = state.queue[index];
        state.queue.splice(index, 1);
        // Match the classic drawer: dropping the playing track keeps the cursor on the previous slot,
        // so "next" continues with the track that shifted into the removed position.
        if (removed === state.currentId) {
          state.queueIndex = Math.min(index - 1, state.queue.length - 1);
        } else if (state.currentId !== null && state.currentId !== undefined) {
          state.queueIndex = state.queue.indexOf(state.currentId);
        } else {
          state.queueIndex = -1;
        }
        if (typeof persistQueue === "function") persistQueue();
        if (typeof renderQueue === "function") renderQueue();
        renderQueueDrawer();
        const rows = L.queueList.querySelectorAll(".lq-queue-row");
        const target = rows[Math.min(index, rows.length - 1)] || L.queueClose;
        target.focus({ preventScroll: true });
        return;
      }
      const row = event.target.closest("[data-lq-queue]");
      if (!row) return;
      const id = Number(row.dataset.lqQueue);
      closeStageModals();
      playTrack(id);
    });
    L.library.querySelectorAll("[data-lq-close]").forEach((button) => button.addEventListener("click", () => closeStageModals()));
    L.lyrics.querySelectorAll("[data-lq-close]").forEach((button) => button.addEventListener("click", () => closeStageModals()));

    ["play", "pause", "volumechange", "loadedmetadata", "durationchange", "seeked", "ended"].forEach((name) => {
      el.audio.addEventListener(name, () => {
        if (style === "liquid") updateLive(true);
      });
    });

    // Classic modals (metadata, lyrics editor, settings, prompts) live outside the stage:
    // make the stage inert, focus their first control and restore focus to the trigger on close.
    classicModalWasOpen = anyClassicModalOpen();
    if (typeof MutationObserver === "function") {
      const modalObserver = new MutationObserver(() => {
        const open = anyClassicModalOpen();
        const wasOpen = classicModalWasOpen;
        classicModalWasOpen = open;
        if (style !== "liquid" || !stageEl) return;
        if (open) {
          if (!immersive && !lqModal) L.base.inert = true;
          if (!wasOpen && !immersive) {
            const modal = document.querySelector(".modal:not([hidden])");
            if (modal && !modal.contains(document.activeElement)) {
              const target = modal.querySelector('input:not([type="hidden"]):not([hidden]):not([disabled]), textarea:not([hidden]):not([disabled]), select:not([hidden]):not([disabled]), button:not([hidden]):not([disabled])');
              if (target) target.focus({ preventScroll: true });
            }
          }
          return;
        }
        if (immersive) {
          modalReturnFocus = null;
          return;
        }
        const restored = modalReturnFocus;
        modalReturnFocus = null;
        const usable = (node) => Boolean(node && document.contains(node) && !(node.closest && node.closest("[inert]")));
        if (lqModal) {
          if (wasOpen) {
            const fallback = lqModal === "lyrics" ? L.lyrics.querySelector("[data-lq-close]")
              : lqModal === "library" ? L.libInput
                : lqModal === "queue" ? L.queueClose
                  : null;
            const target = usable(restored) ? restored : fallback;
            if (target && typeof target.focus === "function") target.focus({ preventScroll: true });
          }
          return;
        }
        if (L.base.inert !== open) L.base.inert = open;
        if (wasOpen) {
          const target = usable(restored) ? restored : L.openMenu;
          if (target && typeof target.focus === "function") target.focus({ preventScroll: true });
        }
      });
      modalObserver.observe(document.body, { attributes: true, attributeFilter: ["hidden"], subtree: true });
    }
  }

  /* ------------------------------------------------------------- sync / loop */
  function syncStage(force = false) {
    if (style !== "liquid" || !stageEl) return;
    try {
      const track = stageTrack();
      let changed = force;
      let trackChanged = force;
      const trackKey = track
        ? [track.id, track.cover_hash || "", track.title || "", track.artist || "", track.album || "", track.year || ""].join("\u0000")
        : "none";
      if (trackKey !== stageKey) {
        stageKey = trackKey;
        changed = true;
        trackChanged = true;
        renderHero(track);
        if (lqModal === "library") updateLibraryStack();
        if (lqModal === "library") updateLibraryActive();
        if (lqModal === "queue") updateQueueActive();
      }

      const tKey = `${(state.tracks || []).length}|${state.total || 0}|${state.loading ? 1 : 0}`;
      if (tKey !== tracksKey) {
        tracksKey = tKey;
        refreshLibraryData();
        if (track) renderMeta(track);
      }

      const preview = nextPreviewInfo();
      const nKey = nextPreviewKey(preview);
      if (nKey !== nextKey || force) {
        nextKey = nKey;
        renderNextPreview(preview);
      }

      const qKey = (state.queue || []).join(",");
      if (qKey !== queueKey) {
        queueKey = qKey;
        if (lqModal === "queue") {
          const ids = state.queue || [];
          const shown = Array.from(L.queueList.querySelectorAll("[data-lq-queue]")).map((node) => Number(node.dataset.lqQueue));
          const inSync = shown.length === ids.length && shown.every((value, index) => value === ids[index]);
          if (inSync) updateQueueActive(); else renderQueueDrawer();
        } else {
          updateQueueActive();
        }
        const previewNow = nextPreviewInfo();
        const nNow = nextPreviewKey(previewNow);
        if (nNow !== nextKey) { nextKey = nNow; renderNextPreview(previewNow); }
      }

      const lyricState = refreshLyricsState();
      if (trackChanged || lyricState.changed || force) {
        currentLyricIndex = lyricState.active;
        updateHeroLyric(track, currentLyricIndex, { instant: true });
        if (lqModal === "lyrics") renderLyricsOverlay({ instant: true });
      } else if (lyricState.active !== currentLyricIndex) {
        currentLyricIndex = lyricState.active;
        updateHeroLyric(track, currentLyricIndex);
        if (lqModal === "lyrics") setOverlayIndex(currentLyricIndex);
      }

      if (changed) updateLive(true);
    } catch (error) {
      /* keep the stage alive if app.js state is mid-update */
    }
  }

  function frame() {
    rafId = 0;
    if (style !== "liquid") return;
    updateLive();
    if (lyricsParsed && lyricsParsed.synced && lyricsOwner === state.currentId) syncLyricsNow();
    const now = performance.now();
    if (now - lastSyncAt >= 120) {
      lastSyncAt = now;
      syncStage();
    }
    rafId = requestAnimationFrame(frame);
  }

  function startLoop() {
    if (!rafId) rafId = requestAnimationFrame(frame);
  }

  /* ----------------------------------------------------------- style switch */
  function ensureStyleRow() {
    const card = document.querySelector("#settings-modal .settings-card");
    if (!card || document.getElementById("lq-style-choices")) return;
    const row = document.createElement("div");
    row.className = "setting-row column";
    row.id = "lq-style-row";
    row.innerHTML =
      "<span><b>Оформление</b><small>Liquid Stage: сцена, палитра из обложки, библиотека и очередь</small></span>" +
      '<div class="theme-choices" id="lq-style-choices">' +
      '<button type="button" class="theme-choice" data-lq-style="classic"><span class="swatch lq-swatch-classic"></span>Классика</button>' +
      '<button type="button" class="theme-choice" data-lq-style="liquid"><span class="swatch lq-swatch-liquid"></span>Liquid Stage</button>' +
      "</div>";
    const head = card.querySelector(".modal-head");
    if (head) head.insertAdjacentElement("afterend", row);
    else card.insertBefore(row, card.firstChild);
    row.addEventListener("click", (event) => {
      const button = event.target.closest("[data-lq-style]");
      if (!button) return;
      setStyle(button.dataset.lqStyle, true);
    });
    const keysRow = document.createElement("label");
    keysRow.className = "setting-row";
    keysRow.id = "lq-keys-row";
    keysRow.innerHTML =
      "<span><b>Горячие клавиши Liquid</b><small>H — скрыть интерфейс, L — текст, / — поиск, Ctrl+K — библиотека</small></span>" +
      '<input class="settings-toggle" type="checkbox" id="lq-setting-hotkeys">';
    row.insertAdjacentElement("afterend", keysRow);
    const keysToggle = keysRow.querySelector("#lq-setting-hotkeys");
    keysToggle.checked = hotkeysEnabled;
    keysToggle.addEventListener("change", () => {
      hotkeysEnabled = keysToggle.checked;
      API.post("settings", { key: HOTKEYS_KEY, value: hotkeysEnabled ? "1" : "0" }).catch(() => {});
      toast(hotkeysEnabled ? "Горячие клавиши включены" : "Горячие клавиши выключены");
    });
  }

  function syncStyleRows() {
    document.querySelectorAll("#lq-style-choices [data-lq-style]").forEach((button) => {
      const active = button.dataset.lqStyle === style;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    ["accent-choices", "base-choices"].forEach((id) => {
      const node = document.getElementById(id);
      const row = node ? node.closest(".setting-row") : null;
      if (row) row.hidden = style === "liquid";
    });
    const keysToggle = document.getElementById("lq-setting-hotkeys");
    if (keysToggle) keysToggle.checked = hotkeysEnabled;
  }

  function setStyle(next, persist) {
    const target = next === "liquid" ? "liquid" : "classic";
    const changing = target !== style;
    style = target;
    if (style === "liquid") {
      root.dataset.style = "liquid";
      if (!root.dataset.lqTheme) root.dataset.lqTheme = "ice";
      ensureField();
      ensureStage();
      classicModalWasOpen = anyClassicModalOpen();
      modalReturnFocus = null;
      if (stageEl) L.base.inert = immersive || Boolean(lqModal) || classicModalWasOpen;
      try {
        if (typeof closeNowPlaying === "function") closeNowPlaying();
        if (state.query) { state.query = ""; loadTracks(); }
      } catch (error) { /* app.js not ready yet */ }
      if (changing || stageKey !== "") {
        stageKey = "";
        nextKey = "";
        tracksKey = "";
        queueKey = "";
        lyricsRef = undefined;
        lyricsOwner = undefined;
        lyricsParsed = null;
        lyricsVersion += 1;
        currentLyricIndex = -1;
        heroRoll = { version: -1, mode: "empty", index: -1 };
        overlayRoll = { version: -1, mode: "empty", index: -1 };
        lastPlayState = null;
        lastMuted = null;
        lastTimeText = "";
      }
      syncStage(true);
      updateLive(true);
      startLoop();
    } else {
      if (immersive) setImmersive(false, { restoreFocus: false });
      if (stagePicker) closeStagePicker({ restore: false });
      if (lqModal) closeStageModals({ restore: false });
      if (lqMenuOpen) closeLqMenu({ restore: false });
      modalReturnFocus = null;
      classicModalWasOpen = anyClassicModalOpen();
      root.removeAttribute("data-style");
      if (stageEl) {
        L.library.hidden = true;
        L.lyrics.hidden = true;
        L.queue.classList.remove("open");
        L.scrim.classList.remove("open");
        L.queue.setAttribute("inert", "");
        L.queue.setAttribute("aria-hidden", "true");
        L.base.inert = false;
      }
      try { refreshCurrentView(); } catch (error) { /* ignore */ }
    }
    syncStyleRows();
    if (persist) API.post("settings", { key: STYLE_KEY, value: style }).catch(() => {});
  }

  /* ------------------------------------------------------------- keyboard */
  window.addEventListener("keydown", (event) => {
    if (style !== "liquid") return;
    if ((event.ctrlKey || event.metaKey) && event.code === "KeyM") {
      // The mini-player has no Liquid layout; keep the webview from shrinking to 480x210.
      event.preventDefault();
      event.stopImmediatePropagation();
      toast("Мини-плеер недоступен в Liquid Stage");
      return;
    }
    const active = document.activeElement;
    const inField = Boolean(active && active.closest && active.closest("input, textarea, select, [contenteditable='true']"));
    const classicModalOpen = Boolean(document.querySelector(".modal:not([hidden])"));

    if (immersive) {
      const exitShortcut = event.key === "Escape" || (hotkeysEnabled && event.code === "KeyH" && !event.ctrlKey && !event.metaKey && !event.altKey);
      if (exitShortcut) {
        event.preventDefault();
        event.stopImmediatePropagation();
        setImmersive(false);
        return;
      }
      if ((event.ctrlKey || event.metaKey) && event.code === "KeyK") {
        event.preventDefault();
        event.stopImmediatePropagation();
        setImmersive(false, { restoreFocus: false });
        openLibrary(L.openSearch, { tab: "tracks" });
        return;
      }
      if (event.code === "KeyL" && !event.ctrlKey && !event.metaKey && !event.altKey) {
        event.preventDefault();
        event.stopImmediatePropagation();
        if (!hotkeysEnabled) return;
        setImmersive(false, { restoreFocus: false });
        openLyrics(L.line);
        return;
      }
      if (event.key === "/") {
        event.preventDefault();
        event.stopImmediatePropagation();
        return;
      }
      if (event.code === "Space" && active && active.closest && active.closest("button, a, input")) {
        // Keep the focused reveal button's native Space activation; app.js must not toggle playback.
        event.stopImmediatePropagation();
      }
      return;
    }

    if (event.key === "Escape") {
      if (classicModalOpen) {
        // app.js ignores Escape inside inputs/selects of classic modals; close the top modal for it.
        const modal = document.querySelector(".modal:not([hidden])");
        const inModalInput = active && active.closest && active.closest("input, select") && modal && modal.contains(active);
        if (inModalInput) {
          event.preventDefault();
          event.stopImmediatePropagation();
          active.blur();
          document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", code: "Escape", bubbles: true }));
        }
        return;
      }
      if (stagePicker) {
        event.preventDefault();
        event.stopImmediatePropagation();
        closeStagePicker();
        return;
      }
      if (lqMenuOpen) {
        event.preventDefault();
        event.stopImmediatePropagation();
        closeLqMenu();
        return;
      }
      if (lqModal) {
        event.preventDefault();
        event.stopImmediatePropagation();
        closeStageModals();
      }
      return;
    }
    if ((event.ctrlKey || event.metaKey) && event.code === "KeyK") {
      if (classicModalOpen) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      openLibrary(L.openSearch || document.getElementById("lq-open-search"), { tab: "tracks" });
      return;
    }
    if (event.code === "KeyH" && !event.ctrlKey && !event.metaKey && !event.altKey) {
      if (inField || classicModalOpen) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      if (!hotkeysEnabled) return;
      if (lqModal) closeStageModals({ restore: false });
      if (lqMenuOpen) closeLqMenu({ restore: false });
      setImmersive(true);
      return;
    }
    if (event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey) {
      if (inField || classicModalOpen) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      if (!hotkeysEnabled) return;
      if (lqMenuOpen) closeLqMenu({ restore: false });
      openLibrary(L.openSearch, { tab: "tracks" });
      return;
    }
    if (event.code === "Space") {
      const nativeControl = active && active.closest && active.closest("#lq-stage button, #lq-stage a, #lq-stage input, #lq-stage textarea, #lq-stage select");
      if (nativeControl) {
        // Let the browser activate the focused control; keep app.js from toggling play as well.
        event.stopImmediatePropagation();
        return;
      }
      const roleButton = active && active.closest && active.closest("#lq-stage [role='button']");
      if (roleButton) {
        event.preventDefault();
        event.stopImmediatePropagation();
        roleButton.click();
        return;
      }
      const roleSlider = active && active.closest && active.closest("#lq-stage [role='slider']");
      if (roleSlider) {
        event.preventDefault();
        event.stopImmediatePropagation();
        return;
      }
      const modalControl = active && active.closest && active.closest(".modal button, .modal a, .modal input, .modal textarea, .modal select");
      if (modalControl) {
        event.stopImmediatePropagation();
        return;
      }
      if (classicModalOpen) return;
      if (lqModal) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
      return;
    }
    if (event.code === "KeyL" && !event.ctrlKey && !event.metaKey && !event.altKey) {
      if (inField || classicModalOpen) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      if (!hotkeysEnabled) return;
      if (lqModal === "lyrics") closeStageModals(); else openLyrics(document.getElementById("lq-line"));
    }
  }, true);

  /* ------------------------------------------------------------------ boot */
  async function init() {
    ensureField();
    ensureStage();
    ensureStyleRow();
    let initial = "classic";
    try {
      const data = await API.get("preferences");
      const prefs = (data && data.preferences) || {};
      if (prefs[STYLE_KEY] === "liquid") initial = "liquid";
      if (prefs[HOTKEYS_KEY] === "0") hotkeysEnabled = false;
    } catch (error) {
      /* first launch: stay classic */
    }
    setStyle(initial, false);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
