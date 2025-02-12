import { FormEvent, useState } from "react";
import { isFeatureEnabled } from "../../utils/envCheck";
import { TaskService } from "../api/task-service";

function TaskCreator() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  function createTask(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      TaskService.create({ title, description });

      setTitle("");
      setDescription("");
      setError("");
    } catch (error: unknown) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("An unknown error occurred.");
      }
    }
  }

  return (
    <form className="p-3 flex flex-col gap-3" onSubmit={(e) => createTask(e)}>
      <h2 className="text-lg font-bold text-zinc-200">Create Task</h2>
      <label aria-labelledby="title-form">
        <p className="font-mono">Title</p>
        <input
          aria-label="title-form"
          type="text"
          className="px-1 rounded-sm bg-zinc-800 text-zinc-400 font-mono"
          onChange={({ target }) => setTitle(target.value)}
          value={title}
        ></input>
      </label>
      <label aria-labelledby="title-form">
        <p className="font-mono">Description</p>
        <input
          aria-label="title-form"
          type="text"
          className="px-1 rounded-sm bg-zinc-800 text-zinc-400 font-mono"
          onChange={({ target }) => setDescription(target.value)}
          value={description}
        ></input>
      </label>
      <button
        type="submit"
        className="font-mono w-fit bg-green-500 px-2 rounded-sm"
      >
        Submit
      </button>
      <span className="text-red-500 font-mono  text-xs">{error}</span>
    </form>
  );
}

export default TaskCreator;

export async function getServerSideProps() {
  return isFeatureEnabled("ENABLE_CREATE");
}
