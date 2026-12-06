"use client";
import { useEffect, useState } from "react";
import * as client from "./client";

const buttonClass = "rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white";
const dangerClass = "rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white";
const inputClass = "mb-2 block w-full max-w-sm rounded border border-neutral-300 px-3 py-1.5";

export default function Todos() {
  const [todos, setTodos] = useState<client.Todo[]>([]);
  const [title, setTitle] = useState("Todo from Ansh Sarin");
  const [error, setError] = useState("");

  // Run a request, show the list it gives back, and show an error if it fails.
  const run = async (action: () => Promise<client.Todo[] | void>) => {
    try {
      const result = await action();
      if (result) setTodos(result);
      setError("");
    } catch (e) {
      setError(`Request failed: ${String(e)}`);
    }
  };
  const reload = () => client.fetchTodos();

  useEffect(() => {
    client
      .fetchTodos()
      .then(setTodos)
      .catch((e) => setError(`Could not reach the server: ${String(e)}`));
  }, []);

  return (
    <div id="wd-lab6-todos">
      <h3>Lab 6 todos (Mongoose CRUD)</h3>
      {error && <p className="text-red-700">{error}</p>}
      <input
        id="wd-lab6-todo-title"
        className={inputClass}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <div className="mb-3 flex gap-2">
        <button
          id="wd-lab6-find-all"
          className={buttonClass}
          onClick={() => run(client.fetchTodos)}
        >
          Find all
        </button>
        <button
          id="wd-lab6-find-completed"
          className={buttonClass}
          onClick={() => run(client.fetchCompletedTodos)}
        >
          Find completed
        </button>
        <button
          id="wd-lab6-create-todo"
          className={buttonClass}
          onClick={() =>
            run(async () => {
              await client.createTodo({ title, description: "", completed: false });
              return reload();
            })
          }
        >
          Create
        </button>
      </div>
      <ul id="wd-lab6-todo-list">
        {todos.map((todo) => (
          <li key={todo._id} className="mb-2 flex items-center gap-2">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={(e) =>
                run(async () => {
                  await client.updateTodo({ ...todo, completed: e.target.checked });
                  return reload();
                })
              }
            />
            <span className={todo.completed ? "line-through" : ""}>{todo.title}</span>
            <button
              className={dangerClass}
              onClick={() =>
                run(async () => {
                  await client.deleteTodo(todo);
                  return reload();
                })
              }
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
      <hr />
    </div>
  );
}
