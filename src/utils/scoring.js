import { daysLeft, isClosed } from './dates'

export function scoreOpportunity(item, profile) {
  const interests = profile.interests || []
  const matching = item.tags.filter(tag => interests.some(i => i.toLowerCase() === tag.toLowerCase()))
  const yearMatch = !profile.year || item.years.includes(Number(profile.year))
  const score = matching.length * 3 + (yearMatch ? 1 : -5) + (daysLeft(item.deadline) <= 7 && !isClosed(item) ? 1 : 0) - (isClosed(item) ? 20 : 0)
  return { score, matching, yearMatch }
}
export function rankOpportunities(items, profile) {
  return [...items].map(item => ({ ...item, ...scoreOpportunity(item, profile) })).sort((a,b) => b.score-a.score)
}
