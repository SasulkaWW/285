import { TasksRepository } from "./tasks.repository";
import { TasksController } from "./tasks.controller";

export class TasksModule {
  private readonly repository: TasksRepository;
  private readonly controller: TasksController;

  constructor() {
    this.repository = new TasksRepository();
    this.controller = new TasksController(this.repository);
  }
}