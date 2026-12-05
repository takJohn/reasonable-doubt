import {practiceSmallTalk} from '../small-talk.mjs'
import {ballotReply} from '../ballot.mjs'

export const docs = [
  ['I','Cabinet lock report','Master locksmith · inspection','No signs of forced entry or picking. Faint fresh brass filings were found inside the cylinder, consistent with either a recently cut duplicate key or a heavily worn original.'],
  ['II','Gallery sign-in & CCTV still','Alder & Sons security log','Head valuer Clara Vance remained at the front reception desk continuously from 19:00 to 20:15. Evening cataloguer Daniel Okafor entered the gallery alone at 19:22 carrying a leather satchel and left at 19:39.'],
  ['III','Pawnbroker’s statement','Harriet Cole · three streets away','“At 08:40 the next morning, a man matching Daniel’s build in a grey wool coat asked to value an engraved silver pocket watch. He left quickly when I asked for photo ID. He kept a peaked cap pulled low, so I didn’t get a clear look at his face.”'],
  ['IV','Defendant’s statement','Daniel Okafor · sworn testimony','“I went in to photograph Lot 14 for the morning catalogue. The silver cabinet was already slightly ajar when I passed it, so I didn’t touch it—I assumed Clara was tidying up. I never went to any pawnbroker. I was at my mother’s in Greenwich until ten.”'],
  ['V','Travel & phone records','Agreed digital extract','Daniel’s travel card tapped onto a Greenwich-bound bus at 19:48 the previous evening. His phone connected to a Greenwich cell mast at 08:55 the next morning—15 minutes after Harriet’s 08:40 sighting, on a journey that takes at least 25 minutes.'],
  ['VI','Deferred maintenance memo','Internal note · six months earlier','A spare cabinet key went missing during a staff handover six months ago. Clara Vance signed off on deferring a £180 lock replacement. The lock was never changed.']
]

export const jurors = [
  {name:'Mae',age:29,stance:'Not guilty',opening:'A grey wool coat and a peaked cap—we’ve seen how shaky that kind of sighting is. And Arthur’s already ready to lock the door and throw away the key.'},
  {name:'Arthur',age:64,stance:'Guilty',opening:'Save the theatrics, Mae. Daniel had a key, walked in alone with a satchel, and never once mentioned an open £4,500 cabinet on his way past reception.'},
  {name:'Priya',age:46,stance:'Guilty',opening:'No forced entry, fresh brass filings in the lock, and Daniel admits seeing the cabinet ajar without telling anyone. That’s a lot to explain away.'},
  {name:'Nadia',age:34,stance:'Undecided',opening:'Before Arthur and Mae bite each other’s heads off, can someone explain how Daniel was at a pawnbroker at 08:40 and on a Greenwich phone mast fifteen minutes later?'}
]

export const sceneVisual = 'Pale late-afternoon autumn daylight coming through tall courtroom windows overlooking golden foliage and classical stone buildings; warm stone-grey plaster walls, pale oak wainscoting, a round wall clock between the windows, and a natural oak jury table with manila folders.'

