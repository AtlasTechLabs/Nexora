export default function SettingsPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">
        Settings
      </h1>

      <div className="space-y-6">
        <div className="rounded-xl bg-slate-900 p-6">
          <h2 className="text-lg font-semibold mb-2">
            Profile
          </h2>

          <p className="text-slate-400">
            Manage your account information.
          </p>
        </div>

        <div className="rounded-xl bg-slate-900 p-6">
          <h2 className="text-lg font-semibold mb-2">
            Notifications
          </h2>

          <p className="text-slate-400">
            Configure alerts and reminders.
          </p>
        </div>

        <div className="rounded-xl bg-slate-900 p-6">
          <h2 className="text-lg font-semibold mb-2">
            Security
          </h2>

          <p className="text-slate-400">
            Review login and security settings.
          </p>
        </div>
      </div>
    </div>
  );
}