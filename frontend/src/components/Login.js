import { useState } from "react";
import { socket } from "../socket";

export default function Login({ setUser }) {
  const [username, setUsername] = useState("");

  const joinChat = () => {
    if (!username.trim()) return;

    socket.connect();
    socket.on("connect", () => {
      socket.emit("join", username);
      setUser(username);
    });
  };

  return (
    <div className="login-box">
      <h2>Enter Username</h2>
      <input
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <button onClick={joinChat}>Join</button>
    </div>
  );
}
