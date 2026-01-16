const SummaryItem = ({
  itemName,
  itemValue,
}: {
  itemName: string;
  itemValue: number;
}) => {
  return (
    <article className="w-40 bg-green-50 border border-green-200 rounded-lg px-3 py-2 flex items-center justify-between shadow-sm">
      <h3 className="text-sm font-semibold text-green-800">
        {itemName}
      </h3>

      <span className="min-w-[32px] text-center bg-green-600 text-white text-sm font-bold px-2 py-0.5 rounded-md">
        {itemValue}
      </span>
    </article>
  );
};

export default SummaryItem;
