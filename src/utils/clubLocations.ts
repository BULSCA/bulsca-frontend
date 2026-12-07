import type { PublicEntry } from '@/api/public/types'

export function clubLocation(club: PublicEntry): [longitude: number, latitude: number] | null {
  const coordinates = club.location?.split(',').map((value) => value.trim())
  if (coordinates?.length !== 2 || !coordinates[0] || !coordinates[1]) return null
  const latitude = Number(coordinates[0])
  const longitude = Number(coordinates[1])
  if (
    !Number.isFinite(latitude) ||
    !Number.isFinite(longitude) ||
    Math.abs(latitude) > 85 ||
    Math.abs(longitude) > 180
  )
    return null
  return [longitude, latitude]
}
