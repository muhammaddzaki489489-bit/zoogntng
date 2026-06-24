import axios from 'axios';
import * as cheerio from 'cheerio';
import https from 'https';

const BASE = 'https://nontonanimex.com';

const UAS = [
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:133.0) Gecko/20100101 Firefox/133.0',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  'Mozilla/5.0 (iPhone; CPU iPhone OS 17_6_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.6 Mobile/15E148 Safari/604.1',
];

let uaIdx = 0;
const agent = new https.Agent({ rejectUnauthorized: false, keepAlive: true });

function headers(ref?: string) {
  const ua = UAS[uaIdx++ % UAS.length];
  return {
    'User-Agent': ua,
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
    'Accept-Language': 'id-ID,id;q=0.9,en;q=0.7',
    'Referer': ref || `${BASE}/`,
    'Cache-Control': 'no-cache',
    'DNT': '1',
    'Upgrade-Insecure-Requests': '1',
  };
}

function delay(ms = 400) {
  return new Promise(r => setTimeout(r, ms));
}

async function fetch(url: string, ref?: string): Promise<string> {
  for (let i = 0; i < 3; i++) {
    try {
      await delay(300 + Math.random() * 400);
      const res = await axios.get(url, {
        headers: headers(ref || url),
        httpsAgent: agent,
        timeout: 20000,
        maxRedirects: 5,
        decompress: true,
        validateStatus: s => s < 400,
      });
      return res.data as string;
    } catch (e: any) {
      if (i === 2) throw e;
      await delay(1500);
    }
  }
  throw new Error('fetch failed');
}

function slugFrom(url: string) {
  return url.replace(BASE, '').replace(/^\/|\/$/g, '');
}

function decodeToken(tok: string): string | null {
  try {
    const r = tok.split('').reverse().join('');
    let d = '';
    for (let i = 0; i < r.length; i += 2) {
      d += String.fromCharCode(parseInt(r.substr(i, 2), 36) - ((i / 2) % 7 + 5));
    }
    return decodeURIComponent(d);
  } catch { return null; }
}

function toEmbed(u: string): string {
  if (u.includes('mega.nz/file/')) return u.replace('mega.nz/file/', 'mega.nz/embed/');
  if (u.includes('mega.nz/#!')) return u.replace('mega.nz/#!', 'mega.nz/embed/#!');
  const a = u.match(/acefile\.co\/f\/(\d+)/);
  if (a) return `https://acefile.co/player/${a[1]}`;
  const k = u.match(/krakenfiles\.com\/view\/([^/]+)/);
  if (k) return `https://krakenfiles.com/embed-video/${k[1]}`;
  return u;
}

function isEmbedHost(n: string) {
  const x = n.toLowerCase();
  return x === 'acefile' || x === 'mega' || x === 'kfiles';
}

// ── Types ──────────────────────────────────────────────────────────────────

export interface AnimeCard {
  slug: string;
  title: string;
  poster: string | null;
  episode: string | null;
  score: string | null;
}

export interface ListResult {
  items: AnimeCard[];
  currentPage: number;
  hasNext: boolean;
}

export interface AnimeDetail {
  slug: string;
  title: string;
  poster: string | null;
  rating: string | null;
  status: string | null;
  studio: string | null;
  released: string | null;
  duration: string | null;
  type: string | null;
  totalEps: string | null;
  genres: { name: string; slug: string }[];
  synopsis: string | null;
  episodes: { number: string; title: string; slug: string; date: string | null }[];
}

export interface EpisodeResult {
  title: string | null;
  iframeUrl: string | null;
  animeSlug: string | null;
  prevSlug: string | null;
  nextSlug: string | null;
  episodeList: { title: string; slug: string; date: string | null }[];
}

// ── Helpers ────────────────────────────────────────────────────────────────

function parseCards(html: string): AnimeCard[] {
  const $ = cheerio.load(html);
  const items: AnimeCard[] = [];
  $('div.xrelated').each((_, el) => {
    const href = $(el).find('a.rt').attr('href') || $(el).find('a').first().attr('href') || '';
    const title = $(el).find('div.titlelist').text().trim();
    const img = $(el).find('img').attr('src') || null;
    const eps = $(el).find('div.eplist').text().trim() || null;
    const score = $(el).find('div.starlist').text().replace('★', '').trim() || null;
    if (title && href) {
      const full = href.startsWith('http') ? href : BASE + href;
      items.push({ slug: slugFrom(full), title, poster: img, episode: eps, score });
    }
  });
  return items;
}

