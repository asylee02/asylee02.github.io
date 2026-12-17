// 빌드 후처리.
// 1. 경로마다 서버 렌더링한 정적 HTML을 만든다. GitHub Pages는 SPA rewrite가 없어,
//    파일이 없는 경로는 404.html(SPA 사본)로 화면만 뜨고 HTTP 상태는 404가 된다.
//    그러면 검색엔진이 하위 페이지를 색인하지 않으므로 경로별 파일을 직접 둔다.
//    Pages는 /en 요청에 en.html을 200으로 내준다.
// 2. sitemap.xml · robots.txt 를 만든다. lastmod 는 마지막 커밋 날짜.
// 3. 404.html(SPA 사본)과 .nojekyll 을 둔다.
import { execSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const SITE_URL = 'https://asylee02.github.io';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const ssrDir = resolve(root, 'dist-ssr');

const { render, logicalPaths } = await import(
  pathToFileURL(resolve(ssrDir, 'entry-server.js')).href
);

const template = readFileSync(resolve(dist, 'index.html'), 'utf8');

// 알 수 없는 경로용 SPA 사본은 서버 렌더링 전 원본으로 둔다.
writeFileSync(resolve(dist, '404.html'), template);
writeFileSync(resolve(dist, '.nojekyll'), '');

const enPath = (p) => (p === '/' ? '/en' : `/en${p}`);

// React 19는 <title>·<meta>·<link>를 렌더 결과 맨 앞으로 모은다. 그 부분을 <head>로 옮긴다.
const HEAD_TAGS = /^(?:<title>[^<]*<\/title>|<(?:meta|link)\b[^>]*>)+/;

// 템플릿의 공통 OG · Twitter 태그는 페이지별 태그와 겹치므로 정적 페이지에서는 뺀다.
const STATIC_SOCIAL = /\s*<meta (?:property="og:|name="twitter:)[^>]*>/g;

const prerender = (url, lang) => {
  const html = render(url);
  const head = html.match(HEAD_TAGS)?.[0];
  if (!head || !head.includes('<title>')) {
    throw new Error(`정적 HTML 생성 실패: ${url} 에서 <title> 을 찾지 못함`);
  }
  // 브라우저에서 React가 같은 태그를 다시 넣으므로, main.tsx 가 이 표시가 붙은 태그를 지운다.
  const marked = head.replace(/<(title|meta|link)\b/g, '<$1 data-prerender');
  const body = html.slice(head.length);
  return template
    .replace('<html lang="ko">', `<html lang="${lang}">`)
    .replace(STATIC_SOCIAL, '')
    .replace('</head>', `    ${marked}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
};

const write = (rel, content) => {
  const file = resolve(dist, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
};

let pages = 0;
for (const p of logicalPaths) {
  for (const [lang, url] of [['ko', p], ['en', enPath(p)]]) {
    const html = prerender(url, lang);
    if (url === '/') {
      write('index.html', html);
    } else {
      write(`${url.slice(1)}.html`, html);
      // /en 은 en/ 디렉터리(영문 상세 페이지)와 이름이 겹친다. Pages가 /en/ 으로 보내도 200이 되게 둔다.
      if (url === '/en') write('en/index.html', html);
    }
    pages++;
  }
}

// 사이트맵
let lastmod;
try {
  lastmod = execSync('git log -1 --format=%cs', { cwd: root }).toString().trim();
} catch {
  lastmod = new Date().toISOString().slice(0, 10);
}
const abs = (p) => `${SITE_URL}${p}`;
const urlEntry = (p) => {
  const ko = abs(p);
  const en = abs(enPath(p));
  const alternates = [
    `    <xhtml:link rel="alternate" hreflang="ko" href="${ko}"/>`,
    `    <xhtml:link rel="alternate" hreflang="en" href="${en}"/>`,
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${ko}"/>`,
  ].join('\n');
  return [ko, en]
    .map(
      (loc) =>
        `  <url>\n    <loc>${loc}</loc>\n${alternates}\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${p === '/' ? '1.0' : '0.8'}</priority>\n  </url>`
    )
    .join('\n');
};
write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${logicalPaths.map(urlEntry).join('\n')}
</urlset>
`
);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

rmSync(ssrDir, { recursive: true, force: true });
console.log(`post-build: 정적 HTML ${pages}개, sitemap.xml(lastmod ${lastmod}), robots.txt, 404.html, .nojekyll`);
