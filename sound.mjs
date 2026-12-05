// Subtle Web Audio API room ambience and tactile courtroom foley (zero dependencies).
export function createSound(stage = 'stage1') {
  let ctx = null, master = null, ambientGain = null, tickTimer = null, dropTimer = null
  let muted = false, started = false
  try { muted = localStorage.getItem('rd_muted') === '1' } catch {}

  function noiseBuffer(ac, seconds = 2.5) {
    const len = Math.floor(ac.sampleRate * seconds)
    const buf = ac.createBuffer(1, len, ac.sampleRate)
    const ch = buf.getChannelData(0)
    let b0 = 0, b1 = 0, b2 = 0
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1
      b0 = 0.997 * b0 + w * 0.029
      b1 = 0.985 * b1 + w * 0.032
      b2 = 0.950 * b2 + w * 0.048
      ch[i] = (b0 + b1 + b2 + w * 0.08) * 0.35
    }
    return buf
  }

  function ensure() {
    if (ctx) {
      if (ctx.state === 'suspended' && !muted && !document.hidden) ctx.resume().catch(() => {})
      return ctx
    }
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return null
    ctx = new AC()
    master = ctx.createGain()
    master.gain.value = muted ? 0 : 1
    master.connect(ctx.destination)
    startAmbience()
    started = true
    return ctx
  }

  function startAmbience() {
    if (!ctx || !master) return
    ambientGain = ctx.createGain()
    ambientGain.gain.setValueAtTime(0.0001, ctx.currentTime)
    ambientGain.gain.exponentialRampToValueAtTime(stage === 'stage2' ? 0.11 : 0.045, ctx.currentTime + 1.6)
    ambientGain.connect(master)

    const src = ctx.createBufferSource()
    src.buffer = noiseBuffer(ctx, 4)
    src.loop = true

    const filter = ctx.createBiquadFilter()
    if (stage === 'stage2') {
      // Soft rain against glass windows
      filter.type = 'bandpass'
      filter.frequency.value = 950
      filter.Q.value = 0.55
      const lfo = ctx.createOscillator()
      const lfoGain = ctx.createGain()
      lfo.frequency.value = 0.08
      lfoGain.gain.value = 220
      lfo.connect(lfoGain).connect(filter.frequency)
      lfo.start()
      // Occasional delicate raindrop ping on glass
      dropTimer = setInterval(() => {
        if (!ctx || muted || document.hidden || ctx.state !== 'running' || Math.random() > 0.35) return
        const t = ctx.currentTime
        const o = ctx.createOscillator()
        const g = ctx.createGain()
        o.type = 'sine'
        o.frequency.setValueAtTime(1600 + Math.random() * 1400, t)
        o.frequency.exponentialRampToValueAtTime(700 + Math.random() * 400, t + 0.045)
        g.gain.setValueAtTime(0.0001, t)
        g.gain.linearRampToValueAtTime(0.007, t + 0.004)
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05)
        o.connect(g).connect(master)
        o.start(t); o.stop(t + 0.06)
      }, 650)
    } else if (stage === 'stage3') {
      // Quiet late-evening room tone with gentle distant city hum
      filter.type = 'lowpass'
      filter.frequency.value = 260
      ambientGain.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 1.6)
    } else {
      // Warm hushed wood-panelled room tone + very quiet distant wall clock tick
      filter.type = 'lowpass'
      filter.frequency.value = 340
      let tock = false
      tickTimer = setInterval(() => {
        if (!ctx || muted || document.hidden || ctx.state !== 'running') return
        const t = ctx.currentTime
        const o = ctx.createOscillator()
        const g = ctx.createGain()
        o.type = 'triangle'
        o.frequency.setValueAtTime(tock ? 740 : 880, t)
        o.frequency.exponentialRampToValueAtTime(220, t + 0.018)
        g.gain.setValueAtTime(0.0001, t)
        g.gain.linearRampToValueAtTime(0.008, t + 0.002)
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.022)
        o.connect(g).connect(master)
        o.start(t); o.stop(t + 0.026)
        tock = !tock
      }, 1000)
    }
    src.connect(filter).connect(ambientGain)
    src.start()
  }

  function paper() {
    if (muted) return
    const ac = ensure(); if (!ac) return
    const t = ac.currentTime
    const src = ac.createBufferSource()
    src.buffer = noiseBuffer(ac, 0.25)
    const bp = ac.createBiquadFilter()
    bp.type = 'bandpass'; bp.frequency.setValueAtTime(2100, t); bp.Q.value = 1.1
    const g = ac.createGain()
    g.gain.setValueAtTime(0.0001, t)
    g.gain.linearRampToValueAtTime(0.085, t + 0.018)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.11)
    src.connect(bp).connect(g).connect(master)
    src.start(t); src.stop(t + 0.13)
  }

  function clip() {
    if (muted) return
    const ac = ensure(); if (!ac) return
    const t = ac.currentTime
    const o = ac.createOscillator()
    const g = ac.createGain()
    o.type = 'sine'
    o.frequency.setValueAtTime(1480, t)
    o.frequency.exponentialRampToValueAtTime(980, t + 0.035)
    g.gain.setValueAtTime(0.0001, t)
    g.gain.linearRampToValueAtTime(0.04, t + 0.004)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.045)
    o.connect(g).connect(master)
    o.start(t); o.stop(t + 0.05)
  }

  function tone(freq, dur, vol, delay = 0, type = 'sine') {
    if (muted) return
    const ac = ensure(); if (!ac) return
    const t = ac.currentTime + delay
    const o = ac.createOscillator()
    const g = ac.createGain()
    o.type = type
    o.frequency.setValueAtTime(freq, t)
    g.gain.setValueAtTime(0.0001, t)
    g.gain.linearRampToValueAtTime(vol, t + 0.012)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    o.connect(g).connect(master)
    o.start(t); o.stop(t + dur + 0.02)
  }

  function reply(mood = 'talking') {
    if (muted) return
    if (mood === 'angry') {
      // Muffled low wood knock
      tone(135, 0.14, 0.06, 0, 'triangle')
      tone(98, 0.18, 0.045, 0.03, 'sine')
    } else if (mood === 'happy') {
      // Warm understated two-note felt chime
      tone(440, 0.28, 0.028, 0, 'sine')
      tone(554.37, 0.36, 0.024, 0.07, 'sine')
    } else {
      // Soft presence cue
      tone(330, 0.16, 0.018, 0, 'sine')
    }
  }

  function voteFlip() {
    if (muted) return
    tone(196, 0.35, 0.045, 0, 'triangle')
    tone(293.66, 0.45, 0.032, 0.06, 'sine')
    tone(392, 0.55, 0.024, 0.12, 'sine')
  }

  function verdict(unanimous) {
    if (muted) return
    if (unanimous) {
      tone(220, 0.7, 0.04, 0, 'sine')
      tone(277.18, 0.75, 0.03, 0.08, 'sine')
      tone(329.63, 0.85, 0.028, 0.16, 'sine')
    } else {
      tone(220, 0.65, 0.038, 0, 'sine')
      tone(261.63, 0.75, 0.026, 0.1, 'sine')
    }
  }

  function setMuted(next) {
    muted = Boolean(next)
    try { localStorage.setItem('rd_muted', muted ? '1' : '0') } catch {}
    if (!muted) ensure()
    if (master && ctx) master.gain.setTargetAtTime(muted ? 0 : 1, ctx.currentTime, 0.08)
  }

  function mountToggle() {
    const header = document.querySelector('header')
    if (!header || header.querySelector('#sound-toggle')) return
    const btn = document.createElement('button')
    btn.id = 'sound-toggle'
    btn.type = 'button'
    const draw = () => {
      btn.setAttribute('aria-pressed', String(!muted))
      btn.setAttribute('aria-label', muted ? 'Unmute room sound' : 'Mute room sound')
      btn.title = muted ? 'Turn room sound on' : 'Mute room sound'
      btn.innerHTML = muted
        ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="m22 9-6 6m0-6 6 6"/></svg>'
        : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>'
    }
    btn.onclick = () => { setMuted(!muted); draw(); if (!muted) clip() }
    draw()
    header.append(btn)
  }

  const unlock = () => { if (!started && !muted) ensure() }
  window.addEventListener('pointerdown', unlock, { once: true })
  window.addEventListener('keydown', unlock, { once: true })
  document.addEventListener('visibilitychange', () => {
    if (!ctx) return
    if (document.hidden) ctx.suspend().catch(() => {})
    else if (!muted) ctx.resume().catch(() => {})
  })
  mountToggle()

  return { paper, clip, reply, voteFlip, verdict }
}
