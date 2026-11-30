import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen p-6">
      <h1 className="text-3xl font-bold mb-8">
        Nexora
      </h1>

      <nav className="space-y-4">
        <Link
          href="/dashboard"
          className="block rounded-lg px-3 py-2 hover:bg-slate-800"
        >
          Dashboard
        </Link>

        <Link
          href="/transactions"
          className="block rounded-lg px-3 py-2 hover:bg-slate-800"
        >
          Transactions
        </Link>

        <Link
          href="/budgets"
          className="block rounded-lg px-3 py-2 hover:bg-slate-800"
        >
          Budgets
        </Link>

        <Link
          href="/goals"
          className="block rounded-lg px-3 py-2 hover:bg-slate-800"
        >
          Goals
        </Link>

        <Link
          href="/insights"
          className="block rounded-lg px-3 py-2 hover:bg-slate-800"
        >
          Insights
        </Link>

        <Link
          href="/settings"
          className="block rounded-lg px-3 py-2 hover:bg-slate-800"
        >
          Settings
        </Link>
      </nav>
    </aside>
  );
}