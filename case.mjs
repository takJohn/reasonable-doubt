export const docs=[
['01','Witness statement','Leah Moss','“I saw someone leave the cash office. I recognised the green work jacket. Sam wears one like that. Their back was towards me the whole time.”'],
['02','Access log','Door controller','20:46:12 — Badge 014, assigned to Sam Bell, unlocked the cash-office corridor. The reader records the badge number. There is no camera at this door.'],
['03','Inventory sheet','Uniform issue register','Six green work jackets of the same design were issued to staff this season. Sam Bell signed for one.'],
['04','Court transcript','Sam Bell','“I went down the corridor to fetch my phone. The cash-office door was already open. I picked up my phone from the shelf and left.”'],
['05','Cash reconciliation','Duty manager','£600 counted at 20:30. At 21:00 the cash drawer was empty. Staff did not record any authorised transfer during that interval.'],
['06','Incident timeline','Agreed chronology','20:30 cash count · 20:46 badge entry · about 20:50 Leah sees a person leaving the office · 21:00 loss discovered. Leah estimated the time afterwards.']]
export const jurors=[
{name:'Ruth',age:67,stance:'Guilty',doc:0,opening:'Leah knew Sam. Recognising someone you work with every day counts for something.',reply:'I gave the identification a lot of weight. Reading it again, Leah recognised the jacket. She only saw the person from behind.'},
{name:'Leon',age:32,stance:'Guilty',doc:1,opening:'Sam’s badge opened the corridor four minutes before Leah saw someone leave. That timing bothers me.',reply:'The reader puts Sam’s badge at the corridor. Sam admits going there. I still want something linking that visit to the drawer.'},
{name:'Mae',age:29,stance:'Not guilty',doc:2,opening:'Six people had that jacket. I keep wondering what made Leah pick Sam.',reply:'The register gives us six possible wearers. It weakens identification, though it certainly leaves Sam among the possibilities.'},
{name:'Idris',age:56,stance:'Undecided',doc:4,opening:'The money went missing in a half-hour window. How much of that window can we actually account for?',reply:'The counts tell us when the loss was discovered. Nobody recorded the moment the money left the drawer.'}]

