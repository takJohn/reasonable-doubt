export const VALID_INFLUENCE = [
  'commitment', 'consensus', 'reciprocity', 'authority', 'scarcity', 'unity',
  'listening', 'perspective', 'revision', 'commonGround', 'empathy', 'mechanism'
]

const INVENTED_RECORD_REJECTION = /\bno\s+(?:video|cctv|footage|camera|picture|film|clip|visual\s+recording)\b|\b(?:not\s+in\s+the\s+record|never\s+existed|there\s+is\s+no\s+picture|audio\s+only|only\s+audio)\b/i
const CONCESSION_LANGUAGE = /\b(fair|grant|concede|pause|reconsider|weakens?|limit(?:ed|ation)?|gap|narrow|doesn[’']t\s+(?:prove|establish|show|tell|put|place|cover|mean|narrow|settle|rule)|can[’']t\s+(?:prove|establish|show|tell|say|rule)|couldn[’']t\s+(?:see|tell|know|give|confirm)|only\s+(?:saw|shows?|records?|puts?|tells?|heard|covered|meant)|reasonable\s+doubt|not\s+enough|alternative|changes?\s+(?:my|how|the\s+weight)|revis|shift|soften|accept|admit|you[’']re\s+right|that[’']s\s+true|good\s+point|take\s+your\s+point)\b/i

function parseLeakedInterjection(rawBlock) {
  // Handle both strict JSON ({"name":"Martin","text":"..."}) and JS-like ({name: "Martin", text: "..."})
  const nameMatch = rawBlock.match(/["']?name["']?\s*:\s*["']([^"']+)["']/)
  const textMatch = rawBlock.match(/["']?text["']?\s*:\s*("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/)
  if (!nameMatch || !textMatch) return null
  let text = textMatch[1].slice(1, -1).replace(/\\(["'\\])/g, '$1').trim()
  if (!text) return null
  return { name: nameMatch[1].trim(), text }
}

export function sanitizeModelResponse(answer, { claimNotes = {}, validInfluence = VALID_INFLUENCE } = {}) {
  const out = { ...answer }
  let cleanReply = typeof out.reply === 'string' ? out.reply : ''

  // 1. Strip any leaked inline interjection object (e.g. interjection: {name: "Martin", text: "..."})
  cleanReply = cleanReply.replace(/(?:["']?interjection["']?\s*:\s*)(\{[^{}]*\})/gi, (_, obj) => {
    if (!out.interjection) {
      const salvaged = parseLeakedInterjection(obj)
      if (salvaged) out.interjection = salvaged
    }
    return ''
  })

  // 2. Strip leaked inline control tokens (influence, progress, stance, mood, personal, connection)
  cleanReply = cleanReply.replace(/["']?\binfluence["']?\s*:\s*["']?([a-zA-Z]+)["']?/g, (_, k) => {
    if (!out.influence && validInfluence.includes(k)) out.influence = k
    return ''
  })
  cleanReply = cleanReply.replace(/["']?\bprogress["']?\s*:\s*(\{[^{}]*\}|["']?[a-zA-Z]+["']?)/g, (_, v) => {
    if (!out.progress) {
      const hit = Object.keys(claimNotes).find(k => v.includes(k))
      if (hit) out.progress = hit
    }
    return ''
  })
  cleanReply = cleanReply.replace(/["']?\b(?:stance|mood|connection|personal|requestedExhibit)["']?\s*:\s*(?:["'][^"']*["']|true|false|null|[a-zA-Z]+)/gi, '')

  // Clean up orphaned separators/whitespace left behind after stripping tokens
  cleanReply = cleanReply
    .replace(/\s*[,;]\s*$/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim()

  out.reply = cleanReply

  if (out.progress && typeof out.progress === 'object') {
    out.progress = Object.keys(claimNotes).find(k => k in out.progress) || null
  }
  return out
}

export function validateProgress(progress, reply, { stanceChanged = false, claimNotes = {}, progressMatchers = {} } = {}) {
  if (!progress || !Object.hasOwn(claimNotes, progress)) return undefined
  if (typeof reply !== 'string' || !reply.trim()) return undefined

  const matcher = progressMatchers[progress]
  if (matcher && !matcher.test(reply)) return undefined

  // If the juror is rejecting an invented record (e.g. non-existent video) without actually conceding a real gap, drop progress.
  if (!stanceChanged && INVENTED_RECORD_REJECTION.test(reply) && !CONCESSION_LANGUAGE.test(reply)) {
    return undefined
  }
  // Require either a vote shift or explicit concession/qualification language in the reply itself.
  if (!stanceChanged && !CONCESSION_LANGUAGE.test(reply)) {
    return undefined
  }
  return progress
}
