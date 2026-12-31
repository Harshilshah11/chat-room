import { WebSocketServer, WebSocket } from "ws";

const wss = new WebSocketServer({
    port: 8080
});

interface User {
    socket: WebSocket;
    room: string;
}

let userCount = 0;
let allSockets: User[] = [];

wss.on("connection", (socket) => {

    userCount++;
    console.log("User connected " + userCount);

    socket.on("message", (message) => {

        const parsedMessage = JSON.parse(message.toString());

        if (parsedMessage.type === "join") {
            allSockets.push({
                socket,
                room: parsedMessage.payload.roomId
            });
        }

        if (parsedMessage.type === "chat") {

            const currentUser = allSockets.find(
                x => x.socket === socket
            );

            if (!currentUser) return;

            const currentUserRoom = currentUser.room;

            for (let i = 0; i < allSockets.length; i++) {
                // @ts-ignore
                if (allSockets[i].room === currentUserRoom) {
                // @ts-ignore
                    allSockets[i].socket.send(
                        parsedMessage.payload.message
                    );
                }
            }
        }
    });

    // Execute when the user disconnects
    socket.on("close", () => {

        allSockets = allSockets.filter(
            user => user.socket !== socket
        );

        userCount--;

        console.log("User disconnected " + userCount);
    });
});