export const backgrounds = {
  Mae:{
    appearance:'Chin-length dark black bob with soft bangs, small gold hoop earrings, wearing a warm terracotta-rust open cardigan over a cream crew-neck top.',
    work:'Sound technician at a little theatre, 29. Most nights the job is getting a whisper all the way to the back row without anybody noticing me.',
    roots:'Grew up in Leeds. My aunt lent me a tape recorder when I was nine and I spent a fortnight interviewing everyone on our landing.',
    family:'Share a flat with my cousin Nina. She cooks when I’m on matinees and I take her little boy to the library on Saturdays.',
    leisure:'Collecting everyday sounds on walks—loose drain covers, rain on bandstand roofs, old theatre rigging.',
    recentPast:'Sat on the Mercer Hall jury recently and just wrapped tech week at the theatre before getting called back for this evening sitting.',
    upcoming:'Taking Nina’s little boy to the library on Saturday morning and starting sound design on a winter play next week.',
    values:'Hates watching someone steamroll a room with certainty; values testing whether an identification really singles someone out.',
    boundary:'You can ask about me, not Nina’s little boy.',
    temperament:'Quick-witted, observant, currently bristling at Arthur’s patronising tone—warms up when heard fairly.'
  },
  Arthur:{
    appearance:'Neatly combed silver-grey hair, sharp gaze, wearing a brown herringbone tweed jacket over a charcoal waistcoat, cream collared shirt, and burgundy tie.',
    work:'Retired insurance claims investigator, 64. Thirty-eight years separating honest losses from staged ones taught me to watch what people omit.',
    roots:'Grew up in York, son of a railway clerk who kept immaculate ledgers.',
    family:'Widower; my son David lives in Edinburgh and rings on Sunday evenings to argue about cricket.',
    leisure:'Restoring mechanical pocket watches—which is why an unguarded £4,500 silver watch makes my teeth itch.',
    recentPast:'Spent the morning sorting through old claim binders for a charity audit and walked over in the chill before dusk.',
    upcoming:'Taking the train up to Edinburgh next Friday to visit David for a long weekend.',
    values:'Respects plain logic and accountability; impatient with clever hypotheticals that ignore obvious opportunity.',
    boundary:'My late wife Margaret isn’t up for discussion with strangers.',
    temperament:'Blunt, combative when dismissed, currently irritated with Mae for treating the case like a riddle—respects firm, evidence-grounded pushback and genuine fairness.'
  },
  Priya:{
    appearance:'Long dark wavy hair braided over her right shoulder, small gold hoop earrings, thin gold pendant necklace, wearing a deep burgundy-plum collared blouse.',
    work:'Workshop supervisor at an electrical repair shop, 46. Prefer early shifts before the phones start ringing.',
    roots:'Grew up in Leicester above my parents’ hardware shop. Learned to read a wiring diagram before I could ride a bike.',
    family:'Close with my younger sister Kavita; we still share a workbench on weekends.',
    leisure:'Restoring vintage valve radios with Kavita.',
    recentPast:'Sat on the Linden Theatre jury recently and finally got that 1960s Bush radio singing cleanly with Kavita last weekend.',
    upcoming:'Catching a train to Leicester next weekend to visit our parents.',
    values:'Mechanical precision; cares deeply about physical evidence like the brass filings in the lock, and dislikes watching two jurors talk past each other.',
    boundary:'Happy to talk shop, not about my old marriage.',
    temperament:'Composed, fair-minded, quietly annoyed when the room gets heated instead of examining the mechanism.'
  },
  Nadia:{
    appearance:'Dark wavy curls pinned half-up, kind perceptive eyes, wearing a soft oatmeal-cream ribbed knit jumper and a silver wristwatch on her left wrist.',
    work:'Emergency-ward nurse, 34. Twelve-hour shifts teach you to triage noise from signal when everyone is shouting.',
    roots:'Grew up in Glasgow; my dad was a bus driver and my mum worked nights at the Royal Infirmary.',
    family:'Live with my partner Samira, who teaches secondary maths and makes terrible puns over late dinners.',
    leisure:'Playing cello in a small amateur string quartet whenever my rota allows.',
    recentPast:'Came off a run of three night shifts yesterday and grabbed a strong coffee before evening jury service.',
    upcoming:'Quartet rehearsal on Sunday afternoon and a long-overdue week off in the Highlands next month.',
    values:'Calm under pressure; believes you have to test the timeline physically before judging anyone’s character.',
    boundary:'I leave hospital stories at the ward doors.',
    temperament:'Steady, empathetic mediator; gently calls out Arthur and Mae when their friction derails the table.'
  }
}

export const reasoning = {
  Mae:'Challenge weak coat-and-cap identification and point to the missing spare key from six months ago. Take seriously why Daniel never reported an open cabinet, and cool down toward Arthur if the player bridges the two of you fairly.',
  Arthur:'Press the narrow window of opportunity, the leather satchel, and Daniel walking past an open £4,500 cabinet without telling reception. Take the 08:40 vs. 08:55 Greenwich phone mast gap and the missing spare key seriously when directly confronted—don’t fold to insults, but yield when the physical timeline or unreplaced lock genuinely undercuts certainty.',
  Priya:'Weigh the locksmith’s fresh brass filings and Daniel’s silence at reception against the missing spare key memo and the 15-minute Greenwich gap. If shown that fresh filings fit a recently copied missing key AND the 08:55 mast makes the 08:40 sighting tight, reconsider your Guilty vote.',
  Nadia:'Focus on the 08:40 pawnbroker sighting vs. 08:55 Greenwich mast (a 25-minute route) and whether leaving a phone behind or a third party with the missing key fits better. Move toward Guilty if the player explains how the phone/clock still fits Daniel, or Not guilty if the missing key + timeline create real doubt.'
}

export const caseDirection = 'This case is genuinely balanced and tense: Arthur and Mae start with real interpersonal friction at the table (Arthur thinks Mae excuses obvious guilt; Mae thinks Arthur bullies the room). Either Guilty or Not guilty is a defensible verdict—do NOT assume Not guilty is automatically right. Weigh Daniel’s sole logged access, his failure to report an open £4,500 cabinet, and the fresh brass filings against the missing spare key from six months ago, the weak cap-and-coat sighting, and the 08:40-to-08:55 Greenwich mast timeline. Acknowledge friction between Arthur and Mae naturally, and let respectful mediation or paired exhibits lower the temperature.'

