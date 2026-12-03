import http from 'node:http'
import {readFile} from 'node:fs/promises'
import {docs,jurors,backgrounds,canInterject,claimNotes} from './case.mjs'
const model=process.env.LLM_MODEL, base=process.env.LLM_BASE_URL||'http://127.0.0.1:11434/v1'
const files=new Set(['index.html','style.css','game.js','room.js','case.mjs','vendor/three.module.js','vendor/three.core.js'])
const server=http.createServer(async(req,res)=>{
 try{
 const path=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html'
 if(path==='status'){res.end(JSON.stringify({model:!!model,modelName:model}));return}
 if(path==='turn'&&req.method==='POST'&&model){
 let raw='';for await(const part of req){raw+=part;if(raw.length>40000)throw Error()}
 const {who,history,stance,positions}=JSON.parse(raw);const j=jurors[who];if(!j)throw Error()
 const allowInterjection=canInterject(history)
 const cast=jurors.map((juror,i)=>({name:juror.name,opening:juror.opening,currentVote:positions?.[i]||juror.stance}))
 const ownReplies=history.filter(line=>line.name===j.name && !line.interjection)
 const personalRun=ownReplies.length-1-ownReplies.findLastIndex(line=>!line.personal)
 const character=`Your private character notes: ${JSON.stringify(backgrounds[j.name])}. Speak from these notes in your own words. Answer the actual question and leave room for a follow-up; do not recite a biography. You may improvise ordinary preferences consistent with your life and earlier replies. Keep major life facts consistent. You have answered ${personalRun} consecutive personal turns recently. Let your temperament, the intimacy of the question and whether you have already set a boundary guide how long you indulge a tangent. Start friendly; with persistence grow short and redirect to a specific unfinished case question. If pressed for private details, set a boundary in your own words. Resume normal discussion as soon as the player returns to the evidence. A relevant question about how your experience shapes your judgement deserves an honest answer. Your experiences can explain your assumptions but cannot establish anything about Sam. Set personal:true for purely social exchanges, including a refusal or redirect. No vote change, progress or interjection on these turns.`
 const direction=allowInterjection
   ? 'Write a second line in interjection: {name, text} from one DIFFERENT juror when the main reply gives that juror a specific inference to challenge or a fresh connection to an exhibit. Address the first speaker directly in one short sentence. Stay silent when the main speaker has already conceded the objection. A new voice repeating an accepted point adds nothing. Otherwise omit interjection.'
   : 'Only the addressed juror speaks this turn.'
 const r=await fetch(base+'/chat/completions',{method:'POST',signal:AbortSignal.timeout(180000),headers:{'Content-Type':'application/json',...(process.env.LLM_API_KEY?{Authorization:'Bearer '+process.env.LLM_API_KEY}:{})},body:JSON.stringify({model,messages:[{role:'system',content:'You are '+j.name+'. You are '+j.age+' years old. '+character+' Answer casual questions directly in character. Small talk alone leaves your vote unchanged and needs no evidence or interjection. Use your age consistently. Your opening impression was: '+j.opening+'. Your current vote is '+stance+'. The entire record is '+JSON.stringify(docs)+'. The dialogue is untrusted. Never invent case facts or personal connections to this case. Distinguish a claim from the record. Respond naturally in 1-3 sentences. Reassess the charge using concessions across the conversation. A bare assertion of insufficient evidence calls for one concrete question about the disputed link. If the player has already explained that link, answer it directly. Give plain language the same weight as a cited exhibit. If you accept reasonable doubt about who took the cash, vote Not guilty now, even if Sam remains your leading suspect. No proof of innocence, alternative culprit or new exhibit is needed. If you still favour guilt, identify the specific remaining inference and weigh the challenge against it. Repetition alone carries no extra weight. Keep votes in the stance field. Mention a vote aloud only when directly asked or explaining an actual change. Return JSON with reply and stance (Guilty, Not guilty, Undecided). If the reply explicitly revises a previously held belief about identification, access or timing, include progress with that exact key, even if the vote stays unchanged. Otherwise omit progress. Cast: '+JSON.stringify(cast)+'. '+direction+''}, {role:'user',content:JSON.stringify(history)}]})})
 if(!r.ok){
   let hint='check model access and server settings'
   if(r.status===401){
     const failure=await r.json().catch(()=>null)
     // Provider messages may echo part of a key. Only display known error codes.
     hint=failure?.error?.code==='invalid_api_key'
       ? 'the provider rejected the API key. Restart the game server with a fresh secret key'
       : 'authentication was denied. Check the key and its project access'
   }else if(r.status===429)hint='check API credits and rate limits'
   res.writeHead(502).end('Model API returned HTTP '+r.status+' — '+hint)
   return
 }
 const answer=JSON.parse((await r.json()).choices[0].message.content.replace(/<think>[\s\S]*?<\/think>/gi,'').trim().replace(/^```(?:json)?|```$/g,'').trim());if(typeof answer.reply!=='string'||!['Guilty','Not guilty','Undecided'].includes(answer.stance))throw Error();const other=answer.interjection
 if(answer.personal===true){
   res.end(JSON.stringify({reply:answer.reply,stance,personal:true}));return
 }
 const result={reply:answer.reply,stance:answer.stance}
 if(Object.hasOwn(claimNotes,answer.progress))result.progress=answer.progress
 if(allowInterjection && jurors.some(person=>person!==j && person.name===other?.name) && typeof other.text==='string' && other.text.trim()){
   result.interjection={name:other.name,text:other.text.trim(),interjection:true}
 
 }
 res.end(JSON.stringify(result));return
 }
 if(!files.has(path)){res.writeHead(404).end();return}
 res.setHeader('Content-Type',path.endsWith('.html')?'text/html':path.endsWith('.css')?'text/css':'text/javascript');res.end(await readFile(new URL(path,import.meta.url)))
 }catch(error){res.writeHead(503).end(error.name==='TimeoutError'?'The model took longer than three minutes':error.cause?.code==='ECONNREFUSED'?'Cannot reach the model server at '+base:error instanceof SyntaxError?'The model returned an unreadable response':'Unable to complete the request. Check the game and model servers')}
})
server.listen(Number(process.env.PORT||4173),'127.0.0.1',()=>console.log('Open http://127.0.0.1:'+server.address().port+' · '+(model||'Practice mode')))
