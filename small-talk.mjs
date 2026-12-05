// Practice dialogue. Live jurors improvise from their own character notes.
const flirtyLine = /\b(?:flirt(?:ing)?|fancy you|buy you a drink|take you (?:out|on a date)|(?:you(?:’re|'re| are| look)|you look really) (?:very |really |so )?(?:cute|lovely|beautiful|handsome|charming)|(?:love|like) your (?:smile|eyes))\b/i
const youthfulAppearance=/\b(?:young(?:er|ful)?\s+you\s+(?:look|seem)|you\s+(?:look|seem)\s+(?:(?:so|very|really|much|far|years|quite|pretty)\s+)*young(?:er|ful)?|you\s+(?:don.t|do not)\s+look\s+(?:a day over|your age)|(?:never|wouldn.t)\s+have\s+guessed\s+(?:you were|your age))\b/i
const resemblance=/\byou (?:look|sound) (?:just |a (?:bit|lot) )?like\b|\byou remind me of\b/i
const caseEvidenceTerms = /\b(?:evidence|verdict|guilty|exhibit|witness|drawer|cash|timing|identification|alarm|badge|sam|leah|robin|vote|voted|testimony|case|haze|birds?|paper\s+birds?|curtain|passage|wisp|smoke|fire|evacuat\w*|protest|envelope|headset|recording|rehearsal|inspection|prompt\s+corner|warning|alf|jo|sal|sight.?line|costume|rail|draught|bell|theatre|cue|phone|shelf|count|counts|reconciliation|timeline|chronology|20:30|20:46|20:50|21:00|600|manager|mercer|proof|prove|convict|acquit|reasonable\s+doubt|theft|stole|culprit|suspect|corridor|jacket|jackets|doorway|register|reader|sighting|prosecution|defen[cs]e|what\s+happened\s+that\s+night|change\s+your\s+mind|what\s+would\s+convince\s+you)\b/i
export function socialTurn(message, history, name) {
  if (caseEvidenceTerms.test(message)) return false
  if (youthfulAppearance.test(message) || flirtyLine.test(message) || resemblance.test(message) || /\b(?:handsome|good.looking|beautiful|gorgeous|flattering|flirting|hobbies|weekends?|married|your family|your partner|your favourite|your favorite|your hobbies)\b/i.test(message)) return true
  if (/\b(?:what do you do for (?:work|fun|a living)|in your (?:spare|free) time|where (?:did you grow up|are you from)|tell me about yourself|what music|your job|your earrings|your hometown|your childhood|what do you enjoy|how are you|how was your day|what do you like doing|your interests)\b/i.test(message)) return true
  if (/\b(?:cardigan|sweater|jumper|glasses|blouse|overshirt|pancakes|bakery|sourdough|allotment|runner beans|tomatoes|valve radios?|cinema|projectionist|crossword|grandson)\b/i.test(message)) return true
  if (name==='Mae' && /\b(?:your theatre|your recordings|field recording|drain cover|your cousin|your tape recorder)\b/i.test(message)) return true
  const last=history.slice(0,-1).findLast(line=>line.name!=='You' && !line.interjection)
  // Let an ongoing personal exchange continue unless the player takes up deliberation.
  return Boolean(last?.name===name && last.personal)
}

const lines = {
  Ruth: ['That’s sweet of you, love. You’ve made me smile.', 'Careful, I’ll start expecting flowers.', 'Tea, strong enough for the spoon to stand up in. How about you?'],
  Leon: ['Cheers. I’ll take the compliment. Jo would say it’ll go straight to my head.', 'You’ll have me blushing in a minute.', 'Tea. First thing we do at the depot is put the kettle on.'],
  Mae: ['Oh, you’re a charmer. Is that your best line or are you warming up?', 'All right, that got a laugh out of me.', 'Coffee before a matinee. After an evening show I want something I can fall asleep on.'],
  Idris: ['That’s kind. Sal says the flour on my sleeves is part of the appeal.', 'Ha! I’ll tell Sal I’ve still got it.', 'Tea with the first loaf. The best bit of a four o’clock start is having the kitchen to myself.'],
  Priya: ['Well, that’s brightened my morning. Usually people only butter me up when their radio’s broken.', 'Now I’m wondering what you’ve done to your radio.', 'Coffee. My sister can tell how stubborn a repair is by how many mugs are on the bench.'],
  Kit: ['That line would get a laugh at my cinema. A good laugh, I mean.', 'Keep that up and I’ll start saving you the good seat.', 'Coffee at the cinema. If you hear the grinder during a quiet scene, that’s probably me.'],
  Martin: ['Still got it, have I? Wait till you see me dressed for the allotment.', 'There’s a pair of very fetching wellies involved.', 'Tea from a flask. Something about drinking it outdoors makes it taste better.'],
  Arthur: ['Flattery won’t settle an insurance claim, though I’ll accept it in good spirit.', 'Careful—I haven’t blushed since the seventies.', 'Black tea, no sugar. Keeps the mind sharp on a late sitting.'],
  Nadia: ['That’s kind of you—after three night shifts I’ll take any compliment going.', 'Now you’re trying to get me to smile.', 'Strong filter coffee before a shift, peppermint tea once I’m off the ward.']
}

// Short conversational threads for an open-ended invitation to keep talking.
const stories={
  Ruth:['Sunday pancakes are quite an event in our kitchen. My grandson insists on doing the flip himself.', 'Last Sunday he missed the pan. We ate the second one standing up while the first cooled on the hob.'],
  Leon:['Do you ever hear a rattle and spend the whole journey trying to place it? Occupational hazard for me.', 'I’ve ridden past my own stop listening for one. Hard to explain that to the driver when you’re the bloke who fixed his bus.'],
  Mae:['I took my recorder out for birdsong once and came back with twenty minutes of somebody trying to start a scooter.', 'Kept the recording. That little cough before the engine catches is a lovely sound.'],
  Idris:['People say the best bit of baking is the smell. For me it’s the noise a loaf makes when it comes out.', 'A little crackle as the crust cools. You can hear it before anyone turns the radio on.'],
  Priya:['My sister and I have an old radio on the bench at the moment. She lets me find the fault and claims the first choice of station.', 'Last time we got it working halfway through a quiz. We sat there answering questions with the back still off.'],
  Kit:['I sketch cinemas on my days off. The most interesting bit is usually above the entrance, where nobody looks.', 'I once drew a whole row of plaster faces over a doorway. Walked under them every shift for a year before I noticed them.'],
  Martin:['I grow beans. Told myself one row this year, then found a little more room by the fence.', 'Had so many last summer I started leaving bags on doorsteps. Hard habit to break, finding customers.'],
  Arthur:['I restore mechanical pocket watches in my spare room. A tiny hairspring out of true throws the whole day off.', 'Took me three evenings to coax a 1920s Waltham back to life last month—worth every minute.'],
  Nadia:['I play cello in a small quartet on Sundays. Nothing grand, just four of us in a draughty church hall.', 'Half our rehearsals turn into arguing over tempo—not altogether different from a jury room.']
}
export function practiceSmallTalk(message, name, history, personalReply, bridge) {
  const replies = history.filter(line => line.name === name && !line.interjection)
  const run = replies.length - 1 - replies.findLastIndex(line => !line.personal)
  const voice = lines[name]
  let reply = personalReply
  if (!reply && youthfulAppearance.test(message)) {
    reply=name==='Ruth'?'Cheeky thing. I’ll take it, love. My grandson drew me last week and gave me eyebrows clear up to my hairline. I like your version better.':voice[0]
  }
  if (!reply && resemblance.test(message)) reply='Oh really? What is it about me that reminds you of them?'
  if (!reply && (flirtyLine.test(message) || /\b(?:handsome|good.looking|gorgeous)\b/i.test(message))) {
    reply = replies.slice(replies.length - run).some(line => line.text === voice[0]) ? voice[1] : voice[0]
  }
  if (reply && flirtyLine.test(message) && relationshipWith(history,name).attraction>=2) {
    reply={Ruth:'Save me a seat at the next tea break, love.', Mae:'I was hoping you’d come back over here.', Priya:'You know, I rather look forward to these interruptions.', Kit:'You’ve got me looking up every time you start talking.', Martin:'There you go again. I’m starting to look forward to it.'}[name] ?? reply
  }
  if (!reply && /\b(?:tea or coffee|coffee or tea|what.*(?:drink|brew).*like|favourite (?:drink|brew))\b/i.test(message)) reply = voice[2]
  if (!reply && stories[name] && socialTurn(message,history,name)) {
    const thread=stories[name]
    const recent=replies.slice(replies.length-run)
    reply=thread.find(detail=>!recent.some(line=>line.text===detail))
    if (!reply) return bridge
  }
  if (!reply) return null
  const patience = { Leon: 5, Mae: 8, Kit: 8 }[name] ?? 6
  return run === patience && replies.at(-1)?.text===reply ? reply+' '+bridge : reply
}

const asides = {
  Ruth: 'Should the rest of us pull our chairs a little further away, love?',
  Leon: 'I was halfway through a thought. Give me a shout when I can finish it.',
  Mae: 'I put on my good earrings and nobody’s said a word. Typical.',
  Idris: 'I think somebody at this table was waiting for a turn.',
  Priya: 'Hang on. I’ve had my finger on this page for five minutes.',
  Kit: 'I save the good seats for people and somehow you get all the compliments.',
  Martin: 'I wore my best shirt for this. Seems I picked the wrong end of the table.',
  Arthur: 'If the two of you have quite finished, there’s a £4,500 watch still unaccounted for.',
  Nadia: 'Nice to hear someone smiling at this table for a change.'
}

// Give a pair room for two full exchanges and leave space after anyone cuts in.
export function canInterruptBanter(history, name) {
  const turns = history.filter(line => line.name === 'You').slice(-3)
  if (turns.length < 3 || turns.some(line => line.to !== name)) return false
  const recent = history.slice(history.indexOf(turns[0]))
  return !recent.some(line => line.interjection) &&
    recent.filter(line => line.name === name && line.personal).length === 2
}

export function practiceBanterAside(history, jurors, who) {
  const name = jurors[who].name
  if (!canInterruptBanter(history, name)) return
  const turns = history.filter(line => line.name === 'You').slice(-3)
  if (!flirtyLine.test(turns.at(-1).text) || !turns.slice(0,2).some(line => flirtyLine.test(line.text))) return
  // Prefer someone who hasn't yet had a word in this exchange.
  for (let offset = 1; offset < jurors.length; offset++) {
    const other = jurors[(who + offset) % jurors.length].name
    const text = asides[other]
    if (text && !history.some(line => line.text === text)) return {name:other,text,personal:true,interjection:true}
  }
}

// Relationship changes belong to the addressed juror for this sitting.
export function relationshipWith(history, name) {
  let trust=0, attraction=0, strain=0, acknowledged=false
  for (const line of history) {
    if (line.name!==name || line.interjection) continue
    if (line.connection==='repair' && strain>0) {
      strain--
      acknowledged=true
      trust=Math.min(3,trust+1)
    }
    if (line.connection==='warmth' && !strain) trust=Math.min(3,trust+1)
    if (line.connection==='spark' && !strain) attraction=Math.min(3,attraction+1)
    if (line.connection==='friction') {
      strain=Math.min(3,strain+1)
      acknowledged=false
      trust=Math.max(-2,trust-1)
      attraction=Math.max(0,attraction-1)
    }
  }
  return {trust,attraction,strain,acknowledged,receptive:!strain && trust+attraction>=2}
}

export function rapportNote(name, connection) {
  if (connection === 'warmth') return name + ' warms to you a little.'
  if (connection === 'spark') return name + ' catches your eye with an easy smile.'
  if (connection === 'friction') return name + ' stiffens — that crossed a line.'
  if (connection === 'repair') return name + ' eases back; the tension softens.'
  return ''
}

export function rapportState(bond) {
  if (!bond) return null
  if (bond.strain >= 2) return { label: 'Guarded · tense', tone: 'strain' }
  if (bond.strain === 1) return { label: 'Guarded', tone: 'strain' }
  if (bond.receptive && (bond.trust >= 2 || bond.trust + bond.attraction >= 3)) return { label: 'Receptive', tone: 'warm' }
  if (bond.trust >= 1 || bond.attraction >= 1) return { label: 'At ease', tone: 'warm' }
  return null
}

const characterBeats = {
  Ruth: [
    'Ruth adjusts her glasses and considers…',
    'Ruth turns the detail over quietly…',
    'Ruth glances back at her folder…'
  ],
  Leon: [
    'Leon leans forward, testing the link…',
    'Leon checks the timing in his head…',
    'Leon weighs whether the pieces connect…'
  ],
  Mae: [
    'Mae tilts her head, listening closely…',
    'Mae tests the alternative against the record…',
    'Mae taps her pen lightly on the folder…'
  ],
  Idris: [
    'Idris takes a quiet breath before answering…',
    'Idris checks the half-hour window again…',
    'Idris weighs both sides without rushing…'
  ],
  Priya: [
    'Priya traces the sight lines in her head…',
    'Priya checks the wording of the statements…',
    'Priya pauses, testing what each witness could see…'
  ],
  Kit: [
    'Kit leans in, turning the detail over…',
    'Kit glances back at the case folder…',
    'Kit weighs what Robin could have meant…'
  ],
  Martin: [
    'Martin folds his arms and thinks it through…',
    'Martin checks the sequence of events…',
    'Martin pauses before speaking…'
  ]
}

const socialBeats = {
  Ruth: ['Ruth smiles slightly, gathering a thought…', 'Ruth pauses, a memory crossing her face…'],
  Leon: ['Leon relaxes a fraction, thinking it over…', 'Leon glances across the table before answering…'],
  Mae: ['Mae cracks a small smile, thinking back…', 'Mae leans on her elbow, choosing her words…'],
  Idris: ['Idris nods slowly, taking a moment…', 'Idris pauses with a quiet smile…'],
  Priya: ['Priya looks up from her notes with a dry smile…', 'Priya pauses, considering how to put it…'],
  Kit: ['Kit grins, thinking back…', 'Kit shifts in his chair, ready to answer…'],
  Martin: ['Martin gives a low chuckle, thinking it over…', 'Martin leans back a moment before answering…']
}

export function thinkingBeats(name, { pairedDocs = [], docs = [], personal = false, listenerName = null } = {}) {
  if (listenerName) {
    return [
      `${name} turns toward ${listenerName}…`,
      `${listenerName} listens, checking their own notes…`,
      `${name} and ${listenerName} weigh the point across the table…`
    ]
  }
  if (pairedDocs.length === 2 && docs[pairedDocs[0]] && docs[pairedDocs[1]]) {
    const a = docs[pairedDocs[0]][0], b = docs[pairedDocs[1]][0]
    return [
      `${name} lays Exhibit ${a} beside Exhibit ${b}…`,
      `${name} checks how the two records line up…`,
      ...(characterBeats[name] || [`${name} considers the two exhibits…`])
    ]
  }
  if (pairedDocs.length === 1 && docs[pairedDocs[0]]) {
    const a = docs[pairedDocs[0]][0]
    return [
      `${name} turns back to Exhibit ${a}…`,
      `${name} checks the exact wording…`,
      ...(characterBeats[name] || [`${name} pauses before answering…`])
    ]
  }
  if (personal) {
    return socialBeats[name] || [`${name} pauses with a thought…`, `${name} gathers a reply…`]
  }
  return characterBeats[name] || [`${name} considers your point…`, `${name} glances back at the record…`]
}

export function connectionChange(history, name, signal) {
  if (signal==='friction') return signal
  if (signal==='repair') {
    const bond=relationshipWith(history,name)
    if (!bond.strain) return
    const last=history.findLast(line=>line.name===name && !line.interjection)
    if (last?.connection==='repair' && last.personal) {
      const previous=history[history.lastIndexOf(last)-1]
      if (previous?.text?.trim().toLowerCase()===history.at(-1)?.text?.trim().toLowerCase()) return
    }
    return signal
  }
  if (!['warmth','spark','friction'].includes(signal)) return
  const message=history.at(-1)?.text
  const normalise=text=>text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim()
  if (!message || history.slice(0,-1).some(line=>line.to===name && normalise(line.text)===normalise(message))) return
  return signal
}

export function practiceConnection(message, name, reply) {
  if (reply.includes('Shall we') || reply.includes('Where were we') || reply.includes('Before I lose')) return
  if (flirtyLine.test(message) && lines[name].slice(0,2).some(line=>reply.startsWith(line))) {
    return ['Leon','Idris'].includes(name)?'warmth':'spark'
  }
  if (reply===lines[name][2]) return 'warmth'
}

export function practiceCivility(message,bond) {
  const text=message.toLowerCase().replace(/’/g,"'")
  const insult=/\b(?:you(?:'re| are| sound like)(?: just)? (?:an? )?(?:(?:complete|absolute|fucking|bloody) )?(?:idiot|moron|prick|twat|stupid|pathetic|useless)|you (?:idiot|moron|prick|twat)|shut (?:the fuck )?up|fuck (?:you|off))\b/
  const apology=/\b(?:i(?:'m| am) sorry|sorry (?:about|for|i|that|earlier)|^sorry[.! ]*$|i apologis?e|i apologize|i was (?:rude|out of line|unfair)|i shouldn.t have (?:said|called)|that was (?:rude|unfair) of me)\b/
  if (insult.test(text)) return {connection:'friction',reply:bond.strain?'I heard you the first time. Give me a reason I can actually consider.':'Hang on. I’ll hear you out, but give me a chance to finish.'}
  if (bond.strain && apology.test(text) && !/sorry (?:you|if you)|sorry.{0,12}but you/.test(text)) {
    if (bond.acknowledged) return {reply:'I heard your apology. Go on, I’ll listen.'}
    return {connection:'repair',reply:bond.strain===1?'Thanks for saying that. Let’s start again. What did you want me to look at?':'I appreciate that. Let me finish my point this time and we can talk.'}
  }
}
