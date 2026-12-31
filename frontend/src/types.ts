export interface Session {
  name: string
  roomId: string
}

export interface ChatMessage {
  id: string
  /** Identifies the browser tab that sent it; null for clients that send plain text. */
  senderId: string | null
  sender: string
  text: string
  sentAt: number
}

export type ConnectionStatus = 'connecting' | 'connected' | 'reconnecting'
