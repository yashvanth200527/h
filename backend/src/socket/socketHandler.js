const User = require("../models/User");
const Message = require("../models/Message");

const onlineUsers = new Map(); 

module.exports = (io) => {
  io.on("connection", (socket) => {
    console.log("Socket connected:", socket.id);

    socket.on("join", async (username) => {
      onlineUsers.set(username, socket.id);

      await User.findOneAndUpdate(
        { username },
        { online: true, lastSeen: null },
        { upsert: true }
      );

      io.emit("onlineUsers", Array.from(onlineUsers.keys()));

      const pendingMessages = await Message.find({
        receiver: username,
        status: "SENT"
      });

      for (let msg of pendingMessages) {
        socket.emit("message", msg);
        msg.status = "DELIVERED";
        await msg.save();
      }
    });

    socket.on("sendMessage", async ({ sender, receiver, content }) => {
      const message = await Message.create({
        sender,
        receiver,
        content
      });

      const receiverSocketId = onlineUsers.get(receiver);
      if (receiverSocketId) {
        io.to(receiverSocketId).emit("message", message);
        message.status = "DELIVERED";
        await message.save();
      }
    });

    socket.on("disconnect", async () => {
      for (let [user, socketId] of onlineUsers.entries()) {
        if (socketId === socket.id) {
          onlineUsers.delete(user);
          await User.findOneAndUpdate(
            { username: user },
            { online: false, lastSeen: new Date() }
          );
        }
      }
      io.emit("onlineUsers", Array.from(onlineUsers.keys()));
    });
  });
};
