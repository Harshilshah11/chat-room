import { useState, type FormEvent } from 'react'
import { createId } from '../lib/id'
import type { Session } from '../types'

interface Props {
  onJoin: (session: Session) => void
}

export function JoinScreen({ onJoin }: Props) {
  const [name, setName] = useState('')
  const [roomId, setRoomId] = useState('')
  const canJoin = name.trim() !== '' && roomId.trim() !== ''

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (canJoin) onJoin({ name: name.trim(), roomId: roomId.trim() })
  }

  return (
    <main className="join">
      <form className="join-card" onSubmit={handleSubmit}>
        <h1>Socket Chat</h1>
        <p className="muted">Join a room, or create one and share its code.</p>

        <label htmlFor="name">Your name</label>
        <input
          id="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          maxLength={30}
          autoComplete="nickname"
          autoFocus
        />

        <label htmlFor="room">Room code</label>
        <div className="row">
          <input
            id="room"
            value={roomId}
            onChange={(event) => setRoomId(event.target.value.toUpperCase())}
            maxLength={30}
            autoComplete="off"
          />
          <button
            type="button"
            className="secondary"
            onClick={() => setRoomId(createId(6))}
          >
            Generate
          </button>
        </div>

        <button type="submit" disabled={!canJoin}>
          Join room
        </button>
      </form>
    </main>
  )
}
