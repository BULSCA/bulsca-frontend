import { describe, expect, it } from 'vitest'
import { occasionForDay } from '@/services/occasions'

describe('holiday calendar', () => {
  it.each([
    ['2026-11-30', null],
    ['2026-12-01', 'christmas'],
    ['2026-12-31', 'christmas'],
    ['2027-01-01', 'new-year'],
    ['2027-01-02', null],
    ['2027-02-13', null],
    ['2027-02-14', 'valentines'],
    ['2027-02-15', null],
    ['2026-10-24', null],
    ['2026-10-25', 'halloween'],
    ['2026-10-31', 'halloween'],
    ['2026-11-01', null],
  ])('selects %s as %s', (day, occasion) => {
    expect(occasionForDay(day)).toBe(occasion)
  })

  it('moves the Easter window with Easter Sunday each year', () => {
    expect(occasionForDay('2026-03-21')).toBeNull()
    expect(occasionForDay('2026-03-22')).toBe('easter')
    expect(occasionForDay('2026-04-11')).toBe('easter')
    expect(occasionForDay('2026-04-12')).toBeNull()
    expect(occasionForDay('2027-03-13')).toBeNull()
    expect(occasionForDay('2027-03-14')).toBe('easter')
    expect(occasionForDay('2027-04-03')).toBe('easter')
    expect(occasionForDay('2027-04-04')).toBeNull()
  })

  it('uses both published Championships dates and preserves the legacy occasion priority', () => {
    const championship = { start_date: '2027-03-27', end_date: '2027-03-28' }
    expect(occasionForDay('2027-03-26', championship)).toBe('easter')
    expect(occasionForDay('2027-03-27', championship)).toBe('championships')
    expect(occasionForDay('2027-03-28', championship)).toBe('championships')
    expect(occasionForDay('2027-03-29', championship)).toBe('easter')
    expect(occasionForDay('2027-03-28')).toBe('easter')
    expect(occasionForDay('2027-02-14', { start_date: '2027-02-14', end_date: '2027-02-14' })).toBe(
      'valentines',
    )
  })
})
