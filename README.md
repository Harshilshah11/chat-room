# Socket Chat

A simple real-time chat app with rooms: a WebSocket server (`ws`) and a React client.

- **Backend:** Node.js, TypeScript, `ws` (`src/`)
- **Frontend:** React, TypeScript, Vite (`frontend/`)

## Getting started

You need Node.js 22.12+ and TypeScript available as `tsc` (`npm install -g typescript`).

Start the backend on `ws://localhost:8080`:

```sh
npm install
npm run dev
```

In a second terminal, start the frontend on `http://localhost:5173`:

```sh
cd frontend
npm install
npm run dev
```

Open the page in two tabs, use a different name in each, and join the same room code.

## Configuration

By default the frontend connects to port 8080 on the host that served the page.
To use another server, copy `frontend/.env.example` to `frontend/.env` and set `VITE_WS_URL`.

## Frontend scripts

| Command           | What it does                         |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Dev server with hot reload           |
| `npm run build`   | Type-check and build to `dist/`      |
| `npm run lint`    | Lint with oxlint                     |
| `npm run preview` | Serve the production build locally   |

## WebSocket protocol

Client to server:

```json
{ "type": "join", "payload": { "roomId": "RED1" } }
{ "type": "chat", "payload": { "message": "any string" } }
```

Server to client: the `message` string, unchanged, sent to everyone in the room including the sender.

The server adds no sender information, so the frontend puts a JSON string in `message`
containing `id`, `senderId`, `sender`, `text` and `sentAt`. Plain text from other
clients still works and is shown as coming from "Unknown".

## Limitations

- Messages are not stored; you only see what is sent while you are connected.
- There is no authentication. Names are chosen by the client and can be impersonated.
