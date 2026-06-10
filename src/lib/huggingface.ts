// Hugging Face AI service — server-side only
// AI outputs are NEVER trusted directly — all responses validated before use

const HF_API_URL = 'https://api-inference.huggingface.co/models'
const MODEL_TEXT  = 'mistralai/Mistral-7B-Instruct-v0.3'
const MODEL_CLASS = 'facebook/bart-large-mnli'  // zero-shot classification

type HFTextResponse = Array<{ generated_text: string }>
type HFClassResponse = { sequence: string; labels: string[]; scores: number[] }

async function callHF(model: string, payload: object): Promise<unknown> {
  const apiKey = process.env.HF_API_KEY
  if (!apiKey) throw new Error('HF_API_KEY not configured')

  const res = await fetch(`${HF_API_URL}/${model}`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  if (!res.ok) {
    const err = await res.text()
    throw new Error(`HF API error ${res.status}: ${err.slice(0, 200)}`)
  }

  return res.json()
}

// ── Match a creative profile against a job description ───────────────────────
export async function matchJobToProfile(
  jobTitle: string,
  jobDescription: string,
  jobSkills: string[],
  profileRole: string,
  profileSkills: string[],
  profileBio: string
): Promise<{ score: number; reason: string; highlights: string[] }> {

  const prompt = `<s>[INST] You are a creative industry talent matching assistant.

Job: "${jobTitle}"
Description: ${jobDescription.slice(0, 300)}
Required skills: ${jobSkills.join(', ')}

Creative profile:
- Role: ${profileRole}
- Skills: ${profileSkills.join(', ')}
- Bio: ${profileBio.slice(0, 200)}

Rate the match from 0-100. Respond ONLY with valid JSON in this exact format:
{"score": number, "reason": "one sentence", "highlights": ["skill1", "skill2"]}
[/INST]`

  const raw = await callHF(MODEL_TEXT, {
    inputs: prompt,
    parameters: { max_new_tokens: 120, temperature: 0.3, return_full_text: false },
  }) as HFTextResponse

  const text = raw?.[0]?.generated_text?.trim() ?? ''

  // Extract JSON safely — AI output is never trusted directly
  const match = text.match(/\{[\s\S]*\}/)
  if (!match) return { score: 50, reason: 'Unable to analyse match.', highlights: [] }

  try {
    const parsed = JSON.parse(match[0])
    return {
      score:      Math.min(100, Math.max(0, Number(parsed.score)  || 50)),
      reason:     String(parsed.reason     || '').slice(0, 200),
      highlights: (Array.isArray(parsed.highlights) ? parsed.highlights : []).slice(0, 4).map(String),
    }
  } catch {
    return { score: 50, reason: 'Match analysis unavailable.', highlights: [] }
  }
}

// ── Analyse a job brief for completeness ────────────────────────────────────
export async function analyseBrief(
  title: string,
  description: string,
  requirements: string,
  usageRights: string,
  budget: string
): Promise<{ clarity: number; completeness: number; suggestions: string[]; missingFields: string[]; strengthSummary: string }> {

  const prompt = `<s>[INST] You are reviewing a creative industry job brief for clarity and completeness.

Title: ${title}
Description: ${description.slice(0, 400)}
Requirements: ${requirements.slice(0, 200)}
Usage rights: ${usageRights}
Budget: ${budget || 'not stated'}

Score this brief and identify gaps. Respond ONLY with valid JSON:
{"clarity": number_0_to_100, "completeness": number_0_to_100, "suggestions": ["tip1","tip2"], "missingFields": ["field1"], "strengthSummary": "one sentence summary"}
[/INST]`

  const raw = await callHF(MODEL_TEXT, {
    inputs: prompt,
    parameters: { max_new_tokens: 200, temperature: 0.2, return_full_text: false },
  }) as HFTextResponse

  const text  = raw?.[0]?.generated_text?.trim() ?? ''
  const match = text.match(/\{[\s\S]*\}/)

  const defaults = { clarity: 70, completeness: 70, suggestions: [], missingFields: [], strengthSummary: 'Brief analysis unavailable.' }
  if (!match) return defaults

  try {
    const p = JSON.parse(match[0])
    return {
      clarity:          Math.min(100, Math.max(0, Number(p.clarity)      || 70)),
      completeness:     Math.min(100, Math.max(0, Number(p.completeness) || 70)),
      suggestions:      (Array.isArray(p.suggestions)   ? p.suggestions   : []).slice(0, 5).map(String),
      missingFields:    (Array.isArray(p.missingFields) ? p.missingFields : []).slice(0, 4).map(String),
      strengthSummary:  String(p.strengthSummary || '').slice(0, 250),
    }
  } catch {
    return defaults
  }
}

// ── Classify a creative's discipline from their bio ──────────────────────────
export async function classifyDiscipline(bio: string, skills: string[]): Promise<string> {
  const disciplines = ['Model','Photographer','MUA','Stylist','Creative Director','Videographer','Designer']

  const raw = await callHF(MODEL_CLASS, {
    inputs: `${bio.slice(0, 300)} Skills: ${skills.join(', ')}`,
    parameters: { candidate_labels: disciplines },
  }) as HFClassResponse

  // Return highest scoring label
  if (raw?.labels?.length && raw?.scores?.length) return raw.labels[0]
  return 'Model'
}
