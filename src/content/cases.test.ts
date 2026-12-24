import { describe, expect, it } from 'vitest';

import { cases } from '@/data/cases';
import { careers } from '@/data/career';
import { getContent } from '@/content';

const en = getContent('en');

describe('대표 작업', () => {
  it('3~5개만 유지한다', () => {
    expect(cases.length).toBeGreaterThanOrEqual(3);
    expect(cases.length).toBeLessThanOrEqual(5);
  });

  it('한국어와 영어의 항목 · 순서가 같다', () => {
    expect(en.cases.map((c) => c.id)).toEqual(cases.map((c) => c.id));
  });

  it('개발한 것 · 문제 · 해결 · 얻은 것을 모두 채운다', () => {
    for (const c of [...cases, ...en.cases]) {
      for (const text of [c.built, c.problem, c.solution, c.learned]) {
        expect(text.trim(), c.id).not.toBe('');
      }
    }
  });

  it('사례마다 수치를 3개 싣는다', () => {
    for (const c of [...cases, ...en.cases]) {
      expect(c.metrics, c.id).toHaveLength(3);
      for (const m of c.metrics) expect(m.value, c.id).toMatch(/\d/);
    }
  });

  it('한국어 문단은 200자를 넘지 않는다', () => {
    for (const c of cases) {
      for (const text of [c.built, c.problem, c.solution, c.learned]) {
        expect(text.length, `${c.id}: ${text}`).toBeLessThanOrEqual(200);
      }
    }
  });
});

describe('경력 카드', () => {
  it('프로젝트당 요점은 3개까지만 둔다', () => {
    for (const career of [...careers, ...en.careers]) {
      for (const p of career.projects ?? []) {
        expect(p.highlights.length, p.name).toBeLessThanOrEqual(3);
      }
    }
  });
});
