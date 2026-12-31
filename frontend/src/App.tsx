import { useState } from 'react'
import { ChatRoom } from './components/ChatRoom'
import { JoinScreen } from './components/JoinScreen'
import { loadSession, saveSession } from './lib/session'
import type { Session } from './types'

export default function App() {
  const [session, setSession] = useState(loadSession)

  function changeSession(next: Session | null) {
    saveSession(next)
    setSession(next)
  }

  return session ? (
    <ChatRoom session={session} onLeave={() => changeSession(null)} />
  ) : (
    <JoinScreen onJoin={changeSession} />
  )
}
