#!/usr/bin/env node
/**
 * Fetches latest VLSI, semiconductor, and EDA news strictly from
 * official standards bodies, semiconductor vendors, and engineering publications.
 * Writes sanitized output to data/daily-vlsi-news.json for VerifyWithJay.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const OUT_FILE = path.join(ROOT_DIR, 'data', 'daily-vlsi-news.json');

const OFFICIAL_FEEDS = [
  {
    source: 'IEEE Spectrum Semiconductors',
    url: 'https://spectrum.ieee.org/feeds/topic/semiconductors.rss',
    allowedHosts: ['spectrum.ieee.org', 'ieee.org']
  },
  {
    source: 'Siemens EDA Verification Horizons',
    url: 'https://blogs.sw.siemens.com/verificationhorizons/feed/',
    allowedHosts: ['blogs.sw.siemens.com', 'sw.siemens.com', 'siemens.com']
  },
  {
    source: 'RISC-V International',
    url: 'https://riscv.org/feed/',
    allowedHosts: ['riscv.org']
  },
  {
    source: 'EE Times',
    url: 'https://www.eetimes.com/feed/',
    allowedHosts: ['www.eetimes.com', 'eetimes.com']
  },
  {
    source: 'Arm Newsroom',
    url: 'https://newsroom.arm.com/feed',
    allowedHosts: ['newsroom.arm.com', 'arm.com', 'community.arm.com']
  },
  {
    source: 'Semiconductor Engineering',
    url: 'https://semiengineering.com/feed/',
    allowedHosts: ['semiengineering.com']
  }
];

function decodeHtmlEntities(str) {
  return String(str || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&rsquo;|&lsquo;/gi, "'")
    .replace(/&rdquo;|&ldquo;/gi, '"')
    .replace(/&mdash;/gi, '—')
    .replace(/&ndash;/gi, '–')
    .replace(/&#(\d+);/g, (_, dec) => {
      const code = Number(dec);
      return Number.isFinite(code) && code > 31 && code < 65535 ? String.fromCharCode(code) : '';
    })
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => {
      const code = parseInt(hex, 16);
      return Number.isFinite(code) && code > 31 && code < 65535 ? String.fromCharCode(code) : '';
    });
}

function cleanText(raw, maxLen = 240) {
  const withoutTags = decodeHtmlEntities(raw)
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (withoutTags.length <= maxLen) return withoutTags;
  return `${withoutTags.slice(0, maxLen - 1).trimEnd()}…`;
}

function extractTag(block, tagName) {
  const re = new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`, 'i');
  const m = block.match(re);
  return m ? m[1] : '';
}

function extractLink(block) {
  const rssLink = extractTag(block, 'link');
  if (rssLink) {
    const cleaned = decodeHtmlEntities(rssLink).trim();
    if (cleaned.startsWith('https://')) return cleaned;
  }
  const atomHref = block.match(/<link[^>]+href=["'](https:\/\/[^"']+)["'][^>]*>/i);
  if (atomHref && atomHref[1]) return atomHref[1].trim();
  const guid = extractTag(block, 'guid');
  if (guid) {
    const cleaned = decodeHtmlEntities(guid).trim();
    if (cleaned.startsWith('https://')) return cleaned;
  }
  return '';
}

function isOfficialUrl(rawUrl, allowedHosts) {
  try {
    const u = new URL(rawUrl);
    if (u.protocol !== 'https:') return false;
    const host = u.hostname.toLowerCase();
    return allowedHosts.some((allowed) => host === allowed || host.endsWith(`.${allowed}`));
  } catch {
    return false;
  }
}

function parseIsoDate(rawDate) {
  const parsed = Date.parse(decodeHtmlEntities(rawDate).trim());
  if (!Number.isFinite(parsed)) return new Date().toISOString();
  return new Date(parsed).toISOString();
}

function parseRssOrAtom(xml, feedMeta) {
  const items = [];
  const itemMatches = xml.match(/<(item|entry)\b[\s\S]*?<\/\1>/gi) || [];
  for (const block of itemMatches.slice(0, 6)) {
    const rawTitle = extractTag(block, 'title');
    const rawDesc =
      extractTag(block, 'description') ||
      extractTag(block, 'summary') ||
      extractTag(block, 'content:encoded') ||
      extractTag(block, 'content');
    const rawDate =
      extractTag(block, 'pubDate') ||
      extractTag(block, 'published') ||
      extractTag(block, 'updated') ||
      extractTag(block, 'dc:date');
    const link = extractLink(block);

    const title = cleanText(rawTitle, 130);
    const summary = cleanText(rawDesc, 220) || `Official semiconductor engineering update from ${feedMeta.source}.`;
    if (!title || !link || !isOfficialUrl(link, feedMeta.allowedHosts)) continue;

    items.push({
      id: `news-${Buffer.from(link).toString('base64url').slice(0, 14)}`,
      category: 'Latest Tech News',
      badge: 'OFFICIAL NEWS',
      source: feedMeta.source,
      title,
      summary,
      publishedAt: parseIsoDate(rawDate),
      url: link
    });
  }
  return items;
}

async function fetchFeed(feedMeta) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 14000);
  try {
    const res = await fetch(feedMeta.url, {
      signal: ctrl.signal,
      headers: {
        'User-Agent': 'VerifyWithJay-OfficialFeedFetcher/1.0 (+https://verifywithjay.in)',
        Accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml;q=0.9'
      }
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = await res.text();
    const parsed = parseRssOrAtom(xml, feedMeta);
    console.log(`[OK] ${feedMeta.source}: ${parsed.length} item(s)`);
    return { ok: parsed.length > 0, items: parsed };
  } catch (err) {
    console.warn(`[SKIP] ${feedMeta.source}: ${err.message}`);
    return { ok: false, items: [] };
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const results = await Promise.all(OFFICIAL_FEEDS.map(fetchFeed));
  const merged = [];
  const seenUrls = new Set();
  const seenTitles = new Set();

  for (const res of results) {
    for (const item of res.items) {
      const normTitle = item.title.toLowerCase();
      if (seenUrls.has(item.url) || seenTitles.has(normTitle)) continue;
      seenUrls.add(item.url);
      seenTitles.add(normTitle);
      merged.push(item);
    }
  }

  merged.sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
  const curated = merged.slice(0, 18);

  if (curated.length === 0) {
    if (fs.existsSync(OUT_FILE)) {
      console.warn('No fresh official RSS items fetched; keeping existing data/daily-vlsi-news.json.');
      return;
    }
    throw new Error('All official RSS feeds failed and no cached JSON exists.');
  }

  const activeSources = [...new Set(curated.map((it) => it.source))];
  const payload = {
    updatedAt: new Date().toISOString(),
    sources: activeSources,
    items: curated
  };

  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  fs.writeFileSync(OUT_FILE, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  console.log(`Wrote ${curated.length} official VLSI news items from ${activeSources.length} sources -> ${OUT_FILE}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
