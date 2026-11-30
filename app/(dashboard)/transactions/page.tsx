export default function TransactionsPage() {
  const transactions = [
    {
      date: "30 Nov 2026",
      description: "Salary",
      amount: "+£3,200",
    },
    {
      date: "29 Nov 2026",
      description: "Amazon",
      amount: "-£24.99",
    },
    {
      date: "28 Nov 2026",
      description: "Tesco",
      amount: "-£67.23",
    },
  ];

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">
        Transactions
      </h1>

      <div className="rounded-xl bg-slate-900 overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-800">
            <tr>
              <th className="p-4 text-left">Date</th>
              <th className="p-4 text-left">Description</th>
              <th className="p-4 text-right">Amount</th>
            </tr>
          </thead>

          <tbody>
            {transactions.map((transaction, index) => (
              <tr
                key={index}
                className="border-t border-slate-800"
              >
                <td className="p-4">
                  {transaction.date}
                </td>

                <td className="p-4">
                  {transaction.description}
                </td>

                <td
                  className={`p-4 text-right font-semibold ${
                    transaction.amount.startsWith("+")
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {transaction.amount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}