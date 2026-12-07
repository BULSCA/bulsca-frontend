import type { PublicEntry, PublicLink } from '@/api/public/types'
import { eventDay, londonDay } from '@/utils/dates'
import { entryPath, safeHref } from '@/utils/links'

export function competitionDaysFromToday(entry: PublicEntry, now: Date): number {
  const day = eventDay(entry.date)
  return day ? (Date.parse(day) - Date.parse(londonDay(now))) / 86_400_000 : Infinity
}

export function featuredCompetition(entries: PublicEntry[], now: Date): PublicEntry | undefined {
  const ordered = entries
    .filter((entry) => entry.kind === 'competitions')
    .map((entry) => ({ entry, days: competitionDaysFromToday(entry, now) }))
    .filter(({ days }) => days >= -1 && Number.isFinite(days))
    .sort((a, b) => a.days - b.days || String(a.entry.id).localeCompare(String(b.entry.id)))
  return (ordered.find(({ days }) => days >= 0) || ordered[ordered.length - 1])?.entry
}

export function competitionHighlightLink(entry: PublicEntry, now: Date): PublicLink {
  const days = competitionDaysFromToday(entry, now)
  if (days === 0) return { label: 'Follow live', url: 'https://live.bulsca.co.uk' }
  if (days === -1 && entry.date) {
    const published = safeHref(entry.results_link?.url)
    const host = entry.title.replace(/\s+\d{4}$/, '')
    const date = eventDay(entry.date)!.split('-').reverse().join('-')
    return {
      label: 'Results',
      url: published || `https://results.bulsca.co.uk/resolve/${date}/${encodeURIComponent(host)}`,
    }
  }
  return { label: 'Competition information', url: entryPath(entry) }
}
