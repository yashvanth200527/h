export default function UserList({ users, currentUser, selectUser }) {
  return (
    <div>
      <h4>Online Users</h4>
      {users
        .filter((u) => u !== currentUser)
        .map((user) => (
          <div key={user}>
            <button onClick={() => selectUser(user)}>
              {user}
            </button>
          </div>
        ))}
    </div>
  );
}
