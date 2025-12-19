require("dotenv").config();
const http = require("http");
const { Server } = require("socket.io");

const app = require("./app");
const connectDB = require("./config/db");

const startServer = async () => {
  await connectDB();

  const server = http.createServer(app);
  const io = new Server(server, {
    cors: { origin: "*" }
  });

  require("./socket/socketHandler")(io);

  const PORT = process.env.PORT || 5000;
  server.listen(PORT, () =>
    console.log(`Server running on port ${PORT}`)
  );
};

startServer();
