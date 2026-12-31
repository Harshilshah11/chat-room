const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

/** Random ID. Unlike crypto.randomUUID, this also works over plain http on a LAN. */
export function createId(length = 16): string {
  const bytes = crypto.getRandomValues(new Uint8Array(length))
  return Array.from(bytes, (byte) => ALPHABET[byte % ALPHABET.length]).join('')
}
