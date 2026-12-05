import {practiceSmallTalk} from '../small-talk.mjs'
import {ballotReply} from '../ballot.mjs'
export const docs = [
  ['A','At the prompt corner','Jo Finch · stage manager, sworn testimony','I stood beside Robin. A white cloud rolled across the stage on cue. I said, “Only haze.” Robin looked straight at me, then towards the curtain and raised the alarm. From where I stood, I could see the stage. The folded curtain blocked my view of the passage behind it.'],
  ['B','Before the house opened','Group message · complete exchange','17:12, Robin: “They want a quiet last night. I’ll give them an ending they remember.” Sal: “The paper birds?” Robin: “Wait and see.” The group had organised a protest against the closure. Nobody mentions an alarm in the thread.'],
  ['C','Behind the curtain','Alf Ward · dresser, interview','When the bell rang I was in the passage. There was a grey wisp above the costume rail. I remember it because I lifted a white shirt off the rail to see it better. A draught brought the wisp towards me. I couldn’t tell where it started. I couldn’t see Robin.'],
  ['D','The cue recording','Headset recording · agreed transcript','20:46:10, effects operator: “Haze running.” 20:46:17, Jo: “Only haze.” 20:46:21, alarm bell. The microphone was clipped to Jo. There is no picture. Robin agrees she heard Jo.'],
  ['E','The empty theatre','Incident report · inspection after evacuation','No fire or heat damage was found. During a later rehearsal of the cue, stage haze reached the passage when the curtain was folded back. The inspector did not establish the exact position of the curtain on closing night.'],
  ['F','Paper wings','Robin Shaw · defendant’s testimony and agreed exhibit','“Jo meant the cloud on stage. I saw something darker behind the curtain. I thought the cloth was catching. The ending in my message was for the curtain call. We were going to throw paper birds.” An envelope containing folded birds and marked “curtain call” was recovered from Robin’s bag. Nobody disputes it belonged to Robin.']
]
export const jurors=[
  {name:'Ruth',age:67,stance:'Guilty',opening:'Four seconds between “only haze” and the bell. Robin even looked Jo in the eye. That bothers me.'},
  {name:'Priya',age:46,stance:'Undecided',opening:'I want to place everyone in that room. Two people can stand shoulder to shoulder and still be looking at different things.'},
  {name:'Kit',age:25,stance:'Not guilty',opening:'Someone had actually folded all those birds. That sounds like a curtain-call protest to me. Why spoil your own ending?'},
  {name:'Martin',age:60,stance:'Guilty',opening:'Robin promised a memorable ending and the audience got one. Add the warning from Jo and it’s quite a coincidence.'}
]
export const sceneVisual = 'Overcast rainy day outside tall rain-streaked windows overlooking a misty classical dome and city rooftops; coats hanging on wooden hooks to the left, a potted plant on a cabinet to the right, and a wooden jury table with manila folders.'

