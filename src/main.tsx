import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';

import { router } from '@/router';

import './index.css';

// 빌드 때 넣은 정적 메타 태그(scripts/post-build.mjs)는 React가 페이지별로 다시 넣으므로 지운다.
document.querySelectorAll('[data-prerender]').forEach((el) => el.remove());

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
