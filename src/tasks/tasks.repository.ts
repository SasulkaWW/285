import type { TaskType } from "./tasks.types";

export class TasksRepository {
  private readonly tasks: TaskType[] = [];

  public paginate(search?: string): TaskType[] {
    if (!!search && search.length > 3) {
      return [
        ...this.tasks.filter((task) =>
          task.title.toLowerCase().includes(search.toLowerCase()),
        ),
      ];
    }
    return [...this.tasks];
  }

  public findById(id: number): TaskType | undefined {
    return this.tasks.find((task) => task.id === id);
  }

  public create(title: string): TaskType {
    const task: TaskType = {
      id: this.nextId(),
      title,
      isCompleted: false,
    };

    this.tasks.push(task);

    return task;
  }

  public update(
    id: number,
    title?: string,
    isCompleted?: boolean,
  ): TaskType | undefined {
    const task = this.findById(id);

    if (!task) {
      return undefined;
    }

    if (title !== undefined) {
      task.title = title;
    }

    if (isCompleted !== undefined) {
      task.isCompleted = isCompleted;
    }

    return task;
  }

  public destroy(id: number): TaskType | undefined {
    const index = this.tasks.findIndex((task) => task.id === id);

    if (index === -1) {
      return undefined;
    }

    return this.tasks.splice(index, 1)[0];
  }

  private nextId(): number {
    if (this.tasks.length === 0) {
      return 1;
    }
    return Math.max(...this.tasks.map((item) => item.id)) + 1;
  }
}