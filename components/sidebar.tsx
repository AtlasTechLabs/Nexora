import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 min-h-screen p-6">
      <h1 className="text-2xl font-bold text-white mb-8">
        Nexora
      </h1>

      <nav className="space-y-4">
        <Link href="/dashboard" className="block text-slate-300 hover:text-white">
          Dashboard
        </Link>

        <Link href="/transactions" className="block text-slate-300 hover:text-white">
          Transactions
        </Link>

        <Link href="/budgets" className="block text-slate-300 hover:text-white">
          Budgets
        </Link>

        <Link href="/goals" className="block text-slate-300 hover:text-white">
          Goals
        </Link>

        <Link href="/insights" className="block text-slate-300 hover:text-white">
          Insights
        </Link>

        <Link href="/settings" className="block text-slate-300 hover:text-white">
          Settings
        </Link>
      </nav>
    </aside>
  );
}