export default function InsightsPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">
        Financial Insights
      </h1>

      <div className="space-y-6">
        <div className="rounded-xl bg-slate-900 p-6">
          <h2 className="text-lg font-semibold mb-2">
            Spending Trend
          </h2>

          <p className="text-slate-300">
            Your spending increased by 12% compared to last month.
          </p>
        </div>

        <div className="rounded-xl bg-slate-900 p-6">
          <h2 className="text-lg font-semibold mb-2">
            Savings Opportunity
          </h2>

          <p className="text-slate-300">
            Reducing dining expenses by £50 per month could save
            approximately £600 annually.
          </p>
        </div>

        <div className="rounded-xl bg-slate-900 p-6">
          <h2 className="text-lg font-semibold mb-2">
            Goal Forecast
          </h2>

          <p className="text-slate-300">
            At your current savings rate, your Emergency Fund goal
            could be reached in approximately 3 months.
          </p>
        </div>
      </div>
    </div>
  );
}