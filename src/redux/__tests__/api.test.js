import { afterEach, expect, test, vi } from 'vitest';
import api from '../api';

const ok = (body) => Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(body) });

afterEach(() => {
  delete global.fetch;
});

test('get 은 TMDB 주소에 경로를 붙여 부르고 응답 본문을 data 로 돌려준다', async () => {
  global.fetch = vi.fn(() => ok({ results: [1, 2] }));

  const res = await api.get('/movie/popular?page=1');

  expect(global.fetch).toHaveBeenCalledWith('https://api.themoviedb.org/3/movie/popular?page=1', expect.anything());
  expect(res.data).toEqual({ results: [1, 2] });
});

test('get 은 2xx 가 아니면 상태 코드를 담아 실패한다', async () => {
  global.fetch = vi.fn(() => Promise.resolve({ ok: false, status: 401, json: () => Promise.resolve({}) }));

  await expect(api.get('/movie/popular')).rejects.toMatchObject({ status: 401 });
});
