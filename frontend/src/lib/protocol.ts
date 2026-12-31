import type { ChatMessage } from '../types'
import { createId } from './id'

/**
 * The server relays `payload.message` to the room as an opaque string and adds
 * no sender information, so we put our own JSON envelope inside that string.
 */
export function encodeJoin(roomId: string): string {
  return JSON.stringify({ type: 'join', payload: { roomId } })
}

export function encodeChat(message: ChatMessage): string {
  return JSON.stringify({
    type: 'chat',
    payload: { message: JSON.stringify(message) },
  })
}

function isChatMessage(value: unknown): value is ChatMessage {
  if (typeof value !== 'object' || value === null) return false
  const m = value as Record<string, unknown>
  return (
    typeof m.id === 'string' &&
    (typeof m.senderId === 'string' || m.senderId === null) &&
    typeof m.sender === 'string' &&
    typeof m.text === 'string' &&
    typeof m.sentAt === 'number'
  )
}

/** Anything that isn't our envelope (e.g. sent from Postman) is shown as plain text. */
export function decodeMessage(raw: string): ChatMessage {
  try {
    const value: unknown = JSON.parse(raw)
    if (isChatMessage(value)) return value
  } catch {
    // Not JSON: fall through to plain text.
  }
  return {
    id: createId(),
    senderId: null,
    sender: 'Unknown',
    text: raw,
    sentAt: Date.now(),
  }
}
