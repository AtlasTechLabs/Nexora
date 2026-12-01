import DashboardCard from "@/components/DashboardCard";

export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-5xl font-bold">
  Good Evening
</h1>

<p className="mt-3 text-slate-400">
  Welcome back to Nexora. Here's an overview of your finances.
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

<div className="mt-8 rounded-xl bg-slate-900 p-6">
  <h2 className="text-xl font-semibold mb-3">
    Financial Health
  </h2>

  <p className="text-slate-300">
    You're currently saving 42% of your monthly income and are on
    track to achieve your Emergency Fund goal within 3 months.
  </p>
</div>

     <div className="mt-8 grid gap-6 lg:grid-cols-2">
  <div className="rounded-xl bg-slate-900 p-6">
    <h2 className="text-xl font-semibold">
      Recent Transactions
    </h2>

    <div className="mt-4 space-y-3">
      <div className="flex justify-between">
        <span>Salary</span>
        <span className="text-green-400">
          +£3,200
        </span>
      </div>

      <div className="flex justify-between">
        <span>Amazon</span>
        <span className="text-red-400">
          -£24.99
        </span>
      </div>

      <div className="flex justify-between">
        <span>Tesco</span>
        <span className="text-red-400">
          -£67.23
        </span>
      </div>
    </div>
  </div>

  <div className="rounded-xl bg-slate-900 p-6">
    <h2 className="text-xl font-semibold">
      Goals Overview
    </h2>

    <div className="mt-4 space-y-3">
      <div>
        <div className="flex justify-between">
          <span>Emergency Fund</span>
          <span>75%</span>
        </div>

        <div className="h-2 bg-slate-700 rounded-full mt-2">
          <div
            className="h-2 bg-blue-500 rounded-full"
            style={{ width: "75%" }}
          />
        </div>
      </div>

      <div>
        <div className="flex justify-between">
          <span>Arizona Trip</span>
          <span>45%</span>
        </div>

        <div className="h-2 bg-slate-700 rounded-full mt-2">
          <div
            className="h-2 bg-blue-500 rounded-full"
            style={{ width: "45%" }}
          />
        </div>
      </div>
    </div>
  </div>
</div>
</div>  
  )
}