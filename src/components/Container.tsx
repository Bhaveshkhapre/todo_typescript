import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  title?: string;
};

const Container = ({ children, title }: ContainerProps) => {
  return (
    <section className="bg-green-600 rounded-xl shadow-lg p-5">
      {title && (
        <h2 className="mb-3 text-lg sm:text-xl font-semibold text-white">
          {title}
        </h2>
      )}

      <div className="bg-white/10 rounded-lg p-3">
        {children}
      </div>
    </section>
  );
};

export default Container;
