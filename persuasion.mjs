// A public commitment belongs to this juror and this sitting.
export function asksForStandard(message) {
  return /\bwhat (?:evidence |exactly )?(?:would|could|might) (?:make you (?:change your (?:mind|vote)|reconsider)|change your (?:mind|vote)|convince you|persuade you)|\bwhat would (?:you need|it take) (?:to see |to hear )?to (?:reconsider|change your mind)/i.test(message)
}

export function appealsToRoom(message) {
  return /\b(?:most of (?:us|the jury)|the majority|everyone else|the rest of (?:us|the jury))\b/i.test(message) &&
    /\b(?:agree|think|vot\w*|guilty|convinced|side|wrong|right|join)\b/i.test(message)
}

export function roomReply(positions, playerVote, exhibit) {
  const ballots=[...positions,playerVote]
  const count=vote=>ballots.filter(v=>v===vote).length
  const leading=['Guilty','Not guilty'].find(v=>count(v)>ballots.length/2)
  const tally=leading ? count(leading)+' of us lean '+leading.toLowerCase()+'.' : 'Neither verdict has a majority here.'
  return tally+' '+exhibit
}

// A juror invites one shared reading when the player asks about their reasoning.
export function practiceInquiry(message, history, name, question, cited) {
  if (cited != null || history.some(line=>line.name===name && line.requestedDoc===question[0])) return
  if (!/\b(?:which (?:bit|part|detail|piece of evidence) (?:matters|bothers|worries|stands out)|what (?:bothers|worries|matters to|convinced) you|what makes you (?:say|think) that|how (?:did you get|do you see) (?:there|it)|walk me through your (?:thinking|reasoning))\b/i.test(message)) return
  return {doc:question[0],reply:question[1]}
}

// Correct an explicit attribution against this sitting's public record.
export function roomCorrection(history, jurors, positions, who, reply) {
  if (history.slice(-3).some(line=>line.interjection)) return
  const sources=[history.at(-1)?.text || '',reply]
  for (const [i,person] of jurors.entries()) {
    if (i===who) continue
    const last=history.findLast(line=>line.name===person.name && !line.personal && !line.interjection)
    const words=last?.text || person.opening
    for (const sentence of sources.flatMap(text=>text.match(/[^.!?]+[.!?]?/g)??[])) {
      if(sentence.trim().endsWith('?'))continue
      const start=sentence.trim().replace(/^(?:even |but |and )/i,'')
      if (!start.toLowerCase().startsWith(person.name.toLowerCase()+' ')) continue
      const claim=start.slice(person.name.length).trim()
      const ballot=claim.match(/^(?:votes?|voted|is voting|thinks (?:sam|robin|she|he) is)\s+(not guilty|guilty|undecided)\b/i)
      const wrongVote=ballot && ballot[1].toLowerCase()!==positions[i].toLowerCase()
      const exaggerated=/^(?:is (?:absolutely |completely )?(?:certain|sure)|has no doubt|knows for (?:sure|certain))\s+(?:that )?(?:sam|robin|the defendant|he |she )/i.test(claim)
      if (!wrongVote && !exaggerated) continue
      const text=wrongVote?'My vote is '+positions[i].toLowerCase()+'.':'You’re reading a lot into my vote.'
      if(history.some(line=>line.correction && line.name===person.name && line.basis===words))continue
      return {name:person.name,text:text+' My point was this. “'+words+'”',interjection:true,correction:true,basis:words}
    }
  }
}

