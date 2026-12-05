import {readFile, writeFile} from 'node:fs/promises'

const b64 = (buf, mime) => `data:${mime};base64,${buf.toString('base64')}`
const jsData = code => b64(Buffer.from(code, 'utf8'), 'text/javascript')

const rewriteImports = code => code
  .replace(/from\s+['"]\.\/vendor\/three\.module\.js['"]/g, "from 'three'")
  .replace(/from\s+['"]\.\/three\.core\.js['"]/g, "from 'three-core'")
  .replace(/from\s+['"]\.\/(small-talk|ballot|persuasion|conversation-memory|floorplan|sound|case)\.mjs['"]/g, "from '$1'")

const [
  html, css, threeCore, threeMod,
  smallTalk, ballot, persuasion, convMem, floorplan, sound, case1, gameJs, roomJs,
  fgPng, bgJpg, talkJpg, happyJpg, angryJpg
] = await Promise.all([
  readFile('index.html', 'utf8'),
  readFile('style.css', 'utf8'),
  readFile('vendor/three.core.js', 'utf8'),
  readFile('vendor/three.module.js', 'utf8'),
  readFile('small-talk.mjs', 'utf8'),
  readFile('ballot.mjs', 'utf8'),
  readFile('persuasion.mjs', 'utf8'),
  readFile('conversation-memory.mjs', 'utf8'),
  readFile('floorplan.mjs', 'utf8'),
  readFile('sound.mjs', 'utf8'),
  readFile('case.mjs', 'utf8'),
  readFile('game.js', 'utf8'),
  readFile('room.js', 'utf8'),
  readFile('room-fg.png'),
  readFile('room-bg.jpg'),
  readFile('room-talk.jpg'),
  readFile('room-happy.jpg'),
  readFile('room-angry.jpg')
])

const importMap = {
  imports: {
    'three-core': jsData(threeCore),
    'three': jsData(rewriteImports(threeMod)),
    'small-talk': jsData(rewriteImports(smallTalk)),
    'ballot': jsData(rewriteImports(ballot)),
    'persuasion': jsData(rewriteImports(persuasion)),
    'conversation-memory': jsData(rewriteImports(convMem)),
    'floorplan': jsData(rewriteImports(floorplan)),
    'sound': jsData(rewriteImports(sound)),
    'case': jsData(rewriteImports(case1))
  }
}

const safeInline = code => code.replace(/<\/script>/gi, '<\\/script>')

const inlinedGame = safeInline(rewriteImports(gameJs))
const inlinedRoom = safeInline(
  rewriteImports(roomJs)
    .replace(/['"]\.\/room-fg\.png['"]/g, JSON.stringify(b64(fgPng, 'image/png')))
    .replace(/['"]\.\/room-bg\.jpg['"]/g, JSON.stringify(b64(bgJpg, 'image/jpeg')))
    .replace(/['"]\.\/room-talk\.jpg['"]/g, JSON.stringify(b64(talkJpg, 'image/jpeg')))
    .replace(/['"]\.\/room-happy\.jpg['"]/g, JSON.stringify(b64(happyJpg, 'image/jpeg')))
    .replace(/['"]\.\/room-angry\.jpg['"]/g, JSON.stringify(b64(angryJpg, 'image/jpeg')))
)

const out = html
  .replace('<link rel="stylesheet" href="style.css">', `<style>${css}</style>`)
  .replace(
    '<script type="module" src="game.js"></script><script type="module" src="room.js"></script>',
    `<script type="importmap">${JSON.stringify(importMap)}</script><script type="module">${inlinedGame}</script><script type="module">${inlinedRoom}</script>`
  )

await writeFile('Reasonable-Doubt.html', out, 'utf8')
console.log(`Built Reasonable-Doubt.html (${(Buffer.byteLength(out) / 1024 / 1024).toFixed(2)} MB)`)