function parsePagination(html: string, url: string) {
  const $ = cheerio.load(html);
  let currentPage = 1;
  const cur = $('.pagination span.bg-gdark').first().text().trim();
  if (/^\d+$/.test(cur)) currentPage = parseInt(cur);
  else { const m = url.match(/\/page\/(\d+)/); if (m) currentPage = parseInt(m[1]); }
  const nums: number[] = [];
  $('.pagination a').each((_, el) => { const t = $(el).text().trim(); if (/^\d+$/.test(t)) nums.push(parseInt(t)); });
  const maxPage = nums.length ? Math.max(...nums) : currentPage;
  const hasNext = maxPage > currentPage ||
    $('.pagination a').filter((_, el) => ['»', '>'].includes($(el).text().trim())).length > 0;
  return { currentPage, hasNext };
}

async function getList(url: string): Promise<ListResult> {
  try {
    const html = await fetch(url);
    const items = parseCards(html);
    const { currentPage, hasNext } = parsePagination(html, url);
    return { items, currentPage, hasNext };
  } catch { return { items: [], currentPage: 1, hasNext: false }; }
}

// ── Public API ─────────────────────────────────────────────────────────────

export async function getHome(page = 1) {
  return getList(page === 1 ? `${BASE}/` : `${BASE}/page/${page}/`);
}
export async function getOngoing(page = 1) {
  return getList(page === 1 ? `${BASE}/ongoing` : `${BASE}/ongoing/page/${page}`);
}
export async function getComplete(page = 1) {
  return getList(page === 1 ? `${BASE}/complete` : `${BASE}/complete/page/${page}`);
}
export async function getNew(page = 1) {
  return getList(page === 1 ? `${BASE}/terbaru` : `${BASE}/terbaru/page/${page}`);
}
export async function getGenre(slug: string, page = 1) {
  return getList(page === 1 ? `${BASE}/genre/${slug}/` : `${BASE}/genre/${slug}/page/${page}`);
}
export async function getSearch(query: string, page = 1) {
  return getList(
    page === 1
      ? `${BASE}/search/?q=${encodeURIComponent(query)}`
      : `${BASE}/search/page/${page}/?q=${encodeURIComponent(query)}`
  );
}

export async function getSchedule(): Promise<Record<string, { title: string; slug: string }[]>> {
  try {
    const html = await fetch(`${BASE}/jadwal-rilis`);
    const $ = cheerio.load(html);
    const result: Record<string, { title: string; slug: string }[]> = {};
    $('.jdlist div').each((_, el) => {
      const day = $(el).find('h2').text().trim();
      const items: { title: string; slug: string }[] = [];
      $(el).find('ul li a').each((__, a) => {
        const t = $(a).text().trim();
        const href = $(a).attr('href') || '';
        if (t && href) {
          const full = href.startsWith('http') ? href : BASE + href;
          items.push({ title: t, slug: slugFrom(full) });
        }
      });
      if (day && items.length) result[day] = items;
    });
    return result;
  } catch { return {}; }
}

export const GENRES = [
  { name: 'Action', slug: 'action' }, { name: 'Adventure', slug: 'adventure' },
  { name: 'Comedy', slug: 'comedy' }, { name: 'Drama', slug: 'drama' },
  { name: 'Ecchi', slug: 'ecchi' }, { name: 'Fantasy', slug: 'fantasy' },
  { name: 'Game', slug: 'game' }, { name: 'Harem', slug: 'harem' },
  { name: 'Historical', slug: 'historical' }, { name: 'Horror', slug: 'horror' },
  { name: 'Josei', slug: 'josei' }, { name: 'Magic', slug: 'magic' },
  { name: 'Martial Arts', slug: 'martial-arts' }, { name: 'Mecha', slug: 'mecha' },
  { name: 'Military', slug: 'military' }, { name: 'Music', slug: 'music' },
  { name: 'Mystery', slug: 'mystery' }, { name: 'Psychological', slug: 'psychological' },
  { name: 'Romance', slug: 'romance' }, { name: 'School', slug: 'school' },
  { name: 'Sci-Fi', slug: 'sci-fi' }, { name: 'Seinen', slug: 'seinen' },
  { name: 'Shoujo', slug: 'shoujo' }, { name: 'Shounen', slug: 'shounen' },
  { name: 'Slice of Life', slug: 'slice-of-life' }, { name: 'Space', slug: 'space' },
  { name: 'Sports', slug: 'sports' }, { name: 'Super Power', slug: 'super-power' },
  { name: 'Supernatural', slug: 'supernatural' }, { name: 'Thriller', slug: 'thriller' },
  { name: 'Vampire', slug: 'vampire' },
];

