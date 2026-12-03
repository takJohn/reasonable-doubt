import {docs,jurors,practicePersonal,practiceInterjection,practiceDoubt,claimNotes} from './case.mjs'
const $=s=>document.querySelector(s),play=$('#play'),dialog=$('#exhibit'),votes=['Guilty','Not guilty','Undecided']
let stage=0,who=0,cited=null,opened=0,initial='',model=false,modelName='',busy=false,history=[],positions=jurors.map(j=>j.stance)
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
docs.forEach(([n,t],i)=>{let b=button('',()=>{opened=i;$('#ref').textContent='EXHIBIT '+n;$('#title').textContent=t;$('#source').textContent=docs[i][2];$('#excerpt').textContent=docs[i][3];$('#cite').hidden=stage!==2||busy;dialog.showModal()},$('#files'));b.innerHTML='<span>'+n+'</span>'+t+'<b>↗</b>'})
$('#cite').insertAdjacentHTML('afterbegin',icon('clip'))
$('#cite').onclick=()=>{cited=opened;dialog.close();if(folder.open)folder.close();$('#citation').textContent='Attached · '+docs[cited][1];$('#msg').focus()}
function briefing(){stage=0;play.innerHTML=heading('01 / CASE BRIEFING','The missing takings')+'<p>Six hundred pounds disappeared from the cash office at Mercer Hall. Sam Bell admits entering the corridor that evening. Did Sam take the money?</p><p>The prosecution points to the jacket and the badge entry. The defence says both fit Sam’s account of collecting a phone. Review the exhibits, then take your seat alongside four other jurors.</p>';button('Take your seat',()=>ballot(false),play,'chair').className='take-seat'}
function ballot(final){stage=final?3:1;play.innerHTML=heading(final?'04 / FINAL VOTE':'02 / INITIAL VOTE',final?'Where do you stand?':'Your first impression')+'<p>'+ (final?'The jury needs a unanimous verdict. An unresolved vote leaves the jury hung.':'Choose your provisional view. You can reconsider during deliberation.')+'</p><div class="'+(final?'final-ballot vote-choices':'row vote-choices')+'"></div>';votes.forEach(v=>button(v,()=>{if(final)finish(v);else{initial=v;history=jurors.map(j=>({name:j.name,text:j.opening}));discuss()}},play.lastElementChild));if(final)button('Continue talking',discuss,play.lastElementChild,'talk').className='resume'}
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
function discuss(){stage=2;play.innerHTML=heading('03 / DELIBERATION','Around the table')+'<fieldset id="person"><legend>Jury positions</legend></fieldset><section class="exchange" aria-live="polite"></section><div id="citation" class="note"></div><div class="composer"><textarea id="msg" maxlength="900" rows="2" aria-label="Your argument" placeholder="What do you want to say?"></textarea><div class="row"><button id="send" title="Enter to speak · Shift+Enter for a new line">'+icon('talk')+'Speak ↵</button><button id="vote">'+icon('ballot')+'Call final vote</button></div></div><footer class="dialogue-footer"><p class="note" id="mode" role="status"></p><details class="transcript"><summary>'+icon('transcript')+'Read transcript</summary><div class="past"></div></details></footer>';makeJurorButtons();$('#send').onclick=turn;
$('#msg').onkeydown=event=>{
  if(event.key!=='Enter'||event.shiftKey||event.altKey||event.metaKey||event.ctrlKey||event.isComposing||event.keyCode===229)return
  event.preventDefault()
  if(!event.repeat&&!busy)turn()
};
$('#vote').onclick=()=>ballot(true);$('#mode').textContent=model?'Live AI · '+modelName:'Authored practice mode';if(cited!==null)$('#citation').textContent='Attached · '+docs[cited][1];log()}
function dialogueLine(line) {
  const exhibit = line.doc == null ? '' : '<small>EXHIBIT '+docs[line.doc][0]+'</small>'
  return '<div class="line"><strong>'+esc(line.name)+'</strong><p>'+esc(line.text)+'</p>'+exhibit+(line.progress?'<p class="note">'+esc(line.name+' '+claimNotes[line.progress])+'.</p>':'')+(line.voteChange?'<small>Vote changed · '+esc(line.voteChange)+'</small>':'')+'</div>'
}
function log(selectedOnly=false) {
  const name=jurors[who].name
  play.querySelector("h2").textContent="Talking to "+name
  const lastQuestion = history.findLastIndex(line => line.name === 'You')
  const replies = history.slice(lastQuestion + 1)
  const current = selectedOnly ? [history.findLast(line=>line.name===name)] : lastQuestion < 0 ? [history[who]] : replies.length ? replies : [history[lastQuestion]]
  $('.exchange').innerHTML = current.map(dialogueLine).join('')
  $('.past').innerHTML = history.map(dialogueLine).join('')
}
async function turn(){let msg=$('#msg').value.trim();if(busy)return;if(!msg){$('#mode').textContent='Type your question in the message box first.';$('#msg').focus();return}busy=true;$('#send').disabled=$('#vote').disabled=$('#person').disabled=true;const j=jurors[who],claim={name:'You',text:msg,doc:cited,to:j.name};history.push(claim);log();$('#msg').readOnly=true;$('#mode').textContent='Waiting for '+j.name+' to reply…';const previousVote=positions[who];let reply, interjection, progress
let personal=false
try{const authored=model?null:practicePersonal(msg,j,history)
if(authored){reply=authored;personal=true}else if(model){const r=await fetch('/turn',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({who,history:history.slice(-30),stance:positions[who],positions})});if(!r.ok)throw Error((await r.text()).slice(0,350));let a=await r.json();reply=a.reply;personal=a.personal===true;positions[who]=a.stance;interjection=a.interjection;progress=a.progress}else{
const questionsEvidence=/enough evidence|insufficient|reasonable doubt|lack of evidence|\b(?:little|scant|thin) (?:evidence|proof)\b|\b(?:hardly any|barely any) (?:evidence|proof)\b/i.test(msg)
const prior=history.slice(0,-1).some(h=>h.to===j.name&&h.doc===cited&&h.text.toLowerCase()===msg.toLowerCase())
if(prior)reply='We have covered that point. Which other exhibit would help us test it?'
else if(practiceDoubt(msg)){
  reply=j.name==='Ruth'?'I was relying on Leah to identify Sam. With that gap, I couldn’t say he took the money.':"That leaves room for Sam to have been there without taking the cash. I couldn’t convict on that."
  positions[who]='Not guilty'
}
else if(questionsEvidence){
  reply=['What gave me pause was Leah recognising the jacket. How sure could she be of the person wearing it?','What can we actually infer from Sam’s badge entry?','Which exhibit makes the strongest case against Sam, in your view?','What can the two cash counts tell us about who took it?'][who]
}
else if(cited===j.doc){reply=j.reply;if(who===0)progress='identification';if(who===1)progress='access'}
else if(cited!==null)reply=['Leah says the person had their back to her. How sure can we be about who wore the jacket?','I accept Sam entered the corridor. What takes us from being there to taking cash?','Six jackets. Does anything else identify the wearer?','Sam gives a reason for being there. Can we check that account against the other exhibits?','The money was missing by nine. What places the loss closer to Sam’s visit?','Leah estimated her time. How much does your argument depend on those four minutes?'][cited]
else reply=j.reply+' Which exhibit would you put alongside that?'
if(!progress && !practiceDoubt(msg) && !questionsEvidence)interjection=practiceInterjection(history,who,reply)
}if(!Object.hasOwn(claimNotes,progress)||history.some(line=>line.name===j.name&&line.progress===progress))progress=null;history.push({name:j.name,text:reply,personal,progress,voteChange:previousVote!==positions[who]?previousVote+' → '+positions[who]:null});if(interjection){history.push(interjection);who=jurors.findIndex(person=>person.name===interjection.name)}cited=null;discuss()}catch(error){history.pop();log();$('#mode').textContent=(error.message||'Connection failed')+'. Your draft is ready to retry.'}finally{busy=false;$('#msg').readOnly=false;if(document.activeElement===document.body)$('#msg').focus({preventScroll:true});$('#send').disabled=$('#vote').disabled=$('#person').disabled=false}}
function finish(v){stage=4;const all=[v,...positions],unanimous=v!=='Undecided'&&all.every(x=>x===v),mine=history.filter(h=>h.name==='You'),supported=mine.find(h=>h.doc!=null);play.innerHTML=heading('05 / DEBRIEF',unanimous?'Verdict · '+v:'A hung jury')+'<p>'+votes.map(x=>all.filter(a=>a===x).length+' '+x.toLowerCase()).join(' · ')+'</p><h3>Your deliberation</h3><p>Your opening vote was '+initial.toLowerCase()+'. Your final vote was '+v.toLowerCase()+'.</p>';if(supported){play.innerHTML+='<blockquote>“'+esc(supported.text)+'”</blockquote><p>You attached '+docs[supported.doc][1].toLowerCase()+'. Compare your wording with the record below. How much of the claim can this exhibit establish on its own?</p><p><i>'+esc(docs[supported.doc][3])+'</i></p>'}else play.innerHTML+='<p>You reached a vote without attaching an exhibit. Try pairing the strongest claim with the exact line that supports it.</p>';play.innerHTML+='<p>One question worth revisiting: both the badge entry and Sam’s own account place Sam in the corridor. How much does the badge add to the disputed claim that Sam took the cash?</p>';button('Reopen the case',()=>location.reload(),play,'replay')}
fetch('/status').then(r=>r.json()).then(s=>{model=s.model;modelName=s.modelName||"deliberation";if(stage===2)$("#mode").textContent=model?'Live AI · '+modelName:'Authored practice mode'}).catch(()=>{});briefing()
