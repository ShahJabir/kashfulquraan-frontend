import { NormalCard } from "./NormalCard";

interface FeeItem {
  category?: string;
  total?: string;
  amount: string;
}

interface FeeCardProps {
  title: string;
  description?: string;
  feeData: FeeItem[];
  headerColor?: "green" | "gold" | "brown" | "blue";
  className?: string;
}

export const FeeCard: React.FC<FeeCardProps> = ({
  title,
  description,
  feeData,
  headerColor = "green",
  className = "",
}) => {
  return (
    <NormalCard
      title={title}
      description={description}
      headerColor={headerColor}
      className={className}
    >
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-slate-300 dark:border-gray-600">
          <thead>
            <tr className="bg-slate-100 dark:bg-gray-700">
              <th className="border border-slate-300 dark:border-gray-600 p-3 text-left dark:text-gray-200">
                ক্রম
              </th>
              <th className="border border-slate-300 dark:border-gray-600 p-3 text-left dark:text-gray-200">
                খাতসমূহ
              </th>
              <th className="border border-slate-300 dark:border-gray-600 p-3 text-right dark:text-gray-200">
                টাকার পরিমাণ
              </th>
            </tr>
          </thead>
          <tbody>
            {feeData.map((fee, index) => (
              <tr
                key={index}
                className={
                  fee.total
                    ? "bg-green-50 dark:bg-green-900/30 font-bold"
                    : "hover:bg-slate-50 dark:hover:bg-gray-700"
                }
              >
                <td className="border border-slate-300 dark:border-gray-600 p-3 dark:text-gray-300">
                  {index + 1}
                </td>
                <td className="border border-slate-300 dark:border-gray-600 p-3 whitespace-pre-line dark:text-gray-300">
                  {fee.category || fee.total}
                </td>
                <td className="border border-slate-300 dark:border-gray-600 p-3 text-right font-semibold whitespace-pre-line dark:text-gray-300">
                  {fee.amount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </NormalCard>
  );
};

export default FeeCard;
