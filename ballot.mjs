export function ballotReply(message, opening, current = opening) {
  const asksOpening = /\b(how did i vote|what did i (?:vote|choose)|my (?:opening|initial|first) (?:ballot|vote|position)|did i vote)\b/i.test(message)
  const asksCurrent = /\b(my (?:current )?(?:vote|position|stance)|where (?:do )?i stand|how do i vote|am i (?:still )?undecided)\b/i.test(message)
  if (!asksOpening && !asksCurrent) return null
  if (asksOpening) {
    const openingReply = 'Your opening vote was '+opening.toLowerCase()+'.'
    return opening === current ? openingReply : openingReply+' Your position now is '+current.toLowerCase()+'.'
  }
  return current === 'Undecided' ? 'You’re still weighing it up. Which part are you least sure about?' : 'Your current position is '+current.toLowerCase()+'.'
}