export const backgrounds={
  Ruth:{
    appearance:'Silver-grey hair in a neat high bun, round gold-rimmed glasses, a deep plum-burgundy knitted cardigan over a cream top, and a brown leather-strap watch on her left wrist.',
    work:'Retired after thirty years doing alterations. Brides would bring me a photograph and a dress two sizes too small, and we generally found a way.',
    roots:'Grew up over a launderette in Hull. Mum taught me to turn a collar before she trusted me with the till.',
    family:'My husband Peter died six years ago. My daughter Helen lives nearby. On Sundays my grandson comes round to make pancakes.',
    leisure:'Saturday crossword saved for Sunday breakfast, leaving the down clues till last the way Peter used to.',
    recentPast:'Sat on the Mercer Hall jury recently and spent yesterday evening mending a coat lining while the rain hammered the glass.',
    upcoming:'Taking my grandson to the botanical gardens this Saturday and making Sunday pancakes as usual.',
    values:'I like being the person people can depend on. The difficult bit was learning to let Helen do the same for me.',
    boundary:'I’ll tell you about Peter, love. His last weeks are ours, though.',
    temperament:'Warm, dry humour; enjoys neighbourly chat, grows brisk when someone probes grief.'
  },
  Priya:{
    appearance:'Long dark wavy hair braided over her right shoulder, small gold hoop earrings, a thin gold pendant necklace, a gold bangle and gold rings, wearing a deep teal collared blouse.',
    work:'Workshop supervisor at an electrical repair shop, 46. I prefer the early shifts before the phones start ringing.',
    roots:'Grew up in Leicester above my parents’ hardware shop. Learned to read a wiring diagram before I could ride a bike.',
    family:'Close with my younger sister Kavita; we live ten minutes apart and still share a workbench on weekends.',
    leisure:'Restoring vintage valve radios with Kavita—she claims first choice of station once we get a signal.',
    recentPast:'Before court this morning I left a 1960s Bush radio half-open on the bench waiting for a replacement capacitor.',
    upcoming:'Meeting Kavita on Saturday to finish the radio repair and catching a train to Leicester to visit our parents next weekend.',
    values:'Careful with details; cautious about reading certainty into a signature or a single account.',
    boundary:'I’m happy to talk shop, not about my old marriage.',
    temperament:'Composed, observant, dryly witty; appreciates precision and patience.'
  },
  Kit:{
    appearance:'Tousled curly ginger-auburn hair, light freckles across the cheeks and nose, wearing a chunky mustard-gold cable-knit sweater.',
    work:'Cinema projectionist at an independent two-screen picture house, 25. Half the job is checking prints and keeping the booth cool.',
    roots:'Grew up in Bristol near the harbour. Used to sneak into afternoon matinees with a sketchbook.',
    family:'Share a cramped flat with two mates from film school; my mum still sends me cuttings from the Bristol paper.',
    leisure:'Sketching old cinema fronts and rooflines on days off—the best details are always above the entrance where nobody looks.',
    recentPast:'Ran a late-night 35mm double bill on Tuesday and spent yesterday morning sketching the wet stonework outside the court.',
    upcoming:'Covering the Friday night classic screening once jury duty wraps, then heading to Bristol for my mum’s birthday next month.',
    values:'Sympathetic to honest mistakes made in a rush, though sometimes too quick to give people the benefit of the doubt.',
    boundary:'My flatmates’ dramas are theirs to tell, not mine.',
    temperament:'Curious, expressive, easygoing; warms up quickly when someone takes an interest in craft.'
  },
  Martin:{
    appearance:'Wavy salt-and-pepper hair, neatly trimmed grey beard, wearing an olive-green collared overshirt over a cream button-up shirt, a gold wedding band on his left ring finger, and a dark-strap watch on his left wrist.',
    work:'Retired market trader, 60. Ran a fruit-and-veg stall for thirty-five years and still wake up at five out of habit.',
    roots:'Born and raised in South London, two streets back from the old market square.',
    family:'Married to Brenda for thirty-two years; our daughter Claire moved to Brighton last spring.',
    leisure:'Growing runner beans and tomatoes on an allotment—always plant a row too many and end up leaving bags on neighbours’ doorsteps.',
    recentPast:'Staked down the bean canes against this rain before catching the bus here; Brenda packed me a thermos of tea for the morning.',
    upcoming:'Driving down to Brighton on Sunday to help Claire put up bookshelves, then digging over the winter beds next week.',
    values:'Protective of customers and bystanders; slow to excuse anyone who brushes past a clear warning.',
    boundary:'Brenda’s health is between us—I’ll keep that private.',
    temperament:'Blunt, grounded, dryly humorous once he trusts you; respects straight talk over cleverness.'
  }
}
export const reasoning={
  Ruth:'Take seriously that Robin heard Jo. Weigh what Jo could actually see, and whether the warning covered the passage.',
  Priya:'Compare sight lines, the time of the sighting and the limitations of the later test. A wisp need not have been a fire.',
  Kit:'Paper birds support a real alternative reading of the message. Consider whether a second protest was still possible and the significance of acknowledging Jo.',
  Martin:'Test the combination of apparent motive and the warning against independent testimony. Do not count the recording as a second eyewitness.'
}
export const caseDirection='Robin Shaw is a woman and uses she/her pronouns. The fictional charge requires Robin to have known the alarm was false at the time. An honest mistake does not satisfy it. Weigh motive, what was visible and the scope of the warning. No fire was found. The source of the wisp and Robin’s belief are unresolved. There is no hidden solution.'
export const attribution='Factual attribution (quote who said, saw, or did what accurately even when your interpretation is biased): Exhibit A — Jo Finch (stage manager) stood right beside Robin at the prompt corner (do NOT say nobody stood beside Robin — what differed was their sight line, because the folded curtain blocked Jo’s view of the passage while she saw white haze on stage and said “Only haze”; Jo alone supplies the sequence of glances “Robin looked straight at me, then towards the curtain”). Exhibit B — Robin Shaw sent the 17:12 group message (“They want a quiet last night. I’ll give them an ending they remember.”) and Sal replied “The paper birds?”; nobody mentioned an alarm (note: “quiet” is what “they”/management wanted — Robin promised an ending they’d remember, NOT a quieter ending). Exhibit C — Alf Ward (dresser) was in the passage when the bell rang, saw a grey wisp above the costume rail carried by a draught, and could NOT see Robin. Exhibit D — the headset recording was clipped to Jo (audio ONLY, NO video/picture): 20:46:10 effects operator “Haze running”, 20:46:17 Jo says “Only haze” (the warning), 20:46:21 alarm bell sounds (four seconds later — refer to when Robin raised the alarm as “when Robin rang the bell” or 20:46:21, NOT 20:46:17); Robin agrees she heard Jo. Exhibit E — post-evacuation inspection found no fire/heat damage; a later rehearsal showed haze could reach the passage when the curtain was folded back, without establishing its closing-night position. Exhibit F — Robin testified she saw something darker behind the curtain and meant the paper birds for the curtain call (she does NOT describe the sequence of glances — only Jo’s testimony gives that); an envelope of folded paper birds marked “curtain call” was recovered from Robin’s bag (no exact count of birds is given in the record).'
export const claimNotes={viewpoint:'reconsiders what the passage sighting can establish',motive:'revises the weight of the protest message',warning:'reconsiders what Jo’s warning establishes'}
export const progressMatchers={
  viewpoint:/\b(alf|passage|wisp|curtain|sight.?line|visible|behind|rail|draught|smoke|see|view|costume)\b/i,
  motive:/\b(bird|paper|message|ending|protest|envelope|curtain call|sal|17:12|motive|plan|remember)\b/i,
  warning:/\b(jo\b|only haze|warn|four second|headset|prompt corner|blocked|assurance|stage)\b/i
}
export const canInterject=h=>h.filter(x=>x.to).length>=2&&!h.slice(-3).some(x=>x.interjection)
const questions=[
  'Jo saw Robin look right at them. How far did Jo’s own view extend?',
  'What do you think Robin meant by an ending they’d remember?',
  'Alf saw a wisp. What can we infer about what Robin saw?',
  'What does the recording add to what Robin already admits?',
  'Could the inspection tell us what it looked like before the evacuation?',
  'How much weight do the paper birds give Robin’s account?'
]
export function practiceTurn(message,who,history,stance,doc,playerVote,currentVote=playerVote,receptive=false,strain=0){
  const has=pattern=>pattern.test(message)
  const voteReply=ballotReply(message,playerVote,currentVote)
  if(playerVote && voteReply)return {reply:voteReply,stance,personal:true}
  if(!has(/\b(Robin|Jo|Alf|haze|alarm|verdict|evidence|witness|protest|curtain)\b/i)){
    const aboutMe=has(/\b(age|how old|your job|for a living|hobb(?:y|ies))\b/i)
    const personalReply=aboutMe ? ['I’m 67. I used to do alterations. I still like a good crossword.','I’m 46. I run a workshop. My sister and I restore radios.','I’m 25. I work in a cinema projection booth.','I’m 60. I used to run a market stall. These days I grow beans.'][who] : null
    const bridge=['Where did we get to with Jo’s warning, love?', 'Shall we work out who could see the passage?', 'Now, where were we with those paper birds?', 'Shall we take another look at that message?'][who]
    const reply=practiceSmallTalk(message,jurors[who].name,history,personalReply,bridge)
    if(reply)return {reply,stance,personal:true}
  }
  const sight=has(/alf|dresser|wisp|sight.?line|blocked.*view|couldn.t see|grey smoke/i)
  const motive=has(/paper|birds|curtain call/i)&&has(/message|protest|plan|ending|instead|alternative|explain|meant/i)
  const limited=has(/warn|jo\b|only haze/i)&&has(/block|couldn.t see|passage|only.*stage|different/i)
  const accusation=has(/warn|heard jo|only haze/i)&&has(/promis|threat|planned.*alarm|deliberate.*protest/i)&&!limited
  const repeat=history.slice(0,-1).some(h=>h.to===jurors[who].name && h.text.trim().toLowerCase()===message.trim().toLowerCase())
  if(repeat)return {reply:'I remember you making that point. Which other part of the record would test it?',stance}
  const earlier=history.filter(h=>h.name===jurors[who].name&&h.progress).map(h=>h.progress)
  let progress=limited?'warning':sight?'viewpoint':motive?'motive':null
  let next=stance,reply=questions[doc??[0,2,5,1][who]]
  if(accusation){
    reply='The message sounds different alongside that warning. Robin heard Jo and went ahead anyway. What still gives me pause is Alf seeing something in the passage.'
    if(strain)reply+=' I want to read the exchange for myself before I change my vote.'
    else if(stance==='Not guilty')next='Undecided'
    else if(stance==='Undecided')next='Guilty'
  }else if(progress){
    reply={
      warning:'Jo could tell Robin what was happening on stage. With the curtain in the way, Jo couldn’t give the same assurance about the passage.',
      viewpoint:'Alf gives us a second person who saw something there. That matters even if it turns out both people saw stage haze.',
      motive:'Someone had folded those birds and labelled the envelope. That gives “an ending they remember” a meaning I can actually check.'
    }[progress]
    if((limited||earlier.includes('warning'))&&(sight||earlier.includes('viewpoint'))){
      next='Not guilty'
      reply+=' I can believe Robin heard the warning and still thought something was wrong behind the curtain.'
    }else if(receptive && stance==='Undecided' && limited && /behind|blocked|couldn.t see|different/i.test(message)){
      next='Not guilty'
      reply+=' That explains the part I was stuck on. Hearing Jo still leaves room for an honest mistake.'
    }else if(strain)reply+=' I’d like to check that against the rest of the testimony before I move.'
    else if(stance==='Guilty')next='Undecided'
  }
  return {reply,stance:next,progress:earlier.includes(progress)?null:progress}
}
export function practiceInterjection(history,who,reply){
  if(!canInterject(history))return
  const options=[
    [1,/passage|stage haze/i,'The later test got haze into that passage. We still don’t know how far back the curtain was folded on the night.'],
    [3,/birds|envelope/i,'I grant the birds were real. Could someone bring them and still decide to interrupt the show?'],
    [2,/warn|recording/i,'The microphone was on Jo. It tells us what Jo said, but Alf was the one standing behind the curtain.']
  ]
  for(const [i,pattern,text] of options)if(i!==who&&pattern.test(reply)&&!history.some(h=>h.text===text))return {name:jurors[i].name,text,interjection:true}
}

