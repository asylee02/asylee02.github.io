// 빌드 전용 서버 렌더러. scripts/post-build.mjs 가 경로마다 정적 HTML을 만들 때 쓴다.
// 브라우저 번들에는 들어가지 않는다.
import { renderToString } from 'react-dom/server';
import { StaticRouter, useRoutes } from 'react-router-dom';

import { projects } from '@/data/projects';
import { routes } from '@/routes';

const App = () => useRoutes(routes);

export const render = (url: string): string =>
  renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  );

/** 언어 접두사 없는 논리 경로 목록 (사이트맵 · 정적 HTML 대상) */
export const logicalPaths: string[] = ['/', ...projects.map((p) => `/projects/${p.slug}`)];
