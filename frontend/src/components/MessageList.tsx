import { useEffect, useRef } from 'react'
import type { ChatMessage } from '../types'

interface Props {
  messages: ChatMessage[]
  clientId: string
}

const NEAR_BOTTOM_PX = 80
const timeFormat = new Intl.DateTimeFormat(undefined, { timeStyle: 'short' })

export function MessageList({ messages, clientId }: Props) {
  const listRef = useRef<HTMLDivElement>(null)
  const stickToBottom = useRef(true)

  // Follow new messages, unless the user has scrolled up to read older ones.
  useEffect(() => {
    const list = listRef.current
    if (list && stickToBottom.current) list.scrollTop = list.scrollHeight
  }, [messages])

  function handleScroll() {
    const list = listRef.current
    if (!list) return
    stickToBottom.current =
      list.scrollHeight - list.scrollTop - list.clientHeight < NEAR_BOTTOM_PX
  }

  return (
    <div
      className="messages"
      ref={listRef}
      onScroll={handleScroll}
      role="log"
      aria-label="Messages"
      tabIndex={0}
    >
      {messages.length === 0 && (
        <p className="empty muted">
          No messages yet. Only messages sent while you are here will appear.
        </p>
      )}
      {messages.map((message) => {
        const isOwn = message.senderId === clientId
        return (
          <article
            key={message.id}
            className={isOwn ? 'message own' : 'message'}
          >
            <p className="meta">
              {isOwn ? 'You' : message.sender} ·{' '}
              {timeFormat.format(message.sentAt)}
            </p>
            <p className="bubble">{message.text}</p>
          </article>
        )
      })}
    </div>
  )
}
