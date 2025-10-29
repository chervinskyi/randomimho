/*
  TMDB client for fetching movies and images.
  Requires VITE_TMDB_API_KEY. Read docs: https://developer.themoviedb.org/
*/

export type TmdbMovie = {
  id: number
  title: string
  overview: string
  posterUrl: string | null
  backdropUrl: string | null
  releaseDate: string | null
  voteAverage: number | null
}

const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY as string | undefined
const TMDB_API_BASE = 'https://api.themoviedb.org/3'
const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p'

function assertTmdbKey() {
  if (!TMDB_API_KEY) throw new Error('VITE_TMDB_API_KEY is not set')
}

function posterUrl(path: string | null, size: 'w342' | 'w500' | 'original' = 'w500') {
  return path ? `${TMDB_IMAGE_BASE}/${size}${path}` : null
}

function backdropUrl(path: string | null, size: 'w780' | 'w1280' | 'original' = 'w1280') {
  return path ? `${TMDB_IMAGE_BASE}/${size}${path}` : null
}

function buildAuth(url: string) {
  // If key looks like a JWT (v4), use Bearer header; otherwise treat as v3 key in query
  const isV4 = !!TMDB_API_KEY && TMDB_API_KEY.startsWith('eyJ')
  const finalUrl = isV4 ? url : `${url}${url.includes('?') ? '&' : '?'}api_key=${encodeURIComponent(TMDB_API_KEY || '')}`
  const headers: any = { accept: 'application/json' }
  if (isV4) headers.Authorization = `Bearer ${TMDB_API_KEY}`
  return { url: finalUrl, headers }
}

export async function getRandomMovie(): Promise<TmdbMovie> {
  assertTmdbKey()
  // Use popular movies and randomly sample a page and result
  const randomPage = Math.floor(Math.random() * 50) + 1 // TMDB allows pages up to 500; 50 is plenty
  const baseUrl = `${TMDB_API_BASE}/discover/movie?include_adult=false&include_video=false&language=uk-UA&sort_by=popularity.desc&page=${randomPage}`
  const { url, headers } = buildAuth(baseUrl)
  const res = await fetch(url, { headers })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`TMDB error ${res.status}: ${text}`)
  }
  const json = await res.json()
  const results: any[] = json?.results ?? []
  if (!results.length) throw new Error('TMDB returned empty results')
  const item = results[Math.floor(Math.random() * results.length)]
  return {
    id: item.id,
    title: item.title ?? item.name ?? 'Без назви',
    overview: item.overview ?? '',
    posterUrl: posterUrl(item.poster_path),
    backdropUrl: backdropUrl(item.backdrop_path),
    releaseDate: item.release_date ?? null,
    voteAverage: typeof item.vote_average === 'number' ? item.vote_average : null,
  }
}

export async function getRandomBackdrop(): Promise<{ url: string; caption: string }> {
  assertTmdbKey()
  const randomPage = Math.floor(Math.random() * 50) + 1
  const baseUrl = `${TMDB_API_BASE}/trending/movie/week?language=uk-UA&page=${randomPage}`
  const { url, headers } = buildAuth(baseUrl)
  const res = await fetch(url, { headers })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`TMDB error ${res.status}: ${text}`)
  }
  const json = await res.json()
  const results: any[] = json?.results ?? []
  if (!results.length) throw new Error('TMDB returned empty results')
  const item = results[Math.floor(Math.random() * results.length)]
  const path = item.backdrop_path ?? item.poster_path
  const urlOut = backdropUrl(path) || posterUrl(path, 'w500')
  if (!urlOut) throw new Error('No image path')
  const title = item.title ?? item.name ?? 'Фільм'
  return { url: urlOut, caption: title }
}


