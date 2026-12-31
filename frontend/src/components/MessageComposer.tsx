import { useState, type FormEvent } from 'react'

interface Props {
  disabled: boolean
  onSend: (text: string) => boolean
}

export function MessageComposer({ disabled, onSend }: Props) {
  const [text, setText] = useState('')

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const trimmed = text.trim()
    // Keep the draft if sending failed.
    if (!disabled && trimmed && onSend(trimmed)) setText('')
  }

  return (
    <form className="composer" onSubmit={handleSubmit}>
      <input
        aria-label="Message"
        placeholder="Type a message"
        value={text}
        onChange={(event) => setText(event.target.value)}
        maxLength={2000}
        autoComplete="off"
        autoFocus
      />
      <button type="submit" disabled={disabled || text.trim() === ''}>
        Send
      </button>
    </form>
  )
}
