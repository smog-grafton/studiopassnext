import { poll, type Song } from '@/data/demo'

export type Round = {
  requested: Song | null
  vote: number | null
  call: boolean
  message: string
  handled: boolean
}
export const initial: Round = { requested: null, vote: null, call: false, message: '', handled: false }
export type Send = (patch: Partial<Round>) => void

// Use the largest remainders so the displayed percentages always add up to 100.
export function results(counts: number[]) {
  const total = counts.reduce((sum, count) => sum + count, 0)
  const ratios = counts.map((count) => (100 * count) / total)
  const percentages = ratios.map(Math.floor)
  const order = ratios
    .map((n, i) => ({ i, remainder: n - percentages[i] }))
    .sort((a, b) => b.remainder - a.remainder)
  const remaining = 100 - percentages.reduce((a, b) => a + b, 0)
  for (const { i } of order.slice(0, remaining)) percentages[i]++
  return percentages
}
export function pollTotals(vote: Round['vote']) {
  const counts = poll.options.map(({ votes }, i) => votes + Number(vote === i))
  return { percentages: results(counts), total: counts.reduce((a, b) => a + b, 0) }
}
export const studioReply = 'We hear you, Amina! Thanks for joining us.'