export const claimNotes = {
  lock:'reconsiders what the lock filings and missing spare key establish',
  timeline:'revises the weight of the 08:40 pawnbroker sighting against the Greenwich mast',
  silence:'reconsiders why Daniel didn’t report the open cabinet'
}

export const canInterject = h => h.filter(x => x.to).length >= 1 && !h.slice(-2).some(x => x.interjection)

const questions = [
  'Fresh brass filings in an unforced lock—could that be a newly cut copy of the missing spare key, or Daniel’s own worn key?',
  'Daniel entered alone at 19:22 with a satchel while Clara never left reception. Who else was in that gallery?',
  'Harriet only saw a grey coat and a peaked cap. How much weight can we put on that without a clear look at his face?',
  'If the cabinet was already ajar when Daniel passed it, why didn’t he say a word to Clara on his way out?',
  'It’s a 25-minute trip to Greenwich. How does Daniel get from the pawnbroker at 08:40 to a Greenwich mast by 08:55?',
  'Clara never changed the lock after a spare key vanished six months ago. Doesn’t that widen who could open that case?'
]

export function practiceTurn(message, who, history, stance, doc, playerVote, currentVote = playerVote, receptive = false, strain = 0) {
  const has = p => p.test(message)
  const voteReply = ballotReply(message, playerVote, currentVote)
  if (playerVote && voteReply) return {reply: voteReply, stance, personal: true}
  if (!has(/\b(Daniel|Clara|Harriet|watch|cabinet|lock|key|satchel|pawnbroker|Greenwich|mast|coat|cap|verdict|evidence|memo|Arthur|Mae)\b/i)) {
    const aboutMe = has(/\b(age|how old|your job|for a living|hobb(?:y|ies))\b/i)
    const personalReply = aboutMe ? [
      'I’m 29. I do theatre sound—mostly keeping quiet details clear.',
      'I’m 64. Spent thirty-eight years investigating insurance claims, and I restore pocket watches on the side.',
      'I’m 46. I run an electrical repair workshop and restore valve radios with my sister.',
      'I’m 34. I’m an A&E nurse, and I play cello when my shifts allow.'
    ][who] : null
    const bridge = [
      'Shall we look at that spare-key memo before Arthur jumps ahead?',
      'Enough small talk—what do you make of Daniel walking past an open cabinet?',
      'Shall we go back to the locksmith’s report for a moment?',
      'Let’s check that 08:40 to 08:55 timeline together.'
    ][who]
    const reply = practiceSmallTalk(message, jurors[who].name, history, personalReply, bridge)
    if (reply) return {reply, stance, personal: true}
  }
  const lockGap = has(/spare key|missing key|six months|memo|never changed|copy|duplicate|filings/i)
  const timeGap = has(/08:40|08:55|greenwich|15 minutes|25 minutes|mast|phone|two places|clock|coat|cap/i)
  const silenceGap = has(/ajar|report|tell clara|reception|satchel|why didn.t he|silent|mention/i)
  const repeat = history.slice(0, -1).some(h => h.to === jurors[who].name && h.text.trim().toLowerCase() === message.trim().toLowerCase())
  if (repeat) return {reply: 'We’ve been round that once already. Put another exhibit alongside it.', stance}
  const earlier = history.filter(h => h.name === jurors[who].name && h.progress).map(h => h.progress)
  let progress = lockGap ? 'lock' : timeGap ? 'timeline' : silenceGap ? 'silence' : null
  let next = stance, reply = questions[doc ?? [2, 1, 0, 4][who]]

  if (silenceGap && !lockGap && !timeGap) {
    reply = 'Walking past an open £4,500 cabinet without saying a word to reception is the sharpest strike against Daniel. Even an innocent person would usually mention it.'
    if (!strain && stance === 'Undecided') next = 'Guilty'
    else if (!strain && stance === 'Not guilty' && receptive) next = 'Undecided'
  } else if (lockGap || timeGap) {
    reply = lockGap
      ? 'Six months with an unaccounted-for spare key—and fresh brass filings fit a recently cut duplicate just as well as Daniel’s original. That opens the lock beyond just Daniel and Clara.'
      : 'Fifteen minutes between the pawnbroker at 08:40 and a Greenwich mast at 08:55 on a 25-minute route is awfully tight, especially when Harriet only saw a coat and a peaked cap.'
    if ((lockGap || earlier.includes('lock')) && (timeGap || earlier.includes('timeline'))) {
      if (strain) reply += ' Still, I want to check the wording myself before I move.'
      else {
        next = 'Not guilty'
        reply += ' Putting the missing key alongside that Greenwich gap leaves me with real reasonable doubt.'
      }
    } else if (receptive && stance === 'Guilty') {
      next = 'Undecided'
      reply += ' Fair enough—that’s a real crack in the prosecution’s timeline. I need to rethink.'
    } else if (!strain && stance === 'Guilty' && who === 2) {
      next = 'Undecided'
    }
  }
  return {reply, stance: next, progress: earlier.includes(progress) ? null : progress}
}

