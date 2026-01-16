const TaskItem = ({
  name,
  done,
  id,
  toggleDone,
  handleDelete,
}: {
  name: string;
  done: boolean;
  id: string;
  toggleDone: (id: string, done: boolean) => void;
  handleDelete: (id: string) => void;
}) => {
  return (
    <div className="flex items-center justify-between bg-white px-4 py-2 rounded-lg shadow-sm border hover:shadow-md transition-all">
      {/* Left: Checkbox + Task Name */}
      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={done}
          onChange={() => toggleDone(id, !done)}
          className="w-4 h-4 accent-green-600"
        />

        <span
          className={`text-sm ${
            done
              ? "line-through text-gray-400"
              : "text-gray-800"
          }`}
        >
          {name}
        </span>
      </label>

      {/* Delete Button */}
      <button
        type="button"
        onClick={() => handleDelete(id)}
        className="text-xs font-medium px-3 py-1 rounded-md
                   bg-red-100 text-red-600
                   hover:bg-red-200
                   transition"
      >
        Delete
      </button>
    </div>
  );
};

export default TaskItem;
