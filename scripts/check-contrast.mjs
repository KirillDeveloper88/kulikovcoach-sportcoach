/**
 * Проверка контраста дизайн-токенов по WCAG 2.1.
 *
 * Читает палитру прямо из src/styles/_tokens.scss и проверяет пары
 * «текст / фон», которые реально встречаются в интерфейсе:
 *
 *   - текстовые токены на всех четырёх подложках темы;
 *   - теги, чипы и бейджи — цвет на своей полупрозрачной подложке;
 *   - подписи на акцентных градиентах (--on-accent);
 *   - кольцо фокуса как элемент интерфейса (порог 3:1).
 *
 * Запуск: npm run check:contrast
 * Код выхода 1, если хоть одна пара ниже порога.
 */

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const TOKENS_FILE = resolve(root, 'src/styles/_tokens.scss');

const TEXT_MIN = 4.5; // обычный текст
const UI_MIN = 3.0; // границы, кольца фокуса

/* ---------- цветовые утилиты ---------- */

function parseHex(hex) {
  const m = hex.trim().match(/^#?([0-9a-f]{6})$/i);
  if (!m) return null;
  return [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16));
}

function luminance(rgb) {
  const [r, g, b] = rgb.map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a, b) {
  const l1 = luminance(a);
  const l2 = luminance(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

/** Смешение в sRGB: weight — доля first. Аналог color-mix(in srgb, …). */
function mix(first, second, weight) {
  return first.map((v, i) => Math.round(v * weight + second[i] * (1 - weight)));
}

/** Наложение полупрозрачного слоя на фон (как color-mix с transparent). */
function overlay(color, base, alpha) {
  return mix(color, base, alpha);
}

/* ---------- разбор токенов ---------- */

function readThemes(source) {
  const themes = {};
  const re = /:root\[data-theme='(\w+)'\]\s*\{([\s\S]*?)\n\}/g;
  let match;
  while ((match = re.exec(source)) !== null) {
    const [, name, body] = match;
    const vars = {};
    for (const line of body.split('\n')) {
      const decl = line.match(/^\s*(--[\w-]+)\s*:\s*([^;]+);/);
      if (decl) vars[decl[1]] = decl[2].trim();
    }
    themes[name] = vars;
  }
  return themes;
}

function gradientStops(value) {
  return [...value.matchAll(/#[0-9a-f]{6}/gi)].map((m) => parseHex(m[0])).filter(Boolean);
}

/* ---------- проверки ---------- */

const failures = [];
const checks = [];

function expect(label, ratio, min) {
  const ok = ratio >= min;
  checks.push({ label, ratio, min, ok });
  if (!ok) failures.push({ label, ratio, min });
}

function checkTheme(themeName, v) {
  const hexes = Object.fromEntries(
    Object.entries(v)
      .map(([k, val]) => [k, parseHex(val)])
      .filter(([, rgb]) => rgb)
  );

  const bgs = ['--bg0', '--bg1', '--bg2', '--bg3'].filter((k) => hexes[k]);

  // 1. Текстовые токены на всех подложках
  const textTokens = [
    '--ink',
    '--ink-dim',
    '--ink-faint',
    '--blue',
    '--cyan',
    '--red',
    '--lime',
    '--amber',
    '--magenta',
    '--success',
    '--info',
  ];

  for (const token of textTokens) {
    const color = hexes[token];
    if (!color) continue;
    for (const bg of bgs) {
      expect(`[${themeName}] ${token} на ${bg}`, contrast(color, hexes[bg]), TEXT_MIN);
    }
  }

  // 2. Тег / чип / бейдж: 85% цвета + 15% основного текста на своей тонировке
  const cats = ['--blue', '--cyan', '--magenta', '--lime', '--red', '--amber'];
  for (const cat of cats) {
    const color = hexes[cat];
    const ink = hexes['--ink'];
    if (!color || !ink) continue;
    const text = mix(ink, color, 0.15);
    for (const bg of bgs) {
      const tinted = overlay(color, hexes[bg], 0.13);
      expect(`[${themeName}] tag ${cat} на тонировке 13% (${bg})`, contrast(text, tinted), TEXT_MIN);
      const chipBg = overlay(color, hexes[bg], 0.14);
      expect(`[${themeName}] chip ${cat} на тонировке 14% (${bg})`, contrast(text, chipBg), TEXT_MIN);
    }
  }

  // 3. Подпись на акцентных градиентах
  const onAccent = hexes['--on-accent'];
  if (onAccent) {
    for (const grad of ['--grad-cta', '--grad-hero']) {
      const stops = gradientStops(v[grad] ?? '');
      if (stops.length < 2) continue;
      const points = [...stops];
      for (let i = 0; i < stops.length - 1; i += 1) points.push(mix(stops[i], stops[i + 1], 0.5));
      for (const point of points) {
        expect(`[${themeName}] --on-accent на ${grad}`, contrast(onAccent, point), TEXT_MIN);
      }
    }
  }

  // 4. Кольцо фокуса — элемент интерфейса, порог 3:1
  for (const ring of ['--cyan', '--blue']) {
    const color = hexes[ring];
    if (!color) continue;
    for (const bg of bgs) {
      expect(`[${themeName}] фокус ${ring} на ${bg}`, contrast(color, hexes[bg]), UI_MIN);
    }
  }
}

const source = readFileSync(TOKENS_FILE, 'utf8');
const themes = readThemes(source);

if (Object.keys(themes).length === 0) {
  console.error('Не удалось прочитать палитру из', TOKENS_FILE);
  process.exit(1);
}

for (const [name, vars] of Object.entries(themes)) checkTheme(name, vars);

/* ---------- отчёт ---------- */

const failing = checks.filter((c) => !c.ok);

for (const { label, ratio, min } of failing) {
  console.error(`✗ ${label}: ${ratio.toFixed(2)}:1 (нужно ${min}:1)`);
}

const worst = checks.reduce((a, b) => (a.ratio <= b.ratio ? a : b));
const themesList = Object.keys(themes).join(' / ');
console.log(
  `\nТемы: ${themesList}. Проверок: ${checks.length}. ` +
    `Минимум: ${worst.ratio.toFixed(2)}:1 — ${worst.label}`
);

if (failing.length > 0) {
  console.error(`\nПровалено пар: ${failing.length}.`);
  process.exit(1);
}

console.log('Все пары проходят WCAG AA.');
