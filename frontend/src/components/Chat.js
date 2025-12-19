import { useEffect, useState } from "react";
import { socket } from "../socket";
import UserList from "./UserList";
import MessageList from "./MessageList";

export default function Chat({ user }) {
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [receiver, setReceiver] = useState(null);
  const [text, setText] = useState("");

  useEffect(() => {
    socket.on("onlineUsers", (users) => {
      setOnlineUsers(users);
    });

    socket.on("message", (message) => {
      setMessages((prev) => [...prev, message]);
    });

    return () => {
      socket.off("onlineUsers");
      socket.off("message");
      socket.disconnect();
    };
  }, []);

  const sendMessage = () => {
    if (!text || !receiver) return;

    // optimistic UI update
    setMessages((prev) => [
      ...prev,
      {
        _id: Date.now(),
        sender: user,
        receiver,
        content: text,
        status: "SENT"
      }
    ]);

    socket.emit("sendMessage", {
      sender: user,
      receiver,
      content: text
    });

    setText("");
  };

  return (
    <div className="app-container">
      {/* Sidebar */}
      <div className="sidebar">
        <h4>Online Users</h4>
        <UserList
          users={onlineUsers}
          currentUser={user}
          selectUser={setReceiver}
        />
      </div>

      {/* Chat Area */}
      <div className="chat-area">
        <div className="chat-header">
          <h3>Chat with: {receiver || "Select user"}</h3>
        </div>

        <div className="messages">
          <MessageList
            messages={messages.filter(
              (m) =>
                (m.sender === user && m.receiver === receiver) ||
                (m.sender === receiver && m.receiver === user)
            )}
            currentUser={user}
          />
        </div>

        <div className="chat-input">
          <input
            placeholder="Type a message"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button onClick={sendMessage}>Send</button>
        </div>
      </div>
    </div>
  );
}
