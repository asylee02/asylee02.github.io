import BasicLayout from '@/layouts/BasicLayout';
import Home from '@/pages/Home';
import ProjectDetail from '@/pages/ProjectDetail';

import type { RouteObject } from 'react-router-dom';

// 브라우저 라우터(router.tsx)와 빌드 때 정적 HTML을 만드는 서버 렌더러(entry-server.tsx)가 함께 쓴다.
export const routes: RouteObject[] = [
  {
    element: <BasicLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/projects/:slug', element: <ProjectDetail /> },
      { path: '/en', element: <Home /> },
      { path: '/en/projects/:slug', element: <ProjectDetail /> },
    ],
  },
];
