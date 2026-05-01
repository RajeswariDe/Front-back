import { useEffect, useState } from "react";
import API from "./services/api";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const res = await API.get("/users");
    setUsers(res.data);
  };

  const addUser = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    await API.post("/users", { name });
    setName("");
    fetchUsers();
  };

  const deleteUser = async (id) => {
    await API.delete(`/users/${id}`);
    fetchUsers();
  };

  return (
    <div className="container">
      <h1>User Manager</h1>

      <form className="form" onSubmit={addUser}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter name"
        />
        <button type="submit">Add</button>
      </form>

      <div className="list">
        {users.length === 0 ? (
          <p className="empty">No users yet</p>
        ) : (
          users.map((user) => (
            <div key={user.id} className="card">
              <span>{user.name}</span>
              <button onClick={() => deleteUser(user.id)}>
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;