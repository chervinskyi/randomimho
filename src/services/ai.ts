/*
  Centralized AI helpers. Requires VITE_OPENAI_API_KEY to be set.
  WARNING: Calling AI APIs from the browser exposes your API key to users.
  For production use, proxy these calls through a secure backend.
*/

type TextOptions = {
  systemPrompt?: string
  userPrompt: string
  maxTokens?: number
  temperature?: number
}

const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY as string | undefined
const OPENAI_BASE_URL = 'https://api.openai.com/v1'
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY as string | undefined
const GEMINI_BASE_URL = 'https://generativelanguage.googleapis.com/v1beta'

function assertOpenAIKey() {
  if (!OPENAI_API_KEY) {
    throw new Error('VITE_OPENAI_API_KEY is not set')
  }
}

export async function generateText({ systemPrompt, userPrompt, maxTokens = 160, temperature = 0.9 }: TextOptions): Promise<string> {
  // Prefer OpenAI if available
  if (OPENAI_API_KEY) {
    const res = await fetch(`${OPENAI_BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        temperature,
        max_tokens: maxTokens,
        messages: [
          ...(systemPrompt ? [{ role: 'system', content: systemPrompt }] : []),
          { role: 'user', content: userPrompt },
        ],
      }),
    })
    if (!res.ok) {
      const text = await res.text().catch(() => '')
      throw new Error(`OpenAI text error: ${res.status} ${text}`)
    }
    const json = await res.json()
    const content = json?.choices?.[0]?.message?.content?.trim()
    if (!content) throw new Error('Empty AI response')
    return content
  }

  // Fallback to Gemini if OpenAI not set
  if (GEMINI_API_KEY) {
    const combined = systemPrompt ? `${systemPrompt}\n\n${userPrompt}` : userPrompt
    const res = await fetch(`${GEMINI_BASE_URL}/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          { role: 'user', parts: [{ text: combined }] },
        ],
        generationConfig: { temperature, maxOutputTokens: maxTokens },
      }),
    })
    if (!res.ok) {
      const text = await res.text().catch(() => '')
      throw new Error(`Gemini text error: ${res.status} ${text}`)
    }
    const json = await res.json()
    const content = json?.candidates?.[0]?.content?.parts?.[0]?.text?.trim()
    if (!content) throw new Error('Empty AI response')
    return content
  }

  throw new Error('No AI key configured. Set VITE_OPENAI_API_KEY or VITE_GEMINI_API_KEY')
}

export async function generateMemeJoke(): Promise<{ setup: string; punchline: string }> {
  const systemPrompt = 'You create short, funny, family-friendly programming jokes in Ukrainian. Return JSON only.'
  const userPrompt = 'Згенеруй жарт формату JSON: {"setup":"...","punchline":"..."}. 8-20 слів на частину. Без пояснень.'
  const raw = await generateText({ systemPrompt, userPrompt, maxTokens: 220 })
  try {
    const start = raw.indexOf('{')
    const end = raw.lastIndexOf('}') + 1
    const jsonStr = start >= 0 ? raw.slice(start, end) : raw
    const parsed = JSON.parse(jsonStr)
    if (typeof parsed?.setup === 'string' && typeof parsed?.punchline === 'string') {
      return { setup: parsed.setup, punchline: parsed.punchline }
    }
  } catch (_) {
    // fallthrough to backup
  }
  return { setup: 'AI неочікувано помовчав 🤖', punchline: 'Спробуйте ще раз, зараз точно жартоню! 😅' }
}

export async function generateMemeImagePrompt(): Promise<string> {
  const systemPrompt = 'You write concise image prompts for meme-like, humorous images. Ukrainian.'
  const userPrompt = 'Стисло опиши кумедну сцену для мем-картинки (7-18 слів). Без службового тексту.'
  return generateText({ systemPrompt, userPrompt, maxTokens: 64, temperature: 1.0 })
}

// Uses OpenAI Images API to create a URL. For local dev/demo only.
export async function generateImageUrl(prompt: string): Promise<string> {
  assertOpenAIKey()
  const res = await fetch(`${OPENAI_BASE_URL}/images/generations`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'gpt-image-1',
      prompt,
      size: '1024x1024',
      quality: 'high',
      n: 1,
    }),
  })

  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`OpenAI image error: ${res.status} ${text}`)
  }
  const json = await res.json()
  const url = json?.data?.[0]?.url
  if (!url) throw new Error('Empty image URL')
  return url
}

export async function generateQuote(): Promise<{ text: string; author: string }> {
  const systemPrompt = 'You write inspirational or thoughtful short quotes in Ukrainian and return strictly JSON.'
  const userPrompt = 'Згенеруй JSON {"text":"...","author":"..."}. Текст 10-22 слів. Без пояснень.'
  const raw = await generateText({ systemPrompt, userPrompt, maxTokens: 160, temperature: 0.8 })
  try {
    const start = raw.indexOf('{')
    const end = raw.lastIndexOf('}') + 1
    const jsonStr = start >= 0 ? raw.slice(start, end) : raw
    const parsed = JSON.parse(jsonStr)
    if (typeof parsed?.text === 'string' && typeof parsed?.author === 'string') {
      return { text: parsed.text, author: parsed.author }
    }
  } catch (_) {}
  return { text: 'Навіть короткий крок уперед змінює напрямок життя.', author: 'AI' }
}


