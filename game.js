import {roomCorrection,practiceInquiry,admitsRevision,persuasionMove,asksForStandard,appealsToRoom,roomReply,reflectionByInfluence,detectsEmpathyLabel,asksMechanism,faceSavingFrame,runStrawPoll} from './persuasion.mjs'
import {practiceCivility,practiceBanterAside,practiceConnection,relationshipWith,connectionChange} from './small-talk.mjs'
import {discussionQuestions,persuasionCues,standards,consensusQuestion,docs,jurors,practicePersonal,practiceInterjection,answersLeon,practiceDoubt,claimNotes,coalitionReaction} from './case.mjs'
import {ballotReply} from './ballot.mjs'
import {invitedExchange,practiceExchange,turnContext,practiceRecall} from './conversation-memory.mjs'
import {floorplans} from './floorplan.mjs'
const $=s=>document.querySelector(s),play=$('#play'),dialog=$('#exhibit'),votes=['Guilty','Not guilty','Undecided']
let stage=0,who=0,cited=[],opened=0,initial='',currentVote='',model=false,modelName='',busy=false,history=[],positions=jurors.map(j=>j.stance),lastStrawPoll=null
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function heading(k,t){return '<div class="panel-heading"><div><label>'+k+'</label><h2>'+t+'</h2></div></div>'}
const iconPaths={
  chair:'M6 13V4a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v6H6m0 3h12a1 1 0 0 1 1 1v2H5v-2a1 1 0 0 1 1-1Zm1 3-1 5m11-5 1 5',
  talk:'M4 4h16v12H10l-5 4v-4H3V5a1 1 0 0 1 1-1Zm3 5h9m-9 3h6',
  ballot:'m9 6 4-4 5 5-4 4Zm-4 5-2 4v6h18v-6l-2-4M3 15h18m-12-3h6',
  transcript:'M5 3h10l4 4v14H5Zm10 0v5h4M8 11h8m-8 4h8',
  clip:'m8 14 7-7a2 2 0 0 1 3 3l-8 8a4 4 0 0 1-6-6l9-9',
  replay:'M4 10a8 8 0 1 1 1 8M4 4v6h6'
}
function icon(name){
  return '<svg class="action-icon" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="'+iconPaths[name]+'"/></svg>'
}
function button(t,fn,el=play,iconName){const b=document.createElement('button');b.textContent=t;if(iconName)b.insertAdjacentHTML('afterbegin',icon(iconName));b.onclick=fn;el.append(b);return b}
const folder=$('#folder')
$('#folder-open').onclick=()=>folder.showModal()
function renderCitations(){
  const box=$('#citation')
  if(!box)return
  if(!cited.length){box.innerHTML='';return}
  box.innerHTML='<div class="cite-chips"><span>Attached:</span>'+cited.map((idx,pos)=>'<span class="cite-chip">'+esc(docs[idx][0]+' · '+docs[idx][1])+'<button type="button" data-drop="'+pos+'" aria-label="Remove exhibit '+esc(docs[idx][0])+'">×</button></span>').join('<span>+</span>')+'</div>'
  for(const btn of box.querySelectorAll('button[data-drop]'))btn.onclick=()=>{cited.splice(Number(btn.dataset.drop),1);renderCitations()}
}
function openExhibit(i){
  const [n,t]=docs[i];opened=i
  dialog.querySelector('.floorplan-svg')?.remove()
  $('#ref').textContent='EXHIBIT '+n;$('#title').textContent=t;$('#source').textContent=docs[i][2];$('#excerpt').textContent=docs[i][3]
  const cBtn=$('#cite')
  cBtn.hidden=stage!==2||busy
  cBtn.disabled=cited.includes(i)
  cBtn.lastChild.textContent=cited.includes(i)?'Already attached':cited.length===1?'Pair with Exhibit '+docs[cited[0]][0]:cited.length>=2?'Replace 2nd exhibit':'Cite in discussion'
  dialog.showModal()
}
function openFloorplan(){
  const fp=floorplans.stage1
  dialog.querySelector('.floorplan-svg')?.remove()
  $('#ref').textContent=fp.ref;$('#title').textContent=fp.title;$('#source').textContent=fp.source;$('#excerpt').textContent=fp.caption
  $('#source').insertAdjacentHTML('afterend',fp.svg)
  $('#cite').hidden=true
  dialog.showModal()
}
docs.forEach(([n,t],i)=>{let b=button('',()=>openExhibit(i),$('#files'));b.innerHTML='<span>'+n+'</span>'+t+'<b>↗</b>'})
{let b=button('',openFloorplan,$('#files'));b.innerHTML='<span>MAP</span>'+floorplans.stage1.title+'<b>↗</b>'}
$('#cite').insertAdjacentHTML('afterbegin',icon('clip'))
$('#cite').onclick=()=>{
  if(!cited.includes(opened)){
    if(cited.length<2)cited.push(opened)
    else cited[1]=opened
  }
  dialog.close();if(folder.open)folder.close();renderCitations();$('#msg')?.focus()
}
const notesDialog=document.createElement('dialog')
notesDialog.id='notes-dialog'
notesDialog.innerHTML='<form method="dialog"><button aria-label="Close notes">Close ×</button></form><label>CASE NOTEBOOK</label><h2>Concessions & notes</h2><div id="concessions-wrap"></div><label for="case-scratchpad">Your private notes</label><textarea id="case-scratchpad" rows="4" maxlength="2000" placeholder="Track contradictions, timelines, or questions to raise…"></textarea>'
document.body.append(notesDialog)
const scratchpad=notesDialog.querySelector('#case-scratchpad')
try{scratchpad.value=sessionStorage.getItem('rd_notes_1')||''}catch{}
scratchpad.oninput=()=>{try{sessionStorage.setItem('rd_notes_1',scratchpad.value)}catch{}}
function openNotes(){
  const wrap=notesDialog.querySelector('#concessions-wrap')
  const items=history.filter(l=>l.progress||l.voteChange)
  wrap.innerHTML=items.length
    ? '<ul class="notes-list">'+items.map((l,i)=>'<li><span><b>'+esc(l.name)+'</b>: '+esc(l.progress?claimNotes[l.progress]:l.voteChange)+'</span><button type="button" data-use="'+i+'">Cite in reply</button></li>').join('')+'</ul>'
    : '<p class="note">No concessions won yet. Challenge specific assumptions to record them here.</p>'
  for(const btn of wrap.querySelectorAll('button[data-use]'))btn.onclick=()=>{
    const l=items[Number(btn.dataset.use)]
    const snippet=l.progress?'Earlier '+l.name+' '+claimNotes[l.progress]+'. ':'Earlier '+l.name+' changed their vote ('+l.voteChange+'). '
    const box=$('#msg')
    if(box){box.value=(box.value?box.value.trim()+' ':'')+snippet;notesDialog.close();box.focus()}
  }
  notesDialog.showModal()
}
const pollDialog=document.createElement('dialog')
pollDialog.id='poll-dialog'
pollDialog.innerHTML='<form method="dialog"><button aria-label="Close straw poll">Close ×</button></form><label>NON-BINDING CHECK</label><h2>Call a straw poll</h2><p>Take the temperature of the room without ending deliberation.</p><div class="poll-options"><button type="button" id="poll-secret"><strong>Secret ballot</strong><small>Anonymous folded slips — wavering jurors may reveal hidden doubt.</small></button><button type="button" id="poll-public"><strong>Show of hands</strong><small>Quick count of everyone’s current public position.</small></button></div>'
document.body.append(pollDialog)
function triggerStrawPoll(secret){
  pollDialog.close()
  if(stage!==2||busy)return
  const res=runStrawPoll(jurors,positions,currentVote,history,secret)
  lastStrawPoll=res
  const counts=res.tally.map(t=>t.count+' '+t.vote.toLowerCase()).join(' · ')
  const extra=res.shifted?' Someone at the table voted more cautiously in secret than they did aloud.':secret?' The folded slips match the public positions around the table.':''
  history.push({name:'Room',text:(secret?'Secret straw poll: ':'Show of hands: ')+counts+'.'+extra,personal:true,roomEvent:true})
  log()
}
pollDialog.querySelector('#poll-secret').onclick=()=>triggerStrawPoll(true)
pollDialog.querySelector('#poll-public').onclick=()=>triggerStrawPoll(false)
function briefing(){stage=0;play.innerHTML=heading('01 / CASE BRIEFING','The missing takings')+'<p>Six hundred pounds disappeared from the cash office at Mercer Hall. Sam Bell admits entering the corridor that evening. Did Sam take the money?</p><p>The prosecution points to the jacket and the badge entry. The defence says both fit Sam’s account of collecting a phone. Review the exhibits, then take your seat alongside four other jurors.</p>';button('Take your seat',()=>ballot(false),play,'chair').className='take-seat'}
let reservation=''
function ballot(final){stage=final?3:1;play.innerHTML=heading(final?'04 / FINAL VOTE':'02 / INITIAL VOTE',final?'Where do you stand?':'Your first impression')+'<p>'+ (final?'The jury needs a unanimous verdict. An unresolved vote leaves the jury hung.':'Your opening vote is shared with the other jurors. You can reconsider during deliberation.')+'</p><div class="'+(final?'final-ballot vote-choices':'row vote-choices')+'"></div>';if(final){
  const choices=play.lastElementChild
  const label=document.createElement('label')
  label.htmlFor='reservation'
  label.textContent='What’s the strongest reason you might be wrong? (optional)'
  const field=document.createElement('textarea')
  field.id='reservation';field.rows=2;field.maxLength=500;field.value=reservation
  field.oninput=()=>{reservation=field.value}
  choices.before(label,field)
};votes.forEach(v=>button(v,()=>{if(final)finish(v);else{currentVote=initial=v;history=jurors.map(j=>({name:j.name,text:j.opening}));discuss()}},play.lastElementChild));if(final)button('Continue talking',discuss,play.lastElementChild,'talk').className='resume'}
function makeJurorButtons() {
  const group=$('#person')
  group.dataset.selected=who
  jurors.forEach((juror,index)=>{
    const choice=button('',()=>{
      who=index
      group.dataset.selected=index
      for(const item of group.querySelectorAll('button'))item.setAttribute('aria-pressed',String(item===choice))
      log(true)
    },group)
    choice.innerHTML='<strong>'+esc(juror.name)+'</strong><span>'+esc(positions[index])+'</span>'
    choice.dataset.vote=positions[index]
    choice.setAttribute('aria-pressed',String(index===who))
  })
}
function discuss(){stage=2;play.innerHTML=heading('03 / DELIBERATION','Around the table')+'<fieldset id="person"><legend>Jury positions</legend></fieldset><section class="exchange" aria-live="polite"></section><div id="citation" class="note"></div><div class="composer"><textarea id="msg" maxlength="900" rows="2" aria-label="Your argument" placeholder="What do you want to say?"></textarea><div class="row"><button id="send" title="Enter to speak · Shift+Enter for a new line">'+icon('talk')+'Speak ↵</button><button id="vote">'+icon('ballot')+'Call final vote</button></div></div><footer class="dialogue-footer"><p class="note" id="mode" role="status"></p><label>Your position <select id="player-position"></select></label><details class="transcript"><summary>'+icon('transcript')+'Read transcript</summary><div class="past"></div></details></footer>';const tools=document.createElement('div');tools.className='panel-tools';play.querySelector('.panel-heading').append(tools);button('Evidence',()=>folder.showModal(),tools,'clip').className='evidence-quick';button('Notes',openNotes,tools,'transcript').className='tool-btn';button('Straw poll',()=>pollDialog.showModal(),tools,'ballot').className='tool-btn';makeJurorButtons();$('#send').onclick=turn;
const selector=$('#player-position')
votes.forEach(v=>selector.add(new Option(v,v)))
selector.value=currentVote
selector.onchange=()=>{currentVote=selector.value}
$('#msg').onkeydown=event=>{
  if(event.key!=='Enter'||event.shiftKey||event.altKey||event.metaKey||event.ctrlKey||event.isComposing||event.keyCode===229)return
  event.preventDefault()
  if(!event.repeat&&!busy)turn()
};
$('#vote').onclick=()=>ballot(true);$('#mode').textContent=model?'Live AI · '+modelName:'Authored practice mode';renderCitations();log()}
function dialogueLine(line) {
  const docIds=line.docs?.length?line.docs:(line.doc!=null?[line.doc]:[])
  const exhibit = !docIds.length ? '' : '<small>'+docIds.map(d=>'EXHIBIT '+docs[d][0]).join(' + ')+'</small>'
  const reasoning=line.progress
    ? '<p class="jury-update"><b>Reasoning changed</b> · '+esc(line.name+' '+claimNotes[line.progress])+'.'+
      (!line.voteChange && line.voteAtTurn?' <b>Vote stays '+esc(line.voteAtTurn.toLowerCase())+'.</b>':'')+'</p>'
    : ''
  const vote=line.voteChange?'<p class="jury-update vote-update"><b>Vote changed</b> · '+esc(line.voteChange)+'</p>':''
  const cls='line'+(line.name==='You'?' player-line':'')+(line.roomEvent?' room-event':'')
  const moodAttr=line.mood?' data-mood="'+esc(line.mood)+'"':''
  return '<div class="'+cls+'"'+moodAttr+'><strong>'+esc(line.name)+(line.invitedBy?' · replying to '+esc(line.invitedBy):line.interjection?' · interjecting':'')+'</strong><p>'+esc(line.text)+'</p>'+exhibit+reasoning+vote+'</div>'
}
function log(selectedOnly=false) {
  const name=jurors[who].name
  play.querySelector("h2").textContent="Talking to "+name
  const lastQuestion = history.findLastIndex(line => line.name === 'You')
  const replies = history.slice(lastQuestion + 1)
  const latestRoom = history.at(-1)?.roomEvent ? [history.at(-1)] : null
  const current = selectedOnly ? [history.findLast(line=>line.name===name)] : latestRoom ? latestRoom : lastQuestion < 0 ? [history[who]] : replies.length ? [history[lastQuestion],...replies] : [history[lastQuestion]]
  $('.exchange').innerHTML = current.map(dialogueLine).join('')
  const invitation=current.find(line=>Number.isInteger(line?.requestedDoc) && docs[line.requestedDoc])
  if(invitation){
    const i=invitation.requestedDoc
    button('Open exhibit '+docs[i][0]+' · '+docs[i][1],()=>openExhibit(i),$('.exchange'),'clip')
  }
  $('.past').innerHTML = history.map(dialogueLine).join('')
}
async function turn(){let msg=$('#msg').value.trim();if(busy)return;if(!msg){$('#mode').textContent='Type your question in the message box first.';$('#msg').focus();return}busy=true;$('#player-position').disabled=true;$('#send').disabled=$('#vote').disabled=$('#person').disabled=true;const pair=invitedExchange(msg,jurors,who);if(pair)who=pair.speaker;const j=jurors[who],primaryDoc=cited[0]??null,pairedDocs=[...cited],claim={name:'You',text:msg,doc:primaryDoc,docs:pairedDocs,to:j.name};history.push(claim);log();$('#msg').readOnly=true;$('#mode').textContent='Waiting for '+j.name+' to reply…';const previousVote=positions[who];let reply, interjection, progress
const bond=relationshipWith(history,j.name)
const manners=model?null:practiceCivility(msg,bond)
const standard=standards[who]
const pledged=history.some(line=>line.name===j.name && line.influence==='commitment')
let influence,signal,requestedDoc,mood,personal=false
try{const context=turnContext(history,j.name)
const recalled=model?null:practiceRecall(msg,history,j.name)
const inquiry=!model && !manners && practiceInquiry(msg,history,j.name,discussionQuestions[who],primaryDoc)
const ally=jurors.find((other,i)=>i!==who && positions[i]==='Guilty')
const asksAboutAgreement=/\b(?:who (?:else )?agrees with you|does (?:anyone|anybody)(?: else)? (?:agree|see it your way))\b/i.test(msg)
if(pair){
  let exchange
  if(model){
    const r=await fetch('/turn',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({who,invited:pair.listener,history:context.recent,earlier:context.earlier,roomArguments:context.roomArguments,positions,stance:previousVote,bond,pledged,openingVote:initial,playerVote:currentVote,pairedDocs,strawPoll:lastStrawPoll})})
    if(!r.ok)throw Error((await r.text()).slice(0,350))
    exchange=await r.json()
    if(exchange.interjection?.invitedBy!==j.name)throw Error('The invited reply did not arrive')
    positions[who]=exchange.stance
    const next=exchange.interjection.voteAtTurn
    const previous=positions[pair.listener]
    if(next!==previous)exchange.interjection.voteChange=previous+' → '+next
    positions[pair.listener]=next
  }else exchange=practiceExchange(history,jurors,pair,discussionQuestions)
  reply=exchange.reply
  interjection=exchange.interjection
}else if(!model && asksAboutAgreement && positions[who]==='Guilty' && ally && !history.some(line=>line.correction) && !history.slice(-3).some(line=>line.interjection)){
  reply=ally.name+' is sure Sam was involved too. That was my reading of the opening vote, anyway.'
}else if(!model && !manners && /\b(?:call(?:ing)?|think(?:ing)?)\s+(?:leah|her)\s+(?:is |was |a )?(?:liar|lying)\b/i.test(msg)){reply=["It does feel a little unfair to Leah. She can mean every word about that jacket and still have picked the wrong person.", "I’m quite willing to believe Leah. What I’m weighing is how her estimate fits the log.", "I can believe what Leah saw. I wonder how she got from that jacket to Sam.", "I wouldn’t call her a liar. Estimating a time afterwards is a hard thing to do accurately."][who];influence='perspective'}
else if(inquiry){reply=inquiry.reply;requestedDoc=inquiry.doc;influence='listening'}
else if(recalled){reply=recalled;personal=true}else if(!model && !manners && asksForStandard(msg)){
  influence='commitment';reply=pledged?'The test I gave you was this. '+standard.text:standard.text
}else if(!model && !manners && appealsToRoom(msg) && primaryDoc===null && !/\b(?:badge|jackets?|drawer|Leah|cash|Jo|Alf|passage|warning|birds|haze)\b/i.test(msg)){
  influence='consensus';reply=roomReply(positions,currentVote,consensusQuestion)
}else if(manners){reply=manners.reply;signal=manners.connection;personal=true}else{const authored=model?null:(ballotReply(msg,initial,currentVote)??practicePersonal(msg,j,history))
if(authored){reply=authored;personal=true;interjection=practiceBanterAside(history,jurors,who)}else if(model){const r=await fetch('/turn',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({who,history:context.recent,earlier:context.earlier,roomArguments:context.roomArguments,stance:positions[who],positions,bond,pledged,openingVote:initial,playerVote:currentVote,pairedDocs,strawPoll:lastStrawPoll})});if(!r.ok)throw Error((await r.text()).slice(0,350));let a=await r.json();reply=a.reply;requestedDoc=a.requestedDoc;influence=a.influence;signal=a.connection;mood=a.mood;personal=a.personal===true;positions[who]=a.stance;interjection=a.interjection;progress=a.progress}else{
const gaps=practiceDoubt(msg)
if(pairedDocs.includes(0)&&pairedDocs.includes(2)&&!gaps.includes('identification'))gaps.push('identification')
if(pairedDocs.includes(1)&&pairedDocs.includes(3)&&!gaps.includes('access'))gaps.push('access')
if(pairedDocs.includes(4)&&pairedDocs.includes(5)&&!gaps.includes('timing'))gaps.push('timing')
const empathy=detectsEmpathyLabel(msg)
const mechanism=asksMechanism(msg)
const faceSaving=faceSavingFrame(msg)
const questionsEvidence=/enough evidence|insufficient|reasonable doubt|lack of evidence|\b(?:little|scant|thin) (?:evidence|proof)\b|\b(?:hardly any|barely any) (?:evidence|proof)\b/i.test(msg)
const prior=history.slice(0,-1).some(h=>h.to===j.name&&h.doc===primaryDoc&&h.text.toLowerCase()===msg.toLowerCase())
const timingReview=j.name==='Idris' && (
  pairedDocs.includes(4) || pairedDocs.includes(5) || gaps.includes('timing') ||
  /\b(?:could|might) have (?:gone|been (?:taken|removed)) (?:before|after|anywhere|anytime)|\b(?:can we|can you|nothing can|we can.t|we cannot) (?:narrow|pin down|place) (?:the (?:loss|theft)|when the cash)/i.test(msg) ||
  (/\b(?:where do you stand|still undecided|heard (?:the others|them)|what do you think now)\b/i.test(msg) &&
    history.some(line=>line.progress==='timing' || (line.name==='You' && practiceDoubt(line.text).includes('timing'))))
)
if(timingReview && positions[who]!=='Not guilty'){
  reply='At half eight the cash was there. By nine it was gone. I know when Sam came through the door, but I can’t put the loss inside his visit. That leaves me with reasonable doubt.'
  positions[who]='Not guilty'
  progress='timing'
}else if(j.name==='Leon' && positions[who]!=='Not guilty' && answersLeon(msg,history.some(line=>line.name==='Leon' && line.progress==='access'))){
  reply='Right. I was counting the badge swipe and Sam’s account twice. Even if Leah saw him leave, that still leaves me guessing about the cash. I’d vote not guilty.'
  progress='access'
  positions[who]='Not guilty'
}else if(prior)reply='We have covered that point. Which other exhibit would help us test it?'
else if(gaps.length){
  progress=gaps.find(gap=>!history.some(line=>line.name===j.name&&line.progress===gap))||gaps[0]
  const conceded=new Set([...history.filter(line=>line.name===j.name).map(line=>line.progress),...gaps])
  if(positions[who]==='Not guilty'){
    reply='That is one reason I still have doubts. What do you make of the evidence pointing the other way?'
  }else if(conceded.has('timing') || (conceded.has('access') && conceded.has('identification'))){
    reply=conceded.has('timing')?'That window includes his visit, yes. It also includes time on either side. I can’t put the theft inside his visit.':'I was treating the jacket and the badge as two separate pointers to the theft. Even taken together, they still only put him there. I couldn’t convict on that.'
    positions[who]='Not guilty'
  }else{
    if(bond.strain && !empathy){
      reply=progress==='identification'?'Which part of Leah’s statement rules out a clear identification? I want to check the wording myself.':'Walk me from the corridor to the drawer. I’d like to check that step myself.'
      progress=null
      if(bond.acknowledged)signal='repair'
    }else if((bond.receptive || faceSaving || empathy) && positions[who]==='Guilty') {
      positions[who]='Undecided'
      reply=progress==='identification'?'I see why you kept asking about the jacket. If Leah couldn’t see a face, I need to think again about how sure I was.':'I take your point. Getting through the corridor door leaves a gap before the drawer. I’m less certain than I was.'
      if(empathy){influence='empathy';signal=bond.strain?'repair':'warmth'}
    }else reply=progress==='identification'?'I’ll give you that about the jacket. Sam still puts himself there around the time the money went missing. How much weight would you give that?':'The badge gets us to the corridor. What still bothers me is Leah seeing someone leave the office a few minutes later. How do you read those two things together?'
  }
}
else if(empathy){
  influence='empathy'
  signal=bond.strain?'repair':'warmth'
  reply='That’s fair — you’re hearing what’s actually sticking with me. '+standard.text
}
else if(mechanism){
  influence='mechanism'
  reply='If I try to trace it step by step, I can put Sam in the corridor, not at the drawer. Which exhibit actually bridges that step?'
}
else if(questionsEvidence){
  reply=['What gave me pause was Leah recognising the jacket. How sure could she be of the person wearing it?','What can we actually infer from Sam’s badge entry?','Which exhibit makes the strongest case against Sam, in your view?','What can the two cash counts tell us about who took it?'][who]
}
else if(pairedDocs.includes(j.doc)){reply=j.reply;if(who===0)progress='identification';if(who===1)progress='access'}
else if(primaryDoc!==null)reply=['Leah says the person had their back to her. How sure can we be about who wore the jacket?','I accept Sam entered the corridor. What takes us from being there to taking cash?','Six jackets. Does anything else identify the wearer?','Sam gives a reason for being there. Can we check that account against the other exhibits?','The money was missing by nine. What places the loss closer to Sam’s visit?','Leah estimated her time. How much does your argument depend on those four minutes?'][primaryDoc]
else reply=j.reply+' Which exhibit would you put alongside that?'
if(!progress && !gaps.length && !questionsEvidence && !empathy && !mechanism)interjection=practiceInterjection(history,who,reply)
}}
if(!model && !personal && previousVote!==positions[who] && !interjection){
  const rx=coalitionReaction(who,positions[who],positions)
  if(rx)interjection=rx
}
if(!model && !personal && bond.strain && bond.acknowledged && progress)signal='repair'
if(!model && personal && !manners) signal=practiceConnection(msg,j.name,reply)
if(!model && pledged && progress===standard.topic && !personal){
  reply='That goes to the test I set earlier. '+reply
  influence='commitment'
}
if(!pair && !model && !personal && !influence){
  const move=persuasionMove(msg,persuasionCues,history,j.name)
  if(move){
    influence=move.kind
    const addressedEvidence=progress || positions[who]!==previousVote
    reply=addressedEvidence ? move.reply+' '+reply : move.reply
    if(!addressedEvidence)interjection=null
    if(move.kind==='reciprocity' && !signal && !bond.strain)signal='warmth'
  }
}
if(!model && !personal && admitsRevision(msg) && (progress || primaryDoc!=null || influence==='reciprocity')){
  influence='revision'
  reply='I see why you read it differently now. '+reply
}
if(!pair && !personal){
  const correction=roomCorrection(history,jurors,positions,who,reply)
  if(correction)interjection=correction
}
const connection=connectionChange(history,j.name,signal)
if(!mood)mood=signal==='friction'||(bond.strain&&signal!=='repair')?'angry':(signal==='warmth'||signal==='spark'||(personal&&!manners)?'happy':'talking')
if(!Object.hasOwn(claimNotes,progress)||history.some(line=>line.name===j.name&&line.progress===progress))progress=null;history.push({name:j.name,text:reply,handoff:Boolean(pair),requestedDoc,influence,connection,mood,personal,progress,voteAtTurn:positions[who],voteChange:previousVote!==positions[who]?previousVote+' → '+positions[who]:null});if(interjection)history.push(interjection);cited=[];discuss()}catch(error){history.pop();log();$('#mode').textContent=(error.message||'Connection failed')+'. Your draft is ready to retry.'}finally{busy=false;$('#player-position').disabled=false;$('#msg').readOnly=false;if(document.activeElement===document.body)$('#msg').focus({preventScroll:true});$('#send').disabled=$('#vote').disabled=$('#person').disabled=false}}
function debriefExchange(lines) {
  const exchanges=[]
  for(let i=0;i<lines.length-1;i++){
    const question=lines[i], answer=lines[i+1]
    if(question.name!=='You'||answer.name!==question.to||answer.personal)continue
    exchanges.push({question,answer,interjection:lines[i+2]?.interjection?lines[i+2]:null})
  }
  return exchanges.findLast(x=>x.answer.influence)||exchanges.find(x=>x.answer.progress)||exchanges.find(x=>x.question.doc!=null)||exchanges.at(-1)
}

