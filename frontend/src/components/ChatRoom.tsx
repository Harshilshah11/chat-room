import { useState } from 'react'
import { useChatRoom } from '../hooks/useChatRoom'
import type { ConnectionStatus, Session } from '../types'
import { MessageComposer } from './MessageComposer'
import { MessageList } from './MessageList'

interface Props {
  session: Session
  onLeave: () => void
}

const STATUS_LABEL: Record<ConnectionStatus, string> = {
  connecting: 'Connecting…',
  connected: 'Connected',
  reconnecting: 'Reconnecting…',
}

export function ChatRoom({ session, onLeave }: Props) {
  const { messages, status, clientId, sendMessage } = useChatRoom(session)
  const [copied, setCopied] = useState(false)

  async function copyRoomCode() {
    try {
      await navigator.clipboard.writeText(session.roomId)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      // Clipboard blocked: the code is still visible to copy by hand.
    }
  }

  return (
    <main className="chat">
      <header className="chat-header">
        <div className="chat-title">
          <h1>Room {session.roomId}</h1>
          <p className="muted" role="status">
            <span className={`dot ${status}`} aria-hidden="true" />
            {STATUS_LABEL[status]} · {session.name}
          </p>
        </div>
        <button type="button" className="secondary" onClick={copyRoomCode}>
          {copied ? 'Copied' : 'Copy code'}
        </button>
        <button type="button" className="secondary" onClick={onLeave}>
          Leave
        </button>
      </header>
      <MessageList messages={messages} clientId={clientId} />
      <MessageComposer disabled={status !== 'connected'} onSend={sendMessage} />
    </main>
  )
}
