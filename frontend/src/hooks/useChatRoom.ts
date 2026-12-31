import { useCallback, useEffect, useRef, useState } from 'react'
import { createId } from '../lib/id'
import { decodeMessage, encodeChat, encodeJoin } from '../lib/protocol'
import type { ChatMessage, ConnectionStatus, Session } from '../types'

const WS_URL: string =
  import.meta.env.VITE_WS_URL ?? `ws://${window.location.hostname}:8080`
const MAX_RETRY_DELAY_MS = 10_000

/** Joins a room for the lifetime of the component, reconnecting if the socket drops. */
export function useChatRoom({ name, roomId }: Session) {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [status, setStatus] = useState<ConnectionStatus>('connecting')
  const [clientId] = useState(() => createId())
  const socketRef = useRef<WebSocket | null>(null)

  useEffect(() => {
    let disposed = false
    let attempts = 0

    function connect() {
      const socket = new WebSocket(WS_URL)
      socketRef.current = socket

      socket.onopen = () => {
        attempts = 0
        socket.send(encodeJoin(roomId))
        setStatus('connected')
      }
      socket.onmessage = (event: MessageEvent<unknown>) => {
        if (disposed) return
        const message = decodeMessage(String(event.data))
        setMessages((previous) => [...previous, message])
      }
      // A failed connection fires "close" as well, so retries live only here.
      socket.onclose = () => {
        if (disposed) return
        setStatus('reconnecting')
        const delay = Math.min(1000 * 2 ** attempts, MAX_RETRY_DELAY_MS)
        attempts += 1
        timer = window.setTimeout(connect, delay)
      }
    }

    // Deferred so StrictMode's mount/unmount/mount doesn't open a throwaway socket.
    let timer = window.setTimeout(connect, 0)

    return () => {
      disposed = true
      window.clearTimeout(timer)
      // The server has no "leave" event; closing the socket leaves the room.
      socketRef.current?.close()
      socketRef.current = null
    }
  }, [roomId])

  /** Returns false if the message could not be sent. It appears once the server echoes it. */
  const sendMessage = useCallback(
    (text: string): boolean => {
      const socket = socketRef.current
      if (socket?.readyState !== WebSocket.OPEN) return false
      socket.send(
        encodeChat({
          id: createId(),
          senderId: clientId,
          sender: name,
          text,
          sentAt: Date.now(),
        }),
      )
      return true
    },
    [clientId, name],
  )

  return { messages, status, clientId, sendMessage }
}
