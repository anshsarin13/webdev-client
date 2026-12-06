"use client";
import { useState } from "react";
import * as client from "./client";

const buttonClass = "rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white";
const inputClass = "rounded border border-neutral-300 px-3 py-1.5";

export default function Users() {
  const [role, setRole] = useState("FACULTY");
  const [name, setName] = useState("");
  const [users, setUsers] = useState<client.LabUser[]>([]);
  const [error, setError] = useState("");

  const run = async (action: () => Promise<client.LabUser[]>) => {
    try {
      setUsers(await action());
      setError("");
    } catch (e) {
      setError(`Request failed: ${String(e)}`);
    }
  };

  return (
    <div id="wd-lab6-users">
      <h3>Users</h3>
      {error && <p className="text-red-700">{error}</p>}
      <div className="mb-2 flex items-center gap-2">
        <select
          id="wd-lab6-role"
          className={inputClass}
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="STUDENT">Student</option>
          <option value="FACULTY">Faculty</option>
          <option value="TA">TA</option>
          <option value="ADMIN">Admin</option>
        </select>
        <button
          id="wd-lab6-find-by-role"
          className={buttonClass}
          onClick={() => run(() => client.findUsersByRole(role))}
        >
          Find by role
        </button>
      </div>
      <div className="mb-3 flex items-center gap-2">
        <input
          id="wd-lab6-name"
          className={inputClass}
          placeholder="Part of a name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button
          id="wd-lab6-find-by-name"
          className={buttonClass}
          onClick={() => run(() => client.findUsersByName(name))}
        >
          Find by name
        </button>
      </div>
      <ul id="wd-lab6-user-list">
        {users.map((user) => (
          <li key={user._id}>
            {user.firstName} {user.lastName} ({user.username}, {user.role})
          </li>
        ))}
      </ul>
    </div>
  );
}
