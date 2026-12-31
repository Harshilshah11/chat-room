# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Backend (repo root):

- `npm run dev`: compile with `tsc -b` and run `dist/index.js` on port 8080. No watch mode; restart after changes. Uses a globally installed `tsc`.

Frontend (`frontend/`, a separate npm package):

- `npm run dev`: Vite dev server on port 5173
- `npm run build`: type-check and build
- `npm run lint`: oxlint

There are no automated tests.

## Architecture

- `src/index.ts` is the whole backend: an in-memory list of `{ socket, room }`. It handles `join` and `chat`, and relays `payload.message` as a raw string to everyone in the room, including the sender.
- The server sends no acknowledgements, sender info, history or user lists.
- `frontend/src/lib/protocol.ts` is the only place that knows the wire format. It wraps each `ChatMessage` as JSON inside the `message` string, and falls back to plain text when decoding.
- `frontend/src/hooks/useChatRoom.ts` owns the socket: join on open, reconnect with backoff, close on unmount.
- `App.tsx` switches between `JoinScreen` and `ChatRoom` based on the session in `sessionStorage` (per tab).

## Gotchas

- Sent messages are shown only when the server echoes them. Don't also add them locally, or they will appear twice.
- There is no leave event. Close the socket to leave; sending `join` twice on one socket registers it twice and duplicates messages.
- The root `tsconfig.json` must keep `"include": ["src"]`, otherwise the backend build picks up `frontend/`.
- Backend imports are ESM (`nodenext`): relative imports need a `.js` extension.
