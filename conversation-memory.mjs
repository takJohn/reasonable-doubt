// Exchanges retain speaker attribution and both sides of the conversation.
export function exchangesWith(history, name) {
  const exchanges=[]
  let question
  for (const line of history) {
    if (line.name==='You') question=line
    else if (question && line.name===name && (question.to===name || line.interjection)) {
      exchanges.push({to:question.to,player:question.text,juror:line.text})
    }
  }
  return exchanges
}

const filler=new Set('about after again before could earlier first from have last mercer remember said stage that there this what when were with would your'.split(' '))
export function recall(exchanges, question, limit=8) {
  const words=text=>text.toLowerCase().match(/[\p{L}\d]+/gu)??[]
  const terms=new Set(words(question).filter(w=>w.length>2 && !filler.has(w)))
  const first=/\b(first|earliest)\b/i.test(question)
  return exchanges.map((item,index)=>{
    const tokens=new Set(words(item.player+' '+item.juror))
    const score=[...terms].filter(w=>tokens.has(w)).length
    return {item,index,score}
  }).sort((a,b)=>b.score-a.score || (first?a.index-b.index:b.index-a.index))
    .slice(0,limit).map(row=>row.item)
}

// A request addressed by name takes precedence over the selected seat.
export function invitedExchange(message, cast, selected) {
  const names=cast.map(j=>j.name).join('|')
  const first=message.match(new RegExp('^(?:hey\\s+)?('+names+')[,:!]?\\s+', 'i'))
  const speaker=first?cast.findIndex(j=>j.name.toLowerCase()===first[1].toLowerCase()):selected
  const rest=first?message.slice(first[0].length):message
  const target=rest.match(new RegExp('^(?:(?:can|could|would|will) you |please )?(?:please )?(?:tell|ask|show|explain|talk|put|discuss|walk)\\b[^.!?]{0,100}?\\b('+names+')\\b','i'))
  if(!target)return
  const listener=cast.findIndex(j=>j.name.toLowerCase()===target[1].toLowerCase())
  if(listener===speaker)return
  return {speaker,listener}
}

export function practiceExchange(history, cast, pair, questions) {
  const speaker=cast[pair.speaker], listener=cast[pair.listener]
  const point=history.findLast(line=>line.name===speaker.name && !line.personal && (line.voteChange||line.progress)) ??
    history.findLast(line=>line.name===speaker.name && !line.personal && !line.interjection && !line.handoff)
  const basis=point?.text??speaker.opening
  const heard=history.some(line=>line.invitedBy===speaker.name && line.name===listener.name && line.basis===basis)
  const reply=heard?'That is still how I read it. Which part would you like us to look at again?':listener.name+', '+basis
  const text=speaker.name+', I’m weighing that alongside something else. '+questions[pair.listener][1]
  return {reply,interjection:{name:listener.name,text:heard?'I heard that point earlier. What do you make of it?':text,interjection:true,invitedBy:speaker.name,basis}}
}

export function turnContext(history,name) {
  let start=Math.max(0,history.length-30)
  while(start>0 && history[start].name!=='You')start--
  const recent=history.slice(start)
  const archive=history.slice(0,start)
  const question=history.at(-1).text
  const roomArguments=[]
  for(const speaker of new Set(archive.map(line=>line.name))){
    if(speaker==='You' || speaker===name)continue
    let player=''
    const points=[]
    for(const line of archive){
      if(line.name==='You')player=line.text
      else if(line.name===speaker && !line.personal){
        points.push({speaker,player,juror:line.text,topic:line.progress})
      }
    }
    const concessions=points.filter(point=>point.topic)
    roomArguments.push(...new Set([...concessions,...recall(points,question,2)]))
  }
  return {recent,earlier:recall(exchangesWith(archive,name),question),roomArguments}
}

export function practiceRecall(message,history,name,past=[]) {
  const previous=/\b(previous (?:case|stage)|last (?:case|stage|trial)|mercer hall|first case)\b/i.test(message)
  if (!/\b(remember|recall|remind me|what did (?:i|you|we) say|what (?:did we|were we) talk|where were we)\b/i.test(message)) return
  if (!previous && /\b(my (?:opening |initial |current )?(?:vote|position|stance)|how did i vote)\b/i.test(message)) return
  const current=exchangesWith(history.slice(0,-1),name)
  const options=previous?past:current.length?current:past
  const [item]=recall(options,message,1)
  if(!item)return 'I don’t remember an exchange between us about that.'
  const where=options===past?'At Mercer Hall, ':'Earlier, '
  return where+(item.to===name?'you said to me':'you said to '+item.to)+' “'+item.player+'” I said “'+item.juror+'”'
}

export function pickDebriefExchange(lines) {
  const exchanges=[]
  for(let i=0;i<lines.length-1;i++){
    const question=lines[i], answer=lines[i+1]
    if(question.name!=='You'||answer.name!==question.to||answer.personal)continue
    exchanges.push({question,answer,interjection:lines[i+2]?.interjection?lines[i+2]:null})
  }
  return exchanges.findLast(x=>x.answer.voteChange)
    || exchanges.findLast(x=>x.answer.progress)
    || exchanges.findLast(x=>x.answer.influence)
    || exchanges.find(x=>x.question.doc!=null)
    || exchanges.at(-1)
}

export function inferDebriefTopic(exchange, progressMatchers={}, docTopics=[]) {
  if(!exchange)return null
  const {question,answer}=exchange
  if(answer.progress && Object.hasOwn(progressMatchers,answer.progress))return answer.progress
  const combined=(question.text||'')+' '+(answer.text||'')
  let best=null, bestScore=0
  for(const [topic,pattern] of Object.entries(progressMatchers)){
    const flags=pattern.flags.includes('g')?pattern.flags:pattern.flags+'g'
    const hits=(combined.match(new RegExp(pattern.source,flags))||[]).length
    if(hits>bestScore){bestScore=hits;best=topic}
  }
  return best || docTopics[question.doc] || null
}
