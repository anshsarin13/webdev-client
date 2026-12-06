import axios from "axios";

// The server URL comes from the environment, never a literal in components.
export const HTTP_SERVER =
  process.env.NEXT_PUBLIC_HTTP_SERVER ?? "http://localhost:4000";
const LAB6_API = `${HTTP_SERVER}/lab6`;
const TODOS_API = `${LAB6_API}/todos`;
const USERS_API = `${HTTP_SERVER}/api/users`;

export type Todo = {
  _id: string;
  title: string;
  description: string;
  completed: boolean;
};

export type Status = {
  server: string;
  database: string;
  name: string | null;
};

export type LabUser = {
  _id: string;
  username: string;
  firstName: string;
  lastName: string;
  role: string;
};

// Is the server running and connected to MongoDB?
export const fetchStatus = async (): Promise<Status> => {
  const { data } = await axios.get(`${LAB6_API}/status`);
  return data;
};

// Todos (stored in MongoDB)
export const fetchTodos = async (): Promise<Todo[]> => {
  const { data } = await axios.get(TODOS_API);
  return data;
};
export const fetchCompletedTodos = async (): Promise<Todo[]> => {
  const { data } = await axios.get(`${TODOS_API}?completed=true`);
  return data;
};
export const createTodo = async (todo: Partial<Todo>): Promise<Todo> => {
  const { data } = await axios.post(TODOS_API, todo);
  return data;
};
export const updateTodo = async (todo: Todo): Promise<Todo> => {
  const { data } = await axios.put(`${TODOS_API}/${todo._id}`, todo);
  return data;
};
export const deleteTodo = async (todo: Todo) => {
  await axios.delete(`${TODOS_API}/${todo._id}`);
};

// Users queries
export const findUsersByRole = async (role: string): Promise<LabUser[]> => {
  const { data } = await axios.get(USERS_API, { params: { role } });
  return data;
};
export const findUsersByName = async (name: string): Promise<LabUser[]> => {
  const { data } = await axios.get(USERS_API, { params: { name } });
  return data;
};
