import { Task } from "@/@types/Task";
import { useEffect, useState } from "react";
import { isFeatureEnabled } from "../../utils/envCheck";
import { TaskService } from "../api/task-service";

function TaskDelete() {
  const [tasks, setTasks] = useState<Task[]>([]);

  function fetchTasks() {
    const storedTasks = TaskService.get();
    setTasks(storedTasks);
  }

  function handleDelete(task: Task) {
    TaskService.delete(task);
    fetchTasks();
  }

  useEffect(() => fetchTasks(), []);

  return (
    <div className="flex flex-col gap-3 p-3">
      <h2 className="text-lg font-bold text-zinc-200">Delete Tasks</h2>
      {tasks.length === 0 ? (
        <p className="text-zinc-400">No tasks available.</p>
      ) : (
        tasks.map((task) => (
          <div
            key={`${task.title}-${task.description}`}
            className="flex flex-col gap-1 bg-zinc-800 rounded-md p-2"
          >
            <p className="font-mono text-zinc-300">{task.title}</p>
            <p className="font-mono text-sm text-zinc-400">
              {task.description}
            </p>
            <button
              className="mt-2 px-2 py-1 text-sm text-red-500 border border-red-500 rounded"
              onClick={() => handleDelete(task)}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default TaskDelete;

export async function getServerSideProps() {
  return isFeatureEnabled("ENABLE_DELETE");
}
