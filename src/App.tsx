import { useState } from "react";
import type { FormEvent } from "react";
import { v4 as uuidv4 } from "uuid";

import Container from "./components/Container";
import Input from "./components/Input";
import Summary from "./components/Summary";
import Tasks from "./components/Tasks";

export interface Task {
  name: string;
  done: boolean;
  id: string;
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>, value: string) => {
    e.preventDefault();
    if (!value.trim()) return;

    setTasks((prev) => [
      ...prev,
      {
        name: value,
        done: false,
        id: uuidv4(),
      },
    ]);
  };

  const toggleDoneTask = (id: string, done: boolean) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, done } : t
      )
    );
  };

  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <main className="min-h-screen bg-green-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8 flex flex-col gap-8">

        {/* App Title */}
        <h1 className="text-3xl font-bold text-center text-green-700">
          ✅ Todo App with Tailwind
        </h1>

        {/* Summary */}
        <Container title="Summary">
          <Summary tasks={tasks} />
        </Container>

        {/* Input */}
        <Container>
          <Input handleSubmit={handleSubmit} />
        </Container>

        {/* Tasks */}
        <Container title="Tasks">
          <Tasks
            tasks={tasks}
            toggleDone={toggleDoneTask}
            handleDelete={handleDeleteTask}
          />
        </Container>
      </div>
    </main>
  );
}

export default App;
