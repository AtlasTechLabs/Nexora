export default function BudgetsPage() {
  const budgets = [
    {
      category: "Food",
      spent: 320,
      limit: 500,
    },
    {
      category: "Transport",
      spent: 120,
      limit: 250,
    },
    {
      category: "Entertainment",
      spent: 180,
      limit: 300,
    },
  ];

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">
        Budgets
      </h1>

      <div className="space-y-6">
        {budgets.map((budget) => {
          const percent = Math.round(
            (budget.spent / budget.limit) * 100
          );

          return (
            <div
              key={budget.category}
              className="rounded-xl bg-slate-900 p-6"
            >
              <div className="flex justify-between mb-2">
                <span>{budget.category}</span>

                <span>
                  £{budget.spent} / £{budget.limit}
                </span>
              </div>

              <div className="h-3 bg-slate-700 rounded-full">
                <div
                  className="h-3 bg-blue-500 rounded-full"
                  style={{
                    width: `${percent}%`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}