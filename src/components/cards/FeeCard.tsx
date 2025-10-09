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
        <table className="w-full border-collapse border border-slate-300">
          <thead>
            <tr className="bg-slate-100">
              <th className="border border-slate-300 p-3 text-left">ক্রম</th>
              <th className="border border-slate-300 p-3 text-left">খাতসমূহ</th>
              <th className="border border-slate-300 p-3 text-right">
                টাকার পরিমাণ
              </th>
            </tr>
          </thead>
          <tbody>
            {feeData.map((fee, index) => (
              <tr
                key={index}
                className={
                  fee.total ? "bg-green-50 font-bold" : "hover:bg-slate-50"
                }
              >
                <td className="border border-slate-300 p-3">{index + 1}</td>
                <td className="border border-slate-300 p-3 whitespace-pre-line">
                  {fee.category || fee.total}
                </td>
                <td className="border border-slate-300 p-3 text-right font-semibold whitespace-pre-line">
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
