// TMDB 는 GET 만 쓰므로 axios 대신 fetch 로 부른다(번들 gzip 약 17 kB 절약).
// 호출하는 쪽이 axios 때처럼 res.data 를 읽을 수 있게 { data } 모양으로 돌려준다.
const BASE_URL = 'https://api.themoviedb.org/3';

async function get(path) {
  const res = await fetch(`${BASE_URL}${path}`, { headers: { Accept: 'application/json' } });
  if (!res.ok) {
    const error = new Error(`TMDB 요청 실패 (${res.status})`);
    error.status = res.status;
    throw error;
  }
  return { data: await res.json() };
}

const api = { get };

export default api;