export async function getDetail(slug: string): Promise<AnimeDetail> {
  const html = await fetch(`${BASE}/${slug}/`);
  const $ = cheerio.load(html);
  const title = $('div.htitle h1').text().trim() || $('h1').first().text().trim() || 'Unknown';
  const rating = $('div.htitle span').first().text().trim() || null;
  const poster =
    $('meta[property="og:image"]').attr('content') ||
    $('div.thumbimg img').attr('src') ||
    $('img.attachment-post-thumbnail').attr('src') ||
    null;
  const info: Record<string, string> = {};
  $('ul.infol li').each((_, el) => {
    const txt = $(el).text().trim();
    const parts = txt.split(':');
    if (parts.length >= 2) info[parts[0].trim()] = parts.slice(1).join(':').trim();
  });
  const synopsis = $('div.synops p').text().trim() || $('div.sinopc').text().trim() || null;
  const genres: { name: string; slug: string }[] = [];
  $('ul.infol li a[href*="/genre/"]').each((_, a) => {
    const name = $(a).text().trim();
    const href = $(a).attr('href') || '';
    const gs = href.replace(`${BASE}/genre/`, '').replace(/\//g, '');
    if (name) genres.push({ name, slug: gs });
  });
  const episodes: AnimeDetail['episodes'] = [];
  $('#ctlist li').each((_, el) => {
    const a = $(el).find('a');
    const href = a.attr('href') || '';
    const epTitle = a.text().trim();
    const date = $(el).find('span').last().text().trim() || null;
    if (href) {
      const full = href.startsWith('http') ? href : BASE + href;
      const epSlug = slugFrom(full).replace(/^episode\//, '').replace(/-sub-indo$/, '');
      const numMatch = epSlug.match(/episode-(\d+)$/);
      episodes.push({ number: numMatch?.[1] || '?', title: epTitle, slug: epSlug, date });
    }
  });
  return {
    slug, title, poster, rating,
    status: info['Status'] || info['status'] || null,
    studio: info['Studio'] || info['studio'] || null,
    released: info['Tayang'] || info['Released'] || null,
    duration: info['Durasi'] || info['Duration'] || null,
    type: info['Tipe'] || info['Type'] || null,
    totalEps: info['Episode'] || null,
    genres, synopsis,
    episodes: episodes.reverse(),
  };
}

export async function getEpisode(slug: string): Promise<EpisodeResult> {
  const clean = slug.replace(/-sub-indo$/, '');
  const m = clean.match(/^(.+)-episode-(\d+)$/);
  if (!m) return { title: null, iframeUrl: null, animeSlug: null, prevSlug: null, nextSlug: null, episodeList: [] };

  const animeSlug = m[1];
  const epNum = parseInt(m[2]);
  const url = `${BASE}/episode/${clean}-sub-indo/`;

  try {
    const html = await fetch(url);
    const $ = cheerio.load(html);

    const title = $('.tlpost').text().trim() || $('h1').first().text().trim() || `Episode ${epNum}`;
    let iframeUrl: string | null = $('#mediaplayer').attr('src') || null;

    if (!iframeUrl) {
      $('.dlist ul li').each((_, el) => {
        if (iframeUrl) return;
        const quality = $(el).find('strong').text().trim();
        if (!quality) return;
        $(el).find('a').each((__, a) => {
          if (iframeUrl) return;
          const name = $(a).text().trim();
          const href = $(a).attr('href') || '';
          const token = href.split('/go/')[1];
          if (token && isEmbedHost(name)) {
            const decoded = decodeToken(token);
            if (decoded) iframeUrl = toEmbed(decoded);
          }
        });
      });
    }

    const toSlug = (href: string | undefined) => {
      if (!href) return null;
      const full = href.startsWith('http') ? href : BASE + href;
      return slugFrom(full).replace(/^episode\//, '').replace(/-sub-indo$/, '');
    };

    const prevSlug = toSlug($('#prev a').attr('href')) || (epNum > 1 ? `${animeSlug}-episode-${epNum - 1}` : null);
    const nextSlug = toSlug($('#next a').attr('href'));

    // Episode list
    let episodeList: EpisodeResult['episodeList'] = [];
    try {
      const dHtml = await fetch(`${BASE}/${animeSlug}/`);
      const $d = cheerio.load(dHtml);
      $d('#ctlist li').each((_, el) => {
        const a = $d(el).find('a');
        const href = a.attr('href') || '';
        const t = a.text().trim();
        const date = $d(el).find('span').last().text().trim() || null;
        if (href) {
          const full = href.startsWith('http') ? href : BASE + href;
          const s = slugFrom(full).replace(/^episode\//, '').replace(/-sub-indo$/, '');
          episodeList.push({ title: t, slug: s, date });
        }
      });
      episodeList = episodeList.reverse();
    } catch { }

    return { title, iframeUrl, animeSlug, prevSlug, nextSlug, episodeList };
  } catch {
    return { title: null, iframeUrl: null, animeSlug, prevSlug: null, nextSlug: null, episodeList: [] };
  }
}
