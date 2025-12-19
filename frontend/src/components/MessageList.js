export default function MessageList({ messages, currentUser }) {
  return (
    <>
      {messages.map((m) => (
        <div
          key={m._id}
          className={`message ${
            m.sender === currentUser ? "you" : "other"
          }`}
        >
          <div>{m.content}</div>
          <small>{m.status}</small>
        </div>
      ))}
    </>
  );
}
