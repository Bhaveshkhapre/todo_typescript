import type { Task } from "../App";
import SummaryItem from "./SummaryItem";

const Summary = ({ tasks }: { tasks: Task[] }) => {
  const total = tasks.length;
  const pending = tasks.filter((t) => !t.done).length;
  const done = tasks.filter((t) => t.done).length;

  return (
    <section className="mt-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
        <SummaryItem itemName="Total" itemValue={total} />
        <SummaryItem itemName="To do" itemValue={pending} />
        <SummaryItem itemName="Done" itemValue={done} />
      </div>
    </section>
  );
};

export default Summary;
