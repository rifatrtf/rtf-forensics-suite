import { compare, hash } from "bcryptjs"
import { query } from "./db"
import { getPoliceStationByValue, getPoliceStationsByDivision } from "./police-stations"

export async function verifyPassword(plainPassword: string, hashedPassword: string): Promise<boolean> {
  return compare(plainPassword, hashedPassword)
}

export async function hashPassword(password: string): Promise<string> {
  return hash(password, 10)
}

export async function getUserByUsername(username: string) {
  // Check if it's admin login
  if (username === "rifat_admin") {
    const result = await query("SELECT * FROM users WHERE username = $1 AND role = 'admin' AND is_active = true", [
      username,
    ])
    return (result.rows[0] as any) || null
  }

  // Check if it's a police station code
  const station = getPoliceStationByValue(username)
  if (station) {
    const result = await query("SELECT * FROM users WHERE username = $1 AND role = 'user' AND is_active = true", [
      username,
    ])

    // If user doesn't exist, create a default user for this station
    if (!result.rows[0]) {
      const hashedPassword = await hashPassword("admin123")
      const insertResult = await query(
        `INSERT INTO users (username, password_hash, email, role, is_active) 
         VALUES ($1, $2, $3, $4, true) 
         RETURNING *`,
        [username, hashedPassword, `${username}@police.gov.bd`, "user"],
      )
      return insertResult.rows[0] as any
    }

    return result.rows[0] as any
  }

  return null
}

export async function getUserById(userId: string) {
  const result = await query("SELECT id, username, email, role, is_active, created_at FROM users WHERE id = $1", [
    userId,
  ])
  return (result.rows[0] as any) || null
}

export async function getUserByPoliceStation(division: string, policeStation: string) {
  const station = getPoliceStationByValue(policeStation)

  if (!station) {
    return null
  }

  // Verify the station belongs to the specified division
  const stationsByDivision = getPoliceStationsByDivision()
  const divisionStations = stationsByDivision[division] || []
  const isValidCombination = divisionStations.some((s: any) => s.value === policeStation)

  if (!isValidCombination) {
    return null
  }

  const result = await query("SELECT * FROM users WHERE username = $1 AND role = 'user' AND is_active = true", [
    policeStation,
  ])

  // If user doesn't exist, create a default user for this station
  if (!result.rows[0]) {
    const hashedPassword = await hashPassword("admin123")
    const insertResult = await query(
      `INSERT INTO users (username, password_hash, email, role, is_active) 
       VALUES ($1, $2, $3, $4, true) 
       RETURNING *`,
      [policeStation, hashedPassword, `${policeStation}@police.gov.bd`, "user"],
    )
    return insertResult.rows[0] as any
  }

  return result.rows[0] as any
}
