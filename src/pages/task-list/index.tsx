import { Task } from "@/@types/Task";
import { useEffect, useState } from "react";
import { TaskService } from "../api/task-service";

function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([]);

  function fetchTasks() {
    const storedTasks = TaskService.get();
    setTasks(storedTasks);
  }

  useEffect(() => fetchTasks(), []);

  return (
    <div className="flex flex-col gap-3 p-3">
      <h2 className="text-lg font-bold text-zinc-200">Tasks</h2>
      {tasks.map((task) => (
        <div
          key={`${task.title}-${task.description}`}
          className="flex flex-col gap-1 bg-zinc-800 rounded-md p-1"
        >
          <p className="font-mono text-zinc-300">{task.title}</p>
          <p className="font-mono text-sm  text-zinc-400">{task.description}</p>
        </div>
      ))}
    </div>
  );
}
export default TaskList;
