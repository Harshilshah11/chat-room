import type { Session } from '../types'

const KEY = 'socket-chat:session'

/** sessionStorage survives a refresh but is separate per tab, so two tabs can be two users. */
export function loadSession(): Session | null {
  try {
    const value = JSON.parse(sessionStorage.getItem(KEY) ?? 'null')
    if (typeof value?.name === 'string' && typeof value?.roomId === 'string') {
      return { name: value.name, roomId: value.roomId }
    }
  } catch {
    // Corrupt or unavailable storage: start fresh.
  }
  return null
}

export function saveSession(session: Session | null): void {
  try {
    if (session) sessionStorage.setItem(KEY, JSON.stringify(session))
    else sessionStorage.removeItem(KEY)
  } catch {
    // Storage is optional; the app works without it.
  }
}
