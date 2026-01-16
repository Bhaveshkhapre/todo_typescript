import { useState } from "react";
import type { FormEvent } from "react";

const InputContainer = ({
  handleSubmit,
}: {
  handleSubmit: (e: FormEvent<HTMLFormElement>, value: string) => void;
}) => {
  const [newTaskName, setNewTaskName] = useState("");

  return (
    <form
      onSubmit={(e) => {
        handleSubmit(e, newTaskName);
        setNewTaskName("");
      }}
      className="flex flex-col gap-4 bg-green-600 p-4 rounded-lg shadow-md"
    >
      {/* Label + Input */}
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-white">
          Enter your next task
        </label>

        <input
          type="text"
          value={newTaskName}
          onChange={(e) => setNewTaskName(e.target.value)}
          placeholder="e.g. Learn Tailwind CSS"
          className="rounded-md px-3 py-2 text-sm outline-none
                     border border-green-200
                     focus:ring-2 focus:ring-green-300"
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="bg-white text-green-700 font-semibold rounded-md py-2
                   hover:bg-green-100 transition"
      >
        ➕ Add Task
      </button>
    </form>
  );
};

export default InputContainer;