const sitting=crypto.randomUUID()
let pendingSave=Promise.resolve()
function archiveSitting(){
  pendingSave=(async()=>{
    try{
      const response=await fetch('/stage-memory',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({sitting,history})})
      if(!response.ok)throw Error()
      note.textContent='Your conversations are saved for returning jurors.'
    }catch{
      note.textContent='Your conversations could not be saved for the next case. '
      button('Retry save',()=>{note.textContent='Saving…';archiveSitting()},note)
    }
  })()
  return pendingSave
}
const note=document.createElement('p')
note.setAttribute('role','status')
function finish(v){
  stage=4
  const all=[v,...positions]
  const unanimous=v!=='Undecided'&&all.every(x=>x===v)
  const exchange=debriefExchange(history)
  const questions={
    identification:'What would help you judge whether Leah could identify the person she saw?',
    access:'What evidence would help you decide what happened after the corridor door opened?',
    timing:'What would you need to know to narrow down when the cash disappeared?'
  }
  let prompt='Which piece of evidence would have made you reconsider your final vote, and why?'
  play.innerHTML=heading('05 / DEBRIEF',unanimous?'Verdict · '+v:'A hung jury')+
    '<p>'+votes.map(x=>all.filter(a=>a===x).length+' '+x.toLowerCase()).join(' · ')+'</p>'+
    '<p>Your vote '+(initial===v?'stayed '+v.toLowerCase():'changed from '+initial.toLowerCase()+' to '+v.toLowerCase())+'.</p>'
  if(reservation.trim()){
    play.insertAdjacentHTML('beforeend','<h3>The doubt you took into the vote</h3><blockquote>'+esc(reservation.trim())+'</blockquote>')
  }
  if(exchange){
    const {question,answer,interjection}=exchange
    const exhibit=docs[question.doc]
    const topic=answer.progress||['identification','access','identification','access','timing','timing'][question.doc]
    prompt=reflectionByInfluence[answer.influence]||questions[topic]||prompt
    const record=exhibit?'<details><summary>Revisit exhibit '+esc(exhibit[0])+' · '+esc(exhibit[1])+'</summary><p>'+esc(exhibit[3])+'</p></details>':''
    play.insertAdjacentHTML('beforeend','<h3>A moment from your deliberation</h3><section class="debrief-lines">'+
      [question,answer,...(interjection?[interjection]:[])].map(dialogueLine).join('')+'</section>'+record)
  }else{
    const opening=jurors[who]
    play.insertAdjacentHTML('beforeend','<h3>An opening view to revisit</h3>'+dialogueLine({name:opening.name,text:opening.opening}))
    prompt='What would you ask '+opening.name+' to check before relying on that opening impression?'
  }
  if(reservation.trim())prompt='What in the record gave that concern weight, and how did you weigh it in your final vote?'
  play.insertAdjacentHTML('beforeend','<h3>Your reflection</h3><label class="reflection-prompt" for="reflection">'+prompt+'</label>'+
    '<textarea id="reflection" rows="2" maxlength="1200" placeholder="Optional · Write your thoughts here"></textarea>')
  if(history.some(line=>line.to)){note.textContent='Saving conversations…';play.append(note);archiveSitting()}
  const actions=document.createElement('div')
  actions.className='row'
  play.append(actions)
  if(location.protocol!=='file:'){
    const nextBtn=button('Move on to Stage 2 · The Last Cue',async()=>{
      nextBtn.disabled=true
      await pendingSave
      location.href='/stage2/'
    },actions,'chair')
    nextBtn.className='take-seat'
  }
  button('Reopen the case',()=>location.reload(),actions,'replay')
}
fetch('/status').then(r=>r.json()).then(s=>{model=s.model;modelName=s.modelName||"deliberation";if(stage===2)$("#mode").textContent=model?'Live AI · '+modelName:'Authored practice mode'}).catch(()=>{});briefing()
