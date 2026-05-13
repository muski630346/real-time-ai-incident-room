require("dotenv").config();
const http = require("http");
const { Server } = require("socket.io");

const app = require("./app");

const socketHandler = require("./sockets/socketHandler");

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

/*
========================
SOCKET HANDLER
========================
*/

socketHandler(io);

/*
========================
MAKE IO GLOBAL
========================
*/

app.set("io", io);

const PORT = 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});