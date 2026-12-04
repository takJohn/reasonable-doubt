import {randomUUID} from 'node:crypto'
import {mkdir,readFile,readdir,rename,writeFile} from 'node:fs/promises'
import {join} from 'node:path'
import {homedir} from 'node:os'
import {exchangesWith} from './conversation-memory.mjs'

const root=process.env.RD_MEMORY_DIR || join(homedir(),'.reasonable-doubt','memories')
const uuid=/^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i
function profile(req){
  const id=req.headers.cookie?.match(/(?:^|;\s*)rd_player=([^;]+)/)?.[1]
  return id && uuid.test(id)?id:null
}
export async function saveMercer(req,res,body,names){
  const {sitting,history}=body
  if(!uuid.test(sitting)||!Array.isArray(history)||history.some(l=>typeof l?.text!=='string'||typeof l.name!=='string')){
    res.writeHead(400).end();return
  }
  const id=profile(req)??randomUUID()
  const directory=join(root,id)
  await mkdir(directory,{recursive:true,mode:0o700})
  const entries=Object.fromEntries(names.map(n=>[n,exchangesWith(history,n)]))
  const temp=join(directory,randomUUID()+'.tmp')
  await writeFile(temp,JSON.stringify({completedAt:Date.now(),entries}),{mode:0o600})
  await rename(temp,join(directory,sitting+'.json'))
  res.setHeader('Set-Cookie','rd_player='+id+'; Path=/; Max-Age=31536000; SameSite=Strict; HttpOnly')
  res.writeHead(204).end()
}
export async function pastExchanges(req,name){
  const id=profile(req)
  if(!id)return []
  const directory=join(root,id)
  let files
  try{files=await readdir(directory,{withFileTypes:true})}catch(e){if(e.code==='ENOENT')return [];throw e}
  const sittings=[]
  for(const file of files.filter(f=>f.isFile()&&f.name.endsWith('.json'))){
    const saved=JSON.parse(await readFile(join(directory,file.name),'utf8'))
    sittings.push({time:saved.completedAt??0,entries:(saved.entries??saved)[name]??[]})
  }
  return sittings.sort((a,b)=>a.time-b.time).flatMap(s=>s.entries)
}
