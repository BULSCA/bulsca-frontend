import type { ChampionshipCampaign } from '@/api/presentation'

export type Occasion =
  | 'christmas'
  | 'new-year'
  | 'valentines'
  | 'championships'
  | 'easter'
  | 'halloween'

const dayMs = 86_400_000

/** Gregorian Easter Sunday (Meeus/Jones/Butcher computus). */
function easterSunday(year: number) {
  const metonicCycle = year % 19
  const century = Math.floor(year / 100)
  const yearOfCentury = year % 100
  const leapCenturies = Math.floor(century / 4)
  const solarCorrection = Math.floor((century + 8) / 25)
  const lunarCorrection = Math.floor((century - solarCorrection + 1) / 3)
  const paschalMoon = (19 * metonicCycle + century - leapCenturies - lunarCorrection + 15) % 30
  const weekdayCorrection =
    (32 +
      2 * (century % 4) +
      2 * Math.floor(yearOfCentury / 4) -
      paschalMoon -
      (yearOfCentury % 4)) %
    7
  const rareCorrection = Math.floor(
    (metonicCycle + 11 * paschalMoon + 22 * weekdayCorrection) / 451,
  )
  const date = paschalMoon + weekdayCorrection - 7 * rareCorrection + 114
  return Date.UTC(year, Math.floor(date / 31) - 1, (date % 31) + 1)
}

export function occasionForDay(
  day: string,
  championship?: Pick<ChampionshipCampaign, 'start_date' | 'end_date'>,
): Occasion | null {
  const monthDay = day.slice(5)
  if (monthDay >= '12-01') return 'christmas'
  if (monthDay === '01-01') return 'new-year'
  if (monthDay === '02-14') return 'valentines'
  if (championship && day >= championship.start_date && day <= championship.end_date)
    return 'championships'

  const easter = easterSunday(Number(day.slice(0, 4)))
  const date = Date.parse(day)
  if (date >= easter - 14 * dayMs && date < easter + 7 * dayMs) return 'easter'
  if (monthDay >= '10-25' && monthDay < '11-01') return 'halloween'
  return null
}
