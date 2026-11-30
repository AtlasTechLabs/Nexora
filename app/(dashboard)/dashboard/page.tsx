import DashboardCard from "@/components/DashboardCard";

export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-5xl font-bold">Dashboard</h1>

      <p className="mt-3 text-slate-400">
        Welcome back to Nexora.
      </p>

     <div className="mt-8 grid gap-6 md:grid-cols-4">
  <DashboardCard
    title="Total Balance"
    value="£12,500"
  />

  <DashboardCard
    title="Monthly Income"
    value="£3,200"
  />

  <DashboardCard
    title="Monthly Spending"
    value="£1,850"
  />

  <DashboardCard
    title="Savings Rate"
    value="42%"
  />
</div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl bg-slate-900 p-6">
          <h2 className="text-xl font-semibold">
            Recent Transactions
          </h2>

          <p className="mt-4 text-slate-400">
            No transactions yet.
          </p>
        </div>

        <div className="rounded-xl bg-slate-900 p-6">
          <h2 className="text-xl font-semibold">
            Savings Goals
          </h2>

          <p className="mt-4 text-slate-400">
            No goals created yet.
          </p>
        </div>
      </div>
    </div>
  );
}