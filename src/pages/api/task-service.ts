import { Task } from "@/@types/Task";

export class TaskService {
  static readonly #LOCAL_STORAGE_KEY = "@modular-next-app-1.0";

  static create(task: Task) {
    const isBlank = {
      title: task.title.trim().length === 0,
      description: task.description.trim().length === 0,
    };

    const taskFields = Object.keys(task) as Array<keyof typeof isBlank>;

    taskFields.forEach((key) => {
      if (isBlank[key]) {
        throw new Error(`Field "${key}" is blank, please provide a value.`);
      }
    });

    const storedTasks = this.get();
    storedTasks.push(task);

    localStorage.setItem(this.#LOCAL_STORAGE_KEY, JSON.stringify(storedTasks));
  }

  static delete(taskToDelete: Task) {
    const tasks = this.get();
    const filteredTasks = tasks.filter(
      (task) =>
        task.title !== taskToDelete.title ||
        task.description !== taskToDelete.description
    );
    localStorage.setItem(
      this.#LOCAL_STORAGE_KEY,
      JSON.stringify(filteredTasks)
    );
  }

  static get(): Task[] {
    const rawTasks = localStorage.getItem(this.#LOCAL_STORAGE_KEY);
    return rawTasks ? JSON.parse(rawTasks) : [];
  }
}