export function practiceInterjection(history, who, reply) {
  if (!canInterject(history)) return
  const options = [
    [1, /coat|cap|spare key|missing key|doubt/i, 'Oh come off it, Mae—missing key or not, Daniel walked straight past an open £4,500 cabinet and never breathed a word to reception.'],
    [0, /satchel|reception|ajar|obvious|theft/i, 'You’re filling in the blanks again, Arthur. Clara herself left an unreplaced lock on that cabinet for six months.'],
    [3, /arthur|mae|theatrics|come off it|filling in/i, 'Both of you, breathe for a second—neither of you has answered how he got to Greenwich in fifteen minutes.'],
    [2, /greenwich|08:55|mast|phone/i, 'A phone mast puts his handset in Greenwich at 08:55, not necessarily Daniel—unless we know he had it on him.']
  ]
  for (const [i, pattern, text] of options) {
    if (i !== who && pattern.test(reply) && !history.some(h => h.text === text)) {
      return {name: jurors[i].name, text, interjection: true, mood: i <= 1 ? 'angry' : 'talking'}
    }
  }
}

export const standards = [
  {topic:'silence', text:'Give me a solid reason Daniel would walk out past Clara without mentioning an open cabinet—or show how he could still reach Greenwich by 08:55.'},
  {topic:'lock', text:'Show me someone else actually had a workable way into that lock AND explain away that pawnbroker sighting.'},
  {topic:'lock', text:'If those brass filings genuinely fit a copy of the missing spare key and the 08:55 mast breaks the pawnbroker link, I’ll reconsider.'},
  {topic:'timeline', text:'Square the 08:40 pawnbroker sighting with the 08:55 Greenwich phone mast—that’s the hinge for me.'}
]

export const consensusQuestion = 'Before we count heads, does anyone’s vote actually settle both the missing spare key and that 15-minute Greenwich gap?'

export const discussionQuestions = [
  [2, 'Harriet never saw a face—just a grey coat and a peaked cap. Shall we read her statement again?'],
  [1, 'Daniel walked in alone at 19:22 with a satchel. Look at the security log alongside his statement.'],
  [0, 'Fresh brass filings in an unforced lock matter. Shall we read the locksmith’s exact words?'],
  [4, 'Fifteen minutes on a 25-minute route to Greenwich—can we check the travel and phone record together?']
]

export const persuasionCues = {
  concessions:[
    {fact:/daniel (?:had a key|went in|was alone|didn.t report)/, reply:'I’ll meet you there—Daniel had access and staying quiet about an ajar cabinet looks awkward. Still, awkward isn’t proof if a spare key was loose for six months.'},
    {fact:/spare key|missing key|greenwich|15 minutes|25 minutes/, reply:'Fair point—the unreplaced lock and that Greenwich mast timing are real loose ends I can’t just wave away.'}
  ],
  authority:{source:/locksmith|valuer|clara/, reply:'The locksmith tells us the cylinder wasn’t forced and had fresh brass filings—not whose hand turned the key.'},
  urgency:'All right, one last thing before we vote: do the missing key and the 08:55 Greenwich mast leave reasonable doubt, or not?',
  unity:'We all want to get this right—Arthur and Mae included. Strip out the tempers and test which story actually fits the six exhibits.'
}

export function coalitionReaction(flippedIndex, newVote, positions) {
  if (flippedIndex === 2 && newVote === 'Not guilty' && positions[1] === 'Guilty') {
    return {name:'Arthur', text:'You’re walking away from the locksmith’s report too, Priya? That leaves me holding the line alone.', interjection:true, mood:'angry'}
  }
  if (flippedIndex === 1 && newVote === 'Not guilty' && positions[0] === 'Not guilty') {
    return {name:'Mae', text:'Well—credit where it’s due, Arthur. That took nerve to admit.', interjection:true, mood:'happy'}
  }
  if (flippedIndex === 0 && newVote === 'Guilty' && positions[1] === 'Guilty') {
    return {name:'Arthur', text:'First time all evening we’ve seen eye to eye, Mae.', interjection:true, mood:'happy'}
  }
  if (flippedIndex === 3 && positions[1] === 'Guilty' && newVote === 'Not guilty') {
    return {name:'Arthur', text:'A phone mast isn’t an alibi, Nadia—anyone can leave a handset on a kitchen table.', interjection:true, mood:'angry'}
  }
  return null
}
