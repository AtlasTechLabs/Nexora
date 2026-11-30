export default function GoalsPage() {
  const goals = [
    {
      name: "Emergency Fund",
      progress: 75,
    },
    {
      name: "Arizona Trip",
      progress: 45,
    },
    {
      name: "New Computer",
      progress: 60,
    },
  ];

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">
        Savings Goals
      </h1>

      <div className="space-y-6">
        {goals.map((goal) => (
          <div
            key={goal.name}
            className="rounded-xl bg-slate-900 p-6"
          >
            <div className="flex justify-between mb-3">
              <span>{goal.name}</span>
              <span>{goal.progress}%</span>
            </div>

            <div className="h-3 bg-slate-700 rounded-full">
              <div
                className="h-3 bg-blue-500 rounded-full"
                style={{
                  width: `${goal.progress}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}