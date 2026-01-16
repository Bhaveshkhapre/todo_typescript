import type { Task } from "../App";
import TaskItem from "./TaskItem";

type TasksProps = {
  tasks: Task[];
  toggleDone: (id: string, done: boolean) => void;
  handleDelete: (id: string) => void;
};

const Tasks = ({ tasks, toggleDone, handleDelete }: TasksProps) => {
  return (
    <div className="flex flex-col gap-3 mt-4">
      {tasks.length > 0 ? (
        tasks.map((task) => (
          <TaskItem
            key={task.id}
            id={task.id}
            name={task.name}
            done={task.done}
            toggleDone={toggleDone}
            handleDelete={handleDelete}
          />
        ))
      ) : (
        <div className="flex items-center justify-center py-6 rounded-lg border border-dashed border-green-300 bg-green-50">
          <span className="text-sm text-green-600 font-medium">
            🌱 No tasks yet. Add one above!
          </span>
        </div>
      )}
    </div>
  );
};

export default Tasks;