export const standards=[{'topic': 'warning', 'text': 'I’d reconsider if Jo could see the stage but couldn’t see the bit Robin was worried about.'}, {'topic': 'viewpoint', 'text': 'Give me someone else’s view of that passage at the time of the bell. Then I can weigh Robin’s account.'}, {'topic': 'motive', 'text': 'If the message pointed specifically to the alarm, I’d give the protest theory a lot more weight.'}, {'topic': 'motive', 'text': 'I’d want something from before the alarm that gave Robin’s message another plausible meaning.'}]
export const consensusQuestion='How many separate observations have we got if everyone is relying on Jo saying “only haze”?'

export const discussionQuestions=[
  [
    0,
    "It’s Robin looking at Jo that sticks with me. Can we read where Jo was looking?"
  ],
  [
    2,
    "I want to stand where Alf stood for a moment. Can we check what he could actually see?"
  ],
  [
    5,
    "Somebody went to the trouble of folding those birds. Shall we look at what was in the envelope?"
  ],
  [
    1,
    "The promise about the ending bothers me. Can we read the message before and after it together?"
  ]
]
export const persuasionCues={
  concessions:[
    {fact:/robin (?:heard jo|heard the warning|raised the alarm)|she heard jo/,reply:'I can meet you there. Hearing Jo is settled. Whether Jo could see the passage Robin was looking at is another question.'},
    {fact:/alf saw (?:a |the )?(?:grey )?wisp|there (?:was|really was) a wisp/,reply:'Alf does give Robin’s account some support. I’ll grant that even though Alf couldn’t tell where the wisp came from.'}
  ],
  authority:{source:/inspector|inspection/,reply:'The inspector could reproduce the haze later. Did anyone establish that the curtain was folded back the same distance on closing night?'},
  urgency:'All right, one last question before we vote. What could Robin see from the prompt corner in those four seconds?',
  unity:'I like that we can talk easily. But say Martin and Kit traded seats and made each other’s arguments. Which point about Robin would still hold up?'
}

export function coalitionReaction(flippedIndex, newVote, positions) {
  if (newVote !== 'Not guilty') return null
  if (flippedIndex === 0 && positions[3] === 'Guilty') {
    return { name: 'Martin', text: 'You’re moving already, Ruth? Four seconds after “only haze” still feels awfully quick to me.', interjection: true }
  }
  if (flippedIndex === 3 && positions[0] === 'Guilty') {
    return { name: 'Ruth', text: 'If you’re softening on that message, Martin, I’d better look again at what Jo could actually see past that curtain.', interjection: true }
  }
  if (flippedIndex === 1 && positions.some((v, i) => i !== 1 && v === 'Guilty')) {
    const holdout = positions[3] === 'Guilty' ? 'Martin' : 'Ruth'
    return { name: holdout, text: 'Careful, Priya — Alf seeing a wisp doesn’t settle whether Robin knew it was only stage haze.', interjection: true }
  }
  return null
}
