"use client";
import { useState } from "react";
import * as client from "./client";

const buttonClass = "rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white";

export default function Connection() {
  const [status, setStatus] = useState<client.Status | null>(null);
  const [error, setError] = useState("");
  const check = async () => {
    try {
      setStatus(await client.fetchStatus());
      setError("");
    } catch (e) {
      setStatus(null);
      setError(`Could not reach the server or the database: ${String(e)}`);
    }
  };
  return (
    <div id="wd-lab6-connection">
      <h3>Connection</h3>
      <p>
        Server: <code>{client.HTTP_SERVER}</code>
      </p>
      <a
        id="wd-lab6-status-link"
        className="text-blue-700 underline"
        href={`${client.HTTP_SERVER}/lab6/status`}
      >
        Open /lab6/status
      </a>
      <div className="mt-2">
        <button id="wd-lab6-check-status" className={buttonClass} onClick={check}>
          Check connection
        </button>
      </div>
      {status && (
        <p id="wd-lab6-status">
          Server {status.server}, database {status.database}
          {status.name ? ` (${status.name})` : ""}
        </p>
      )}
      {error && <p className="text-red-700">{error}</p>}
      <hr />
    </div>
  );
}
