// Field Notebook — GitHub Insiders / Champs / Intensity template library
// Reused from the official Insiders deck template.
const pptxgen = require("/opt/homebrew/lib/node_modules/pptxgenjs");
const sharp = require("/opt/homebrew/lib/node_modules/sharp");

// ───────── Palette ─────────
const T = {
  INK: "0B1726",
  INK_DEEPER: "060F1A",
  CREAM: "F3EFE3",
  CREAM_DEEP: "E8E2D0",
  CREAM_LIGHT: "FAF7EE",
  SAGE: "7FA37E",
  SAGE_DEEP: "4F7A52",
  GOLD: "D9A441",
  CORAL: "C6604E",
  MUTED: "5A6678",
};

// ───────── Type ─────────
const F = {
  DISPLAY: "Aptos Display",
  BODY: "Aptos",
  MONO: "Aptos Mono"
};

const SLIDE_W = 13.333;
const SLIDE_H = 7.5;

function msLogoSvg(textColor) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 60">
    <rect x="0" y="0" width="28" height="28" fill="#F25022"/>
    <rect x="32" y="0" width="28" height="28" fill="#7FBA00"/>
    <rect x="0" y="32" width="28" height="28" fill="#00A4EF"/>
    <rect x="32" y="32" width="28" height="28" fill="#FFB900"/>
    <text x="72" y="40" font-family="Segoe UI, Aptos, Helvetica, Arial, sans-serif" font-size="32" font-weight="600" fill="${textColor}">Microsoft</text>
  </svg>`;
}
async function svgToB64(svg) {
  const buf = await sharp(Buffer.from(svg), { density: 400 }).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

// ───────── Shared chrome ─────────
function chromeBrandBar(pres, slide, opts) {
  const { onDark, msLogo, seriesLabel = "GITHUB INSIDERS", dateLabel, sessionLabel } = opts;
  const fg = onDark ? T.CREAM_LIGHT : T.INK;
  slide.addImage({ data: msLogo, x: 0.5, y: 0.34, w: 1.4, h: 0.3 });
  slide.addShape(pres.shapes.LINE, {
    x: 2.05, y: 0.4, w: 0, h: 0.2, line: { color: fg, width: 0.75 }
  });
  const tokens = [
    { text: seriesLabel, options: { bold: true } },
    dateLabel ? { text: "  ·  " + dateLabel } : null,
    sessionLabel ? { text: "  ·  " + sessionLabel } : null
  ].filter(Boolean);
  slide.addText(tokens, {
    x: 2.2, y: 0.34, w: 10.6, h: 0.32,
    fontSize: 9, fontFace: F.MONO, color: fg, charSpacing: 2,
    margin: 0, valign: "middle", wrap: false
  });
}

function chromeCorner(pres, slide, onDark) {
  slide.addShape(pres.shapes.OVAL, {
    x: SLIDE_W - 2.6, y: -1.9, w: 4.6, h: 4.6,
    fill: { color: onDark ? T.INK_DEEPER : T.CREAM_DEEP },
    line: { color: onDark ? T.INK_DEEPER : T.CREAM_DEEP, width: 0 }
  });
  slide.addShape(pres.shapes.OVAL, {
    x: SLIDE_W - 1.05, y: 1.8, w: 0.55, h: 0.55,
    fill: { color: T.SAGE }, line: { color: T.SAGE, width: 0 }
  });
  slide.addShape(pres.shapes.OVAL, {
    x: -2.4, y: SLIDE_H - 2.6, w: 4.0, h: 4.0,
    fill: { color: onDark ? T.INK_DEEPER : T.CREAM_DEEP },
    line: { color: onDark ? T.INK_DEEPER : T.CREAM_DEEP, width: 0 }
  });
}

function chromeChapterMark(pres, slide, n, onDark) {
  slide.addText(String(n).padStart(2, "0"), {
    x: SLIDE_W - 3.6, y: SLIDE_H - 3.5, w: 3.4, h: 3.2,
    fontSize: 220, fontFace: F.DISPLAY, bold: true,
    color: onDark ? T.CREAM_LIGHT : T.INK,
    transparency: onDark ? 82 : 90,
    align: "right", valign: "bottom", margin: 0
  });
}

function chromeFootnote(pres, slide, onDark, text) {
  slide.addText(text, {
    x: 0.5, y: SLIDE_H - 0.45, w: 8, h: 0.3,
    fontSize: 8, fontFace: F.MONO, color: onDark ? T.CREAM_LIGHT : T.MUTED,
    charSpacing: 4, margin: 0, valign: "middle"
  });
}

function applyChrome(pres, slide, cfg) {
  if (cfg.background) slide.background = { color: cfg.background };
  chromeCorner(pres, slide, cfg.onDark);
  chromeBrandBar(pres, slide, cfg);
  if (cfg.chapter) chromeChapterMark(pres, slide, cfg.chapter, cfg.onDark);
  if (cfg.footnote) chromeFootnote(pres, slide, cfg.onDark, cfg.footnote);
}

// ───────── Element helpers ─────────
function kicker(slide, text, onDark, y = 1.55) {
  slide.addText(text, {
    x: 0.7, y, w: 10, h: 0.32,
    fontSize: 10, fontFace: F.MONO, bold: true, charSpacing: 6,
    color: onDark ? T.SAGE : T.SAGE_DEEP, margin: 0
  });
}

function hairline(pres, slide, x, y, w, color = T.SAGE) {
  slide.addShape(pres.shapes.LINE, {
    x, y, w, h: 0, line: { color, width: 1.25 }
  });
}

// ───────── Slide patterns ─────────

function slideCover(pres, opts) {
  const s = pres.addSlide();
  applyChrome(pres, s, { ...opts, background: T.INK, onDark: true });

  kicker(s, opts.kicker, true);

  s.addText(opts.titleLines.map((line, i) => ({
    text: line,
    options: { breakLine: i < opts.titleLines.length - 1 }
  })), {
    x: 0.7, y: 2.0, w: 11.5, h: 3.0,
    fontSize: 80, fontFace: F.DISPLAY, bold: true, color: T.CREAM_LIGHT,
    margin: 0, valign: "top", lineSpacingMultiple: 0.95
  });

  s.addText(opts.subtitle, {
    x: 0.7, y: 4.8, w: 11.0, h: 0.6,
    fontSize: 18, fontFace: F.BODY, color: T.CREAM, margin: 0
  });

  hairline(pres, s, 0.7, 5.55, 4.0, T.SAGE);
  const meta = opts.meta || [];
  meta.forEach((m, i) => {
    const x = 0.7 + i * 5.8;
    s.addText(m.label, {
      x, y: 5.72, w: 3.0, h: 0.28,
      fontSize: 9, fontFace: F.MONO, bold: true, charSpacing: 5, color: T.SAGE, margin: 0
    });
    s.addText(m.name, {
      x, y: 6.02, w: 5.0, h: 0.5,
      fontSize: 24, fontFace: F.DISPLAY, bold: true, color: T.CREAM_LIGHT, margin: 0
    });
    s.addText(m.detail, {
      x, y: 6.55, w: 6.0, h: 0.3,
      fontSize: 11, fontFace: F.BODY, color: T.CREAM_DEEP, margin: 0
    });
  });

  if (opts.notes) s.addNotes(opts.notes);
  return s;
}

function slideDivider(pres, opts) {
  const s = pres.addSlide();
  applyChrome(pres, s, { ...opts, background: T.CREAM, onDark: false, chapter: opts.chapter });

  kicker(s, opts.kicker, false);

  s.addText("CHAPTER " + String(opts.chapter).padStart(2, "0"), {
    x: 0.7, y: 2.2, w: 6, h: 0.4,
    fontSize: 11, fontFace: F.MONO, bold: true, charSpacing: 8, color: T.SAGE_DEEP, margin: 0
  });

  // Dynamically scale title for line count so the deck rule never collides.
  const nLines = opts.titleLines.length;
  const titleFont = nLines >= 3 ? 56 : 72;
  const titleH = nLines >= 3 ? 3.6 : 3.0;
  const ruleY = 2.8 + titleH + 0.15;

  s.addText(opts.titleLines.map((line, i) => ({
    text: line,
    options: { breakLine: i < nLines - 1 }
  })), {
    x: 0.7, y: 2.8, w: 11.0, h: titleH,
    fontSize: titleFont, fontFace: F.DISPLAY, bold: true, color: T.INK,
    margin: 0, valign: "top", lineSpacingMultiple: 0.95
  });

  if (opts.deck) {
    hairline(pres, s, 0.7, ruleY, 3.0, T.SAGE_DEEP);
    s.addText(opts.deck, {
      x: 0.7, y: ruleY + 0.2, w: 11.0, h: 0.6,
      fontSize: 16, fontFace: F.BODY, color: T.MUTED, italic: true, margin: 0
    });
  }

  if (opts.notes) s.addNotes(opts.notes);
  return s;
}

function slideQuote(pres, opts) {
  const s = pres.addSlide();
  applyChrome(pres, s, { ...opts, background: T.CREAM, onDark: false });

  kicker(s, opts.kicker || `INSIDER QUESTION  ·  ${opts.segmentLabel || ""}`, false);

  s.addText("\u201C", {
    x: 0.55, y: 1.85, w: 1.6, h: 1.6,
    fontSize: 200, fontFace: F.DISPLAY, bold: true, color: T.SAGE,
    align: "left", valign: "top", margin: 0
  });

  s.addText(opts.quote, {
    x: 1.9, y: 2.1, w: 10.5, h: 3.0,
    fontSize: 30, fontFace: F.DISPLAY, color: T.INK, italic: true,
    lineSpacingMultiple: 1.15, margin: 0
  });

  hairline(pres, s, 1.9, 5.6, 3.0, T.SAGE_DEEP);
  s.addText("SUBMITTED BY", {
    x: 1.9, y: 5.75, w: 3.0, h: 0.28,
    fontSize: 9, fontFace: F.MONO, bold: true, charSpacing: 5, color: T.SAGE_DEEP, margin: 0
  });
  s.addText(opts.attribution, {
    x: 1.9, y: 6.05, w: 7.0, h: 0.5,
    fontSize: 22, fontFace: F.DISPLAY, bold: true, color: T.INK, margin: 0
  });
  if (opts.attributionDetail) {
    s.addText(opts.attributionDetail, {
      x: 1.9, y: 6.55, w: 9.0, h: 0.3,
      fontSize: 11, fontFace: F.MONO, color: T.MUTED, charSpacing: 2, margin: 0
    });
  }

  if (opts.notes) s.addNotes(opts.notes);
  return s;
}

function slideThreeUp(pres, opts) {
  const s = pres.addSlide();
  applyChrome(pres, s, { ...opts, background: T.CREAM, onDark: false });

  kicker(s, opts.kicker, false);

  s.addText(opts.titleLines.map((line, i) => ({
    text: line, options: { breakLine: i < opts.titleLines.length - 1 }
  })), {
    x: 0.7, y: 1.95, w: 12.0, h: 1.9,
    fontSize: 52, fontFace: F.DISPLAY, bold: true, color: T.INK,
    margin: 0, lineSpacingMultiple: 0.98
  });

  if (opts.deck) {
    s.addText(opts.deck, {
      x: 0.7, y: 3.85, w: 11.5, h: 0.7,
      fontSize: 16, fontFace: F.BODY, color: T.MUTED, margin: 0
    });
  }

  const cardY = 5.0, cardH = 1.85, cardW = 3.95, gap = 0.25;
  const accents = [T.SAGE_DEEP, T.GOLD, T.CORAL];
  (opts.cards || []).forEach((c, i) => {
    const x = 0.7 + i * (cardW + gap);
    const accent = accents[i % accents.length];
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: cardY, w: cardW, h: cardH,
      fill: { color: "FFFFFF" }, line: { color: T.CREAM_DEEP, width: 0.75 }
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: cardY, w: cardW, h: 0.09, fill: { color: accent }, line: { color: accent, width: 0 }
    });
    s.addText(String(i + 1).padStart(2, "0"), {
      x: x + 0.3, y: cardY + 0.22, w: 1.0, h: 0.4,
      fontSize: 11, fontFace: F.MONO, bold: true, color: accent, charSpacing: 3, margin: 0
    });
    s.addText(c.title, {
      x: x + 0.3, y: cardY + 0.55, w: cardW - 0.6, h: 0.5,
      fontSize: 19, fontFace: F.DISPLAY, bold: true, color: T.INK, margin: 0
    });
    s.addText(c.body, {
      x: x + 0.3, y: cardY + 1.1, w: cardW - 0.6, h: 0.75,
      fontSize: 11, fontFace: F.BODY, color: T.MUTED, margin: 0
    });
  });

  if (opts.notes) s.addNotes(opts.notes);
  return s;
}

function slideSpeaker(pres, opts) {
  const s = pres.addSlide();
  applyChrome(pres, s, { ...opts, background: T.CREAM, onDark: false });

  kicker(s, opts.kicker, false);

  s.addText(opts.title, {
    x: 0.7, y: 1.95, w: 11.0, h: 1.1,
    fontSize: 52, fontFace: F.DISPLAY, bold: true, color: T.INK, margin: 0
  });

  if (opts.deck) {
    s.addText(opts.deck, {
      x: 0.7, y: 3.1, w: 11.0, h: 0.6,
      fontSize: 15, fontFace: F.BODY, color: T.MUTED, margin: 0
    });
  }

  if (opts.agenda) {
    const agendaX = 0.7, agendaY = 3.85;
    s.addText("WHAT WE'LL COVER", {
      x: agendaX, y: agendaY, w: 6, h: 0.3,
      fontSize: 10, fontFace: F.MONO, bold: true, charSpacing: 5, color: T.SAGE_DEEP, margin: 0
    });
    opts.agenda.forEach((row, i) => {
      const y = agendaY + 0.4 + i * 0.62;
      s.addShape(pres.shapes.RECTANGLE, {
        x: agendaX, y, w: 0.06, h: 0.55,
        fill: { color: T.SAGE_DEEP }, line: { color: T.SAGE_DEEP, width: 0 }
      });
      s.addText(row[0], {
        x: agendaX + 0.22, y: y - 0.03, w: 1.5, h: 0.3,
        fontSize: 10, fontFace: F.MONO, bold: true, color: T.SAGE_DEEP, charSpacing: 3, margin: 0
      });
      s.addText(row[1], {
        x: agendaX + 0.22, y: y + 0.22, w: 6.2, h: 0.35,
        fontSize: 15, fontFace: F.DISPLAY, bold: true, color: T.INK, margin: 0
      });
    });
  }

  if (opts.speaker) {
    const sp = opts.speaker;
    const cardX = 7.5, cardY = 3.7, cardW = 5.15, cardH = 3.35;
    s.addShape(pres.shapes.RECTANGLE, {
      x: cardX, y: cardY, w: cardW, h: cardH,
      fill: { color: T.INK }, line: { color: T.INK, width: 0 }
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x: cardX, y: cardY, w: cardW, h: 0.1,
      fill: { color: T.GOLD }, line: { color: T.GOLD, width: 0 }
    });
    s.addShape(pres.shapes.OVAL, {
      x: cardX + 0.4, y: cardY + 0.45, w: 1.1, h: 1.1,
      fill: { color: T.SAGE }, line: { color: T.SAGE, width: 0 }
    });
    s.addText(sp.initials, {
      x: cardX + 0.4, y: cardY + 0.45, w: 1.1, h: 1.1,
      fontSize: 32, fontFace: F.DISPLAY, bold: true, color: T.CREAM_LIGHT,
      align: "center", valign: "middle", margin: 0
    });
    s.addText(sp.kicker || "YOUR FACILITATOR", {
      x: cardX + 1.7, y: cardY + 0.5, w: 3.5, h: 0.3,
      fontSize: 9, fontFace: F.MONO, bold: true, charSpacing: 5, color: T.GOLD, margin: 0
    });
    s.addText(sp.name, {
      x: cardX + 1.7, y: cardY + 0.78, w: 3.5, h: 0.5,
      fontSize: 22, fontFace: F.DISPLAY, bold: true, color: T.CREAM_LIGHT, margin: 0
    });
    s.addText(sp.role, {
      x: cardX + 1.7, y: cardY + 1.22, w: 3.5, h: 0.3,
      fontSize: 11, fontFace: F.BODY, color: T.CREAM, margin: 0
    });
    s.addText(sp.bio, {
      x: cardX + 0.4, y: cardY + 1.85, w: cardW - 0.8, h: 1.65,
      fontSize: 10.5, fontFace: F.BODY, color: T.CREAM, margin: 0, paraSpaceAfter: 2
    });
  }

  if (opts.notes) s.addNotes(opts.notes);
  return s;
}

function slideClosing(pres, opts) {
  const s = pres.addSlide();
  // Closing: never show the chapter mark — title owns the slide.
  const cfg = { ...opts, background: T.INK, onDark: true };
  delete cfg.chapter;
  applyChrome(pres, s, cfg);

  kicker(s, opts.kicker || "THANK YOU", true);

  s.addText(opts.titleLines.map((line, i) => ({
    text: line, options: { breakLine: i < opts.titleLines.length - 1 }
  })), {
    x: 0.7, y: 1.95, w: 11.9, h: 3.1,
    fontSize: 66, fontFace: F.DISPLAY, bold: true, color: T.CREAM_LIGHT,
    margin: 0, lineSpacingMultiple: 1.02
  });

  if (opts.deck) {
    s.addText(opts.deck, {
      x: 0.7, y: 5.15, w: 11.5, h: 0.5,
      fontSize: 16, fontFace: F.BODY, color: T.CREAM, margin: 0
    });
  }

  if (opts.credits) {
    hairline(pres, s, 0.7, 5.95, 4.0, T.SAGE);
    s.addText("WITH GRATITUDE TO", {
      x: 0.7, y: 6.08, w: 6, h: 0.3,
      fontSize: 9, fontFace: F.MONO, bold: true, charSpacing: 5, color: T.SAGE, margin: 0
    });
    s.addText(opts.credits, {
      x: 0.7, y: 6.4, w: 11.5, h: 0.7,
      fontSize: 13, fontFace: F.BODY, color: T.CREAM_LIGHT, margin: 0
    });
  }

  if (opts.notes) s.addNotes(opts.notes);
  return s;
}

// ───────── EXTENSION: Before/After comparison slide ─────────
function slideBeforeAfter(pres, opts) {
  const s = pres.addSlide();
  applyChrome(pres, s, { ...opts, background: T.CREAM, onDark: false });

  kicker(s, opts.kicker || "BEFORE  ·  AFTER", false);

  s.addText(opts.title, {
    x: 0.7, y: 1.9, w: 12.0, h: 0.7,
    fontSize: 36, fontFace: F.DISPLAY, bold: true, color: T.INK, margin: 0
  });

  if (opts.deck) {
    s.addText(opts.deck, {
      x: 0.7, y: 2.65, w: 12.0, h: 0.5,
      fontSize: 14, fontFace: F.BODY, color: T.MUTED, italic: true, margin: 0
    });
  }

  // Two columns
  const cols = [
    { label: "BEFORE", title: opts.beforeTitle || "Inefficient", body: opts.before, accent: T.CORAL, x: 0.7 },
    { label: "AFTER", title: opts.afterTitle || "Optimized", body: opts.after, accent: T.SAGE_DEEP, x: 7.0 }
  ];
  cols.forEach(col => {
    const w = 5.7, y = 3.3, h = 3.4;
    s.addShape(pres.shapes.RECTANGLE, {
      x: col.x, y, w, h,
      fill: { color: "FFFFFF" }, line: { color: T.CREAM_DEEP, width: 0.75 }
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x: col.x, y, w, h: 0.09, fill: { color: col.accent }, line: { color: col.accent, width: 0 }
    });
    s.addText(col.label, {
      x: col.x + 0.25, y: y + 0.2, w: 3, h: 0.3,
      fontSize: 10, fontFace: F.MONO, bold: true, color: col.accent, charSpacing: 4, margin: 0
    });
    s.addText(col.title, {
      x: col.x + 0.25, y: y + 0.5, w: w - 0.5, h: 0.4,
      fontSize: 16, fontFace: F.DISPLAY, bold: true, color: T.INK, margin: 0
    });
    s.addText(col.body, {
      x: col.x + 0.25, y: y + 1.0, w: w - 0.5, h: h - 1.1,
      fontSize: 11, fontFace: F.MONO, color: T.INK, margin: 0, paraSpaceAfter: 4
    });
  });

  // Token reduction badge
  if (opts.tokenBadge) {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: 2.9, y: 6.88, w: 7.5, h: 0.45,
      fill: { color: T.SAGE }, line: { color: T.SAGE, width: 0 }, rectRadius: 0.08
    });
    s.addText(opts.tokenBadge, {
      x: 2.9, y: 6.88, w: 7.5, h: 0.45,
      fontSize: 12, fontFace: F.MONO, bold: true, color: T.CREAM_LIGHT,
      charSpacing: 4, align: "center", valign: "middle", margin: 0, wrap: false
    });
  }

  if (opts.notes) s.addNotes(opts.notes);
  return s;
}

// ───────── EXTENSION: Big-stat hero slide ─────────
function slideStatHero(pres, opts) {
  const s = pres.addSlide();
  applyChrome(pres, s, { ...opts, background: T.INK, onDark: true });

  kicker(s, opts.kicker, true);

  s.addText(opts.stat, {
    x: 0.7, y: 1.85, w: 12.0, h: 3.4,
    fontSize: 260, fontFace: F.DISPLAY, bold: true, color: T.GOLD,
    margin: 0, valign: "top", lineSpacingMultiple: 0.88, charSpacing: -4
  });

  // Accent underline beneath the stat
  slide_underline(pres, s, 0.7, 5.05, 2.6, T.GOLD);

  s.addText(opts.statLabel, {
    x: 0.7, y: 5.2, w: 12.0, h: 0.6,
    fontSize: 26, fontFace: F.DISPLAY, bold: true, color: T.CREAM_LIGHT, margin: 0
  });

  if (opts.deck) {
    s.addText(opts.deck, {
      x: 0.7, y: 6.05, w: 12.0, h: 0.8,
      fontSize: 15, fontFace: F.BODY, color: T.CREAM, margin: 0
    });
  }

  if (opts.notes) s.addNotes(opts.notes);
  return s;
}

function slide_underline(pres, slide, x, y, w, color) {
  slide.addShape(pres.shapes.RECTANGLE, {
    x, y, w, h: 0.04,
    fill: { color }, line: { color, width: 0 }
  });
}

// ───────── EXTENSION: Framework five-pillar slide ─────────
function slideFramework(pres, opts) {
  const s = pres.addSlide();
  applyChrome(pres, s, { ...opts, background: T.CREAM, onDark: false });

  kicker(s, opts.kicker || "THE FRAMEWORK", false);

  s.addText(opts.titleLines.map((line, i) => ({
    text: line, options: { breakLine: i < opts.titleLines.length - 1 }
  })), {
    x: 0.7, y: 1.9, w: 12.0, h: 1.4,
    fontSize: 52, fontFace: F.DISPLAY, bold: true, color: T.INK,
    margin: 0, lineSpacingMultiple: 0.95
  });

  const items = opts.items || [];
  const n = items.length;
  const totalW = 12.0;
  const gap = 0.18;
  const cellW = (totalW - gap * (n - 1)) / n;
  const y = 4.0, h = 2.8;
  const accents = [T.SAGE_DEEP, T.GOLD, T.CORAL, T.SAGE, T.MUTED];
  items.forEach((it, i) => {
    const x = 0.7 + i * (cellW + gap);
    const accent = accents[i % accents.length];
    s.addShape(pres.shapes.RECTANGLE, {
      x, y, w: cellW, h,
      fill: { color: "FFFFFF" }, line: { color: T.CREAM_DEEP, width: 0.75 }
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x, y, w: cellW, h: 0.09, fill: { color: accent }, line: { color: accent, width: 0 }
    });
    s.addText(it.letter, {
      x: x + 0.2, y: y + 0.25, w: cellW - 0.4, h: 1.0,
      fontSize: 64, fontFace: F.DISPLAY, bold: true, color: accent, margin: 0
    });
    s.addText(it.title, {
      x: x + 0.2, y: y + 1.3, w: cellW - 0.4, h: 0.5,
      fontSize: 16, fontFace: F.DISPLAY, bold: true, color: T.INK, margin: 0
    });
    s.addText(it.body, {
      x: x + 0.2, y: y + 1.85, w: cellW - 0.4, h: h - 1.95,
      fontSize: 10.5, fontFace: F.BODY, color: T.MUTED, margin: 0
    });
  });

  if (opts.notes) s.addNotes(opts.notes);
  return s;
}

module.exports = {
  pptxgen, sharp, T, F, SLIDE_W, SLIDE_H,
  msLogoSvg, svgToB64,
  slideCover, slideDivider, slideQuote, slideThreeUp, slideSpeaker, slideClosing,
  slideBeforeAfter, slideStatHero, slideFramework
};
