export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium">Settings</h3>
        <p className="text-sm text-muted-foreground">
          Manage your account settings and preferences.
        </p>
      </div>
      <div className="border rounded-lg p-6 bg-white dark:bg-zinc-800">
        <h4 className="text-sm font-semibold mb-4">Account Information</h4>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-2 border-b">
            <span className="text-sm font-medium">Subscription Plan</span>
            <span className="text-sm bg-blue-100 text-blue-700 px-2.5 py-0.5 rounded-full dark:bg-blue-900/30 dark:text-blue-400">
              Free (Stripe integration removed)
            </span>
          </div>
          <div className="flex items-center justify-between py-2 border-b">
            <span className="text-sm font-medium">API Keys</span>
            <button className="text-sm text-blue-500 hover:underline">
              Generate new key
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