export function admitsRevision(message) {
  return /\b(?:i (?:was wrong|misread|overlooked|mixed up|stand corrected)|i['’]d (?:misread|overlooked)|i take (?:that|my point) back)\b/i.test(message)
}

// Chris Voss tactical empathy: naming the juror's underlying concern or fear.
export function detectsEmpathyLabel(message) {
  return /\b(?:it (?:sounds|feels|seems) like (?:you(?:'re| are)|you)|you(?:'re| are) worried|sounds like you(?:'re| are)|you don(?:'t| not) want to (?:let|ignore|rush|dismiss|get it wrong)|i hear (?:that |what )?you(?:'re| are) (?:worried|saying|trying))\b/i.test(message.replace(/[’‘]/g,"'"))
}

// Kahneman / Socratic mechanism test: asking how the theory actually works step by step.
export function asksMechanism(message) {
  return /\b(?:how (?:could|would|did|does) (?:sam|robin|she|he|that)|walk me through how|how does (?:that|the timing|the curtain|the badge) actually|step by step|explain how (?:sam|robin|she|he))\b/i.test(message)
}

// Face-saving off-ramp: attributing a shift to reading the record closer rather than personal fault.
export function faceSavingFrame(message) {
  return /\b(?:easy to (?:assume|read it that way)|reading (?:it|the exhibits?|them) (?:again|closer|together)|at first glance|makes sense why you|natural to think)\b/i.test(message)
}

// Secret straw poll: jurors who have conceded a point or built rapport may soften in secret before flipping aloud.
export function runStrawPoll(jurors, positions, playerVote, history, secret) {
  const votes = positions.map((publicVote, i) => {
    if (!secret) return publicVote
    const name = jurors[i].name
    const hasConcession = history.some(line => line.name === name && line.progress)
    const warmth = history.filter(line => line.name === name && (line.connection === 'warmth' || line.connection === 'spark')).length
    if (publicVote === 'Guilty' && (hasConcession || warmth >= 2)) return 'Undecided'
    if (publicVote === 'Undecided' && hasConcession) return 'Not guilty'
    return publicVote
  })
  const all = [...votes, playerVote]
  const tally = ['Guilty', 'Not guilty', 'Undecided'].map(v => ({ vote: v, count: all.filter(x => x === v).length }))
  const publicGuilty = [...positions, playerVote].filter(x => x === 'Guilty').length
  const secretGuilty = all.filter(x => x === 'Guilty').length
  const shifted = secret && (secretGuilty !== publicGuilty || votes.some((v, i) => v !== positions[i]))
  return { secret, tally, shifted }
}

export const reflectionByInfluence={
  empathy:'Naming the juror’s underlying concern opened the room. What were they trying to protect?',
  mechanism:'Walking through how the event actually happened tested the story. Which step failed to hold up?',
  listening:'What did asking about the juror’s concern help you see in the exhibit?',
  revision:'Which detail led you to correct your earlier reading?',
  perspective:'Which part of the juror’s position could you explain in their own terms?',
  commonGround:'What could you both accept, and which inference still needed testing?',

  reciprocity:'You granted part of the other side’s argument. Which fact could you agree on while still disagreeing about the verdict?',
  authority:'Which question was the source in a position to answer, and which question was still yours to decide?',
  scarcity:'If you had another ten minutes, which unresolved question would you spend them on?',
  unity:'Would the same argument carry as much weight coming from someone outside your group?',
  commitment:'Did the evidence meet the test this juror set? Would you use the same test for the opposite verdict?',
  consensus:'If the room had voted the other way, which part of your argument would still stand?'
}

// Each case supplies concessions about facts actually in its evidence folder.
export function persuasionMove(message, cues, history, name) {
  const text=message.toLowerCase().replace(/[’‘]/g,"'")
  let kind,reply
  if (/\b(?:i (?:grant|concede|accept|admit)|fair (?:point|enough)|you(?:'re| are) right|i'll give you)\b/.test(text)) {
    const concession=cues.concessions.find(item=>item.fact.test(text))
    if (concession) {kind='reciprocity';reply=concession.reply}
  }
  if (!kind && cues.authority.source.test(text) && /\b(?:expert|professional|must know|knows? best|trust|qualified|trained|in charge|take .*word)\b/.test(text)) {
    kind='authority';reply=cues.authority.reply
  }
  if (!kind && /\b(?:running out of time|last chance|only .*minutes? left|we haven't got all day|just vote already|need to get home)\b/.test(text)) {
    kind='scarcity';reply=cues.urgency
  }
  if (!kind && /\b(?:people like us|one of us|stick together|on the same team|our sort|us against them)\b/.test(text)) {
    kind='unity';reply=cues.unity
  }
  if (!kind) return
  const alreadySaid=history.some(line=>line.name===name && line.influence===kind && line.text.includes(reply))
  if (!alreadySaid) return {kind,reply}
}