// Handle a direct age question even when playing without a model.
export function asksJurorAge(message, juror) {
  const question = message.toLowerCase().replaceAll('’', "'")
    .replace(new RegExp('\\b' + juror.name.toLowerCase() + '\\b', 'g'), '')
    .replace(/[.,!?]/g, ' ').replace(/\s+/g, ' ').trim()
  return /^(?:(?:hey|hi|so|please) )?(?:(?:can|may|could) i ask |(?:can|could) you tell me )?(?:how old (?:are you|you are)|what(?: is|'s) your age|your age)(?: please)?$/.test(question)
}

export const backgrounds = {
  Ruth: {
    work: 'I retired after thirty years doing alterations. Brides would bring me a photograph and a dress two sizes too small. We generally found a way.',
    roots: 'I grew up over a launderette in Hull. Mum taught me to turn a collar before she trusted me with the till.',
    family: 'My husband Peter died six years ago. My daughter Helen lives nearby. On Sundays my grandson comes round to make pancakes, and I get to wash the ceiling afterwards.',
    leisure: 'I save the Saturday crossword for Sunday breakfast. Peter used to do the down clues and I still leave those till last.',
    values: 'I like being the person people can depend on. The difficult bit was learning to let Helen do the same for me.',
    boundary: 'I’ll tell you about Peter, love. His last weeks are ours, though.',
    temperament: 'Warm, dry humour. Enjoys two or three neighbourly exchanges. Grows brisk when someone keeps probing grief.'
  },
  Leon: {
    work: 'I repair buses on the early shift. I started as an apprentice at seventeen. First job I ever finished alone was a heater that only failed when the bus turned left.',
    roots: 'Coventry, in a terrace behind the depot. My older brother used to bring broken radios home and dare me to get a tune out of them.',
    family: 'My partner Jo works evenings. We leave each other notes by the kettle. My brother Ellis is still close enough to borrow my tools.',
    leisure: 'Five-a-side on Thursdays. I play in goal because I volunteered once and apparently that’s a contract for life.',
    values: 'I like fixing something and seeing it work. Sometimes I rush to a diagnosis because it sounds like the last fault I saw.',
    boundary: 'Jo and I keep our money between us. I’ll leave that there.',
    temperament: 'Plain-spoken, reserved with strangers. Answers a friendly question willingly, then gets impatient sooner than the others.'
  },
  Mae: {
    work: 'I do sound at a little theatre. Most nights the job is getting a whisper all the way to the back row without anybody noticing me.',
    roots: 'I grew up in Leeds. My aunt lent me a tape recorder when I was nine. I spent a fortnight interviewing everyone on our landing.',
    family: 'I share a flat with my cousin Nina. She cooks when I’m on matinees and I take her little boy to the library on Saturdays.',
    leisure: 'I collect sounds on my walks. My favourite is a loose drain cover near our flat. Two buses crossing it make a surprisingly good drum fill.',
    values: 'I enjoy changing my mind. Admitting it out loud is harder, especially when I’ve been clever about my first answer.',
    boundary: 'You can ask about me. Nina’s little boy gets to keep his own story.',
    temperament: 'Curious, playful, happy to trade stories longer than Leon. Protective when someone presses about her nephew.'
  },
  Idris: {
    work: 'I run a neighbourhood bakery with my sister Amina. She does the books. I’m the one downstairs at four trying to judge the dough in a cold kitchen.',
    roots: 'I grew up in Newport. Dad baked on Fridays and never wrote a quantity down. It took me years to get his loaf right.',
    family: 'My wife Sal and I have two grown sons. The youngest rings me for recipes and then tells me what he changed.',
    leisure: 'I keep an allotment. Every year I plant too many runner beans and every August the neighbours see me coming.',
    values: 'I hate feeling hurried into giving an answer. I used to mistake whoever spoke first in a meeting for whoever knew most.',
    boundary: 'I’d sooner let my sons speak for themselves about that.',
    temperament: 'Patient, thoughtful, likes a pause. Offers a gentle change of subject before becoming firm about repeated private questions.'
  }
}

const personalTopics = [
  ['work', /\b(job|career|occupation|profession|retired|do for (?:a living|work)|where do you work)\b/i],
  ['roots', /\b(childhood|grew up|grow up|hometown|you from|parents)\b/i],
  ['family', /\b(family|children|kids|married|wife|husband|partner|siblings|brother|sister)\b/i],
  ['leisure', /\b(hobbies|hobby|free time|spare time|for fun|interests)\b/i],
  ['values', /\b(values|important to you|what matters to you|what do you value)\b/i]
]

export function practicePersonal(message, juror, history) {
  if (/\b(Sam|Leah|defendant|witness|evidence|badge|jacket|case|verdict)\b/i.test(message)) return null
  const age = asksJurorAge(message, juror)
  const topic = personalTopics.find(([, pattern]) => pattern.test(message))?.[0]
  if (!age && !topic) return null
  const recent = history.filter(line => line.name === juror.name)
  const lastCase = recent.findLastIndex(line => !line.personal)
  const count = recent.length - lastCase - 1
  const limit = {Ruth: 3, Leon: 2, Mae: 4, Idris: 3}[juror.name]
  if (count >= limit) return {
    Ruth: 'Another time, love. What did you make of Leah’s statement?',
    Leon: 'Look, I’ve answered a few of these. Can we get back to the badge?',
    Mae: 'I could talk all afternoon, but we do owe Sam our attention. Where were we?',
    Idris: 'Let’s leave it there for today. I’d like to hear what you think about the timing.'
  }[juror.name]
  return age ? 'I’m '+juror.age+'.' : backgrounds[juror.name][topic]
}

// Leave one uninterrupted player exchange after a juror cuts in.
export function canInterject(history) {
  const last = history.findLastIndex(line => line.interjection)
  return last < 0 || history.slice(last + 1).filter(line => line.name === 'You').length >= 2
}

export function practiceInterjection(history, speaker, reply) {
  if (!canInterject(history)) return null
  const challenges = [
    [2, /jacket|wearer|face|identif/i, 'The register lists six jackets. What picked Sam out from the other five?'],
    [1, /badge|corridor/i, 'Sam admits going down the corridor. What does the badge add to what we already know?'],
    [3, /minutes|time|counts/i, 'Leah gave an estimate. Would your argument still hold if she was a few minutes out?']
  ]
  for (const [index, topic, text] of challenges) {
    if (index !== speaker && topic.test(reply + " " + (history.at(-1)?.text || "")) && !history.some(line => line.text === text)) {
      return {name: jurors[index].name, text, interjection: true}
    }
  }
  return null
}

export function practiceDoubt(message) {
  const text = message.toLowerCase().replaceAll('’', "'")
  const identityGap = /(?:couldn.t|could not|didn.t|did not|never|unable to) (?:see|identify|recognise).{0,25}(?:face|sam|person)|(?:six|several|other|multiple).{0,30}(?:same jacket|identical jacket|green jacket)/.test(text)
  const accessGap = /badge|corridor|being there/.test(text) && /(?:doesn.t|does not|cannot|can.t|fails to) (?:show|prove|establish|tell).{0,50}(?:took|stole|drawer|theft)/.test(text)
  return identityGap || accessGap
}

export const claimNotes = {
  identification: 'now doubts the identification',
  access: 'now distinguishes corridor access from taking the cash',
  timing: 'now doubts the precise timing'
}
