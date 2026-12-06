import {practiceSmallTalk} from './small-talk.mjs'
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

export const sceneVisual = 'Warm afternoon sunlight coming through two tall windows with wooden Venetian blinds, golden foliage and a classical building outside, sage-green walls, dark wood wainscoting, and a polished wooden jury table with manila folders.'

export const backgrounds = {
  Ruth: {
    appearance: 'Silver-grey hair in a neat high bun, round gold-rimmed glasses, a rust-orange knitted cardigan over a cream blouse, and a brown leather-strap watch on her left wrist.',
    work: 'I retired after thirty years doing alterations. Brides would bring me a photograph and a dress two sizes too small. We generally found a way.',
    roots: 'I grew up over a launderette in Hull. Mum taught me to turn a collar before she trusted me with the till.',
    family: 'My husband Peter died six years ago. My daughter Helen lives nearby. On Sundays my grandson comes round to make pancakes, and I get to wash the ceiling afterwards.',
    leisure: 'I save the Saturday crossword for Sunday breakfast. Peter used to do the down clues and I still leave those till last.',
    recentPast: 'Earlier this week I hemmed a pair of navy trousers for Helen and spent Tuesday afternoon clearing out the pantry.',
    upcoming: 'After jury service finishes I’m taking my grandson to the botanical gardens on Saturday, then Sunday pancakes as usual.',
    values: 'I like being the person people can depend on. The difficult bit was learning to let Helen do the same for me.',
    boundary: 'I’ll tell you about Peter, love. His last weeks are ours, though.',
    temperament: 'Warm, dry humour. Enjoys two or three neighbourly exchanges. Grows brisk when someone keeps probing grief.'
  },
  Leon: {
    appearance: 'Short curly dark hair, a dark indigo denim button-up work shirt over a grey crew-neck T-shirt, and a metal wristwatch on his left wrist.',
    work: 'I repair buses on the early shift. I started as an apprentice at seventeen. First job I ever finished alone was a heater that only failed when the bus turned left.',
    roots: 'Coventry, in a terrace behind the depot. My older brother used to bring broken radios home and dare me to get a tune out of them.',
    family: 'My partner Jo works evenings. We leave each other notes by the kettle. My brother Ellis is still close enough to borrow my tools.',
    leisure: 'Five-a-side on Thursdays. I play in goal because I volunteered once and apparently that’s a contract for life.',
    recentPast: 'Before court this week I spent Monday rebuilding a stubborn alternator on route 14 and finally got my socket set back from Ellis.',
    upcoming: 'I’ve got five-a-side Thursday night, and Jo and I have booked a weekend up in the Peak District next month.',
    values: 'I like fixing something and seeing it work. Sometimes I rush to a diagnosis because it sounds like the last fault I saw.',
    boundary: 'Jo and I keep our money between us. I’ll leave that there.',
    temperament: 'Plain-spoken, reserved with strangers. Answers a friendly question willingly, then gets impatient sooner than the others.'
  },
  Mae: {
    appearance: 'Chin-length dark black bob with soft bangs, small gold hoop earrings, and a warm mustard-yellow button-up collared shirt.',
    work: 'I do sound at a little theatre. Most nights the job is getting a whisper all the way to the back row without anybody noticing me.',
    roots: 'I grew up in Leeds. My aunt lent me a tape recorder when I was nine. I spent a fortnight interviewing everyone on our landing.',
    family: 'I share a flat with my cousin Nina. She cooks when I’m on matinees and I take her little boy to the library on Saturdays.',
    leisure: 'I collect sounds on my walks. My favourite is a loose drain cover near our flat. Two buses crossing it make a surprisingly good drum fill.',
    recentPast: 'Last weekend I rigged the wireless mics for a local touring play and walked through the park recording rain on the bandstand roof.',
    upcoming: 'Once this trial wraps I’m back in the sound booth for tech week on Monday, and taking Nina’s boy to the library on Saturday morning.',
    values: 'I enjoy changing my mind. Admitting it out loud is harder, especially when I’ve been clever about my first answer.',
    boundary: 'You can ask about me. Nina’s little boy gets to keep his own story.',
    temperament: 'Curious, playful, happy to trade stories longer than Leon. Protective when someone presses about her nephew.'
  },
  Idris: {
    appearance: 'Bald with a neatly trimmed salt-and-pepper beard, wearing a dark forest-green textured knit sweater over a light beige collared checked shirt.',
    work: 'I run a neighbourhood bakery with my sister Amina. She does the books. I’m the one downstairs at four trying to judge the dough in a cold kitchen.',
    roots: 'I grew up in Newport. Dad baked on Fridays and never wrote a quantity down. It took me years to get his loaf right.',
    family: 'My wife Sal and I have two grown sons. The youngest rings me for recipes and then tells me what he changed.',
    leisure: 'I keep an allotment. Every year I plant too many runner beans and every August the neighbours see me coming.',
    recentPast: 'Amina covered the four o’clock bake for me this morning so I could make it here on time; yesterday I finally cleared the autumn weeds off the allotment.',
    upcoming: 'Tonight I’m refreshing the sourdough starter for tomorrow’s loaves, and next Sunday Sal and I are having both boys round for dinner.',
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
  if(juror.name==='Mae'){
    const last=history.at(-2)
    if (/\b(?:tape recorder|got you into sound|start(?:ed)? recording)\b/i.test(message)) return backgrounds.Mae.roots
    if (/\b(?:drain cover|recordings|collect sounds)\b/i.test(message)) {
      return last?.text===backgrounds.Mae.leisure
        ? 'The first bus makes it rattle and the second catches it just as it settles. I’ve stood there with my headphones on looking like I’m waiting for a bus I never catch.'
        : backgrounds.Mae.leisure
    }
    if (/\b(?:your earrings|your theatre|your cousin)\b/i.test(message)){
      if (/earrings/i.test(message))return 'Cheers. One of the few perks of working backstage is nobody tells me what to wear. What caught your eye?'
      return /cousin/i.test(message)?backgrounds.Mae.family:backgrounds.Mae.work
    }
    if(last?.name==='Mae' && last.personal && /^(?:really|go on|tell me more|how so)[?!. ]*$/i.test(message.trim())){
      if(last.text===backgrounds.Mae.work)return backgrounds.Mae.roots
      if(last.text===backgrounds.Mae.roots)return backgrounds.Mae.leisure
    }
  }
  const age = asksJurorAge(message, juror)
  const topic = personalTopics.find(([, pattern]) => pattern.test(message))?.[0]
  const reply = age ? 'I’m '+juror.age+'.' : backgrounds[juror.name][topic]
  const bridge = {
    Ruth: 'Shall we give Leah’s statement another look, love?',
    Leon: 'Where were we with that badge entry?',
    Mae: 'Before I lose my thread, what did you make of those jackets?',
    Idris: 'Shall we go back to the timing for a moment?'
  }[juror.name]
  return practiceSmallTalk(message, juror.name, history, reply, bridge)
}

// Leave one uninterrupted player exchange after a juror cuts in.
export function canInterject(history) {
  const last = history.findLastIndex(line => line.interjection)
  return last < 0 || history.slice(last + 1).filter(line => line.name === 'You').length >= 2
}

export function practiceInterjection(history, speaker, reply) {
  if (!canInterject(history)) return null
  const question=history.at(-1)
  const discussion=reply+' '+(question?.text||'')
  // Opening statements introduce the case. Check what was actually debated since then.
  const start=history.findIndex(line=>line.name==='You')
  const recent=history.slice(Math.max(start,history.length-8)).map(line=>line.text).join(' ')+' '+reply
  const challenges = [
    [2, /jacket|wearer|recognis|identif/i, /six|other wearers|matching jackets/i, 'The register lists six jackets. What picked Sam out from the other five?'],
    [1, /badge|corridor/i, /admits?|admitted|own account|fetch.{0,15}phone/i, 'Sam admits going down the corridor. What does the badge add to what we already know?'],
    [3, /minutes|timing|20:50|four minutes/i, /estimat|approximate/i, 'Leah estimated the time afterwards. Would your argument still hold if she was a few minutes out?'],
    [0, /cash|drawer|office/i, /phone/i, 'Sam says the phone was on the shelf. What would distinguish fetching it from taking the cash?']
  ]
  for (const [index, topic, alreadyDiscussed, text] of challenges) {
    if (index!==speaker && topic.test(discussion) && !alreadyDiscussed.test(recent) && !history.some(line=>line.text===text)) {
      return {name:jurors[index].name,text,interjection:true}
    }
  }
  return null
}

// Leon's stated test compares what the two sources independently establish.
export function answersLeon(message, accessConceded) {
  const text=message.toLowerCase().replaceAll('’', "'")
  const sameVisit=/\b(?:both|same visit|same fact|same thing|only (?:puts?|places?|shows?|establishes?)|only on (?:his|the) way there)\b/.test(text)
  const visit=/\b(?:corridor|visit|access|there|went in|entered)\b/.test(text)
  const missingLink=/\b(?:neither|nothing|nobody|no one|no evidence|no link|not|never|doesn't|does not|can't|cannot|didn't|did not|don't|do not)\b.{0,65}\b(?:drawer|cash|theft|took|taking|stole|stealing)\b/.test(text)
  return missingLink && ((sameVisit && visit) || (accessConceded && /\b(?:badge|log|account|corridor|visit|both|neither|there)\b/.test(text)))
}

export function practiceDoubt(message) {
  const text = message.toLowerCase().replaceAll('’', "'")
  const identityGap = /never saw.{0,25}(?:face|sam|person)|(?:couldn.t|could not|didn.t|did not|never|unable to) (?:see|identify|recognise).{0,25}(?:face|sam|person)|(?:six|several|other|multiple).{0,30}(?:same jacket|identical jacket|green jacket)/.test(text)
  const accessGap = /badge|corridor|being there/.test(text) && /(?:doesn.t|does not|cannot|can.t|fails to) (?:show|prove|establish|tell).{0,50}(?:took|stole|drawer|theft)/.test(text)
  const timingGap = /count|half.hour|time window|20:30|21:00/.test(text) && /(?:cannot|can't|doesn't|does not|don't|do not|no way to) (?:tell|show|pinpoint|place|prove|say).{0,45}(?:when|visit|moment|took|taking)/.test(text)
  return [identityGap&&'identification',accessGap&&'access',timingGap&&'timing'].filter(Boolean)
}

export const claimNotes = {
  identification: 'now doubts the identification',
  access: 'accepts that the badge places Sam at the corridor door. Who took the cash is still an open question',
  timing: 'now doubts the precise timing'
}

export const standards=[{'topic': 'identification', 'text': 'I’d reconsider if Leah recognised something that several people there could have been wearing.'}, {'topic': 'access', 'text': 'I’d want to know whether the badge puts Sam at the drawer or only on the way there.'}, {'topic': 'identification', 'text': 'I’d take identification more seriously if Leah described something that singled Sam out among the staff.'}, {'topic': 'timing', 'text': 'Narrow the loss down to the visit and I’d give that timing a lot more weight.'}]
export const consensusQuestion='If three people all believed Leah about the jacket, how many people actually saw it?'

export const attribution='Factual attribution (quote who said, saw, or did what accurately even when your interpretation is biased): Exhibit 01 — Leah Moss saw one person from behind in a green work jacket leave the cash office (never saw their face; she used gender-neutral wording “someone” / “their back” — preserve that uncertainty when referring to the unidentified person Leah saw, saying “their back” or “the wearer”, NOT “his back” or “on him”; she did NOT pick one jacket out of six — the six-jacket count comes only from the separate inventory sheet in Exhibit 03). Exhibit 02 — Badge 014 (Sam Bell) unlocked the cash-office corridor at 20:46:12; there is NO camera at this door and no drawer log. Exhibit 03 — six identical green work jackets were issued to staff this season; Sam signed for one of the six (the register does NOT say he was the only person who signed for a jacket). Exhibit 04 — Sam Bell testified he went down the corridor to fetch his phone from the shelf, found the cash-office door already open, and left. Exhibit 05 — the duty manager counted £600 at 20:30 and found the drawer empty at 21:00. Exhibit 06 — exact order: 20:30 cash count, 20:46 badge entry, about 20:50 (ten to nine — AFTER the 20:46 entry, estimated afterwards by Leah), 21:00 loss discovered. There is no video or CCTV footage.'

export const progressMatchers={
  identification:/\b(leah|jacket|back|face|six|recognis|identif|wearer|behind|uniform)\b/i,
  access:/\b(drawer|corridor|badge|entry|cash office|phone|shelf|touch|took|access|door|reader)\b/i,
  timing:/\b(20:30|20:46|20:50|21:00|count|window|estimat|clock|minute|time|timing|four|half.?hour|interval|theft|visit)\b/i
}

export const discussionQuestions=[
  [
    0,
    "It’s that Leah knew him. Can we read exactly what she says she recognised?"
  ],
  [
    1,
    "It’s the timing that caught my eye. Could we look at what the reader actually recorded?"
  ],
  [
    2,
    "I keep coming back to the jackets. Shall we check how many the register actually accounts for?"
  ],
  [
    4,
    "I can place both counts. What happened between them is harder. Can we look at the times together?"
  ]
]
export const persuasionCues={
  concessions:[
    {fact:/sam (?:was there|went (?:in|down)|entered|had access)|sam.s badge opened/,reply:'I’ll give you something in return. We can put Sam in the corridor. I can’t point to an entry in that log that puts his hand in the drawer.'},
    {fact:/six (?:green )?(?:work )?jackets|leah (?:only saw|never saw|couldn.t see)/,reply:'Then we agree on the limit of the identification. I still give the visit some weight because Sam himself describes it.'}
  ],
  authority:{source:/manager|leah/,reply:'Which part are we trusting them on? The manager counted the money. Leah saw someone leave. Neither account describes seeing cash change hands.'},
  urgency:'I’d like to get home too. Before we call it, can anyone narrow the loss down inside that half hour?',
  unity:'We’re sitting on the same jury. If someone at the other end of the table made that point about the badge, would we hear them out too?'
}

export function coalitionReaction(flippedIndex, newVote, positions) {
  if (newVote !== 'Not guilty') return null
  if (flippedIndex === 1 && positions[0] === 'Guilty') {
    return { name: 'Ruth', text: 'You were the one who cared most about that badge, Leon — if you’re letting it go, that leaves me standing on Leah’s sighting alone.', interjection: true }
  }
  if (flippedIndex === 0 && positions[1] === 'Guilty') {
    return { name: 'Leon', text: 'Hang on, Ruth — without your confidence in Leah’s sighting, my corridor timing doesn’t carry the whole room either.', interjection: true }
  }
  if (flippedIndex === 3 && positions.some((v, i) => i !== 3 && v === 'Guilty')) {
    const holdout = positions[0] === 'Guilty' ? 'Ruth' : 'Leon'
    return { name: holdout, text: 'I hear you, Idris, though a half-hour window still doesn’t explain away Sam being right there at 20:46.', interjection: true }
  }
  return null
}
