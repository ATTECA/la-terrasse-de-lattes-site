import { defineMiddleware } from 'astro:middleware';

// Typographie française : espaces insécables pour éviter les mots ou signes
// isolés en fin / début de ligne (« une » seul en bout de ligne, « ? » seul…).
const NB = '\u00a0';
const WS = '[ \\t\\r\\n]+';

const rules: [RegExp, string][] = [
  // avant ? ! : ; » et les séparateurs · –
  [new RegExp(`${WS}(?=[?!:;»·–])`, 'g'), NB],
  // après «, · et –
  [new RegExp(`(?<=[«·–])${WS}(?=\\S)`, 'g'), NB],
  // après un mot court de 1 à 3 lettres (une, de, à, le, la, et…)
  [new RegExp(`(?<=(?:^|[\\s(«"'’])\\p{L}{1,3})${WS}(?=\\S)`, 'giu'), NB],
  // après un nombre (2 personnes, 15 €, 7 jours)
  [new RegExp(`(?<=(?:^|[\\s(])\\d+)${WS}(?=\\S)`, 'g'), NB],
];

const SKIP = /^<(script|style|textarea|pre|code)\b/i;
// Grands titres : sauts de ligne déjà réglés à la main, seule la ponctuation est traitée
const TITLE = /^<(\/?)h[12]\b/i;

function frenchSpaces(html: string): string {
  const parts = html.split(/(<[^>]*>)/);
  let skip: string | null = null;
  let inTitle = false;
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i];
    if (p.startsWith('<')) {
      const h = p.match(TITLE);
      if (h) inTitle = !h[1];
      if (skip) {
        if (new RegExp(`^</${skip}\\b`, 'i').test(p)) skip = null;
      } else {
        const m = p.match(SKIP);
        if (m && !p.endsWith('/>')) skip = m[1].toLowerCase();
      }
      continue;
    }
    if (skip || !p.trim()) continue;
    let t = p;
    for (const [re, rep] of inTitle ? rules.slice(0, 2) : rules) t = t.replace(re, rep);
    parts[i] = t;
  }
  return parts.join('');
}

export const onRequest = defineMiddleware(async (_ctx, next) => {
  const res = await next();
  if (!(res.headers.get('content-type') ?? '').includes('text/html')) return res;
  const html = await res.text();
  return new Response(frenchSpaces(html), {
    status: res.status,
    statusText: res.statusText,
    headers: res.headers,
  });
});
