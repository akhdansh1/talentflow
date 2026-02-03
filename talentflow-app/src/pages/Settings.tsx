import { User, Bell, Shield, Database, Palette, Globe } from 'lucide-react';

const Settings = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 font-display">Settings</h1>
        <p className="text-slate-600 mt-1">
          Manage your account preferences and system configuration
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Settings Menu */}
        <div className="card p-4">
          <nav className="space-y-2">
            <button className="w-full flex items-center gap-3 px-4 py-3 bg-blue-50 text-primary rounded-lg font-medium">
              <User className="h-5 w-5" />
              Profile
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 rounded-lg text-slate-700">
              <Bell className="h-5 w-5" />
              Notifications
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 rounded-lg text-slate-700">
              <Shield className="h-5 w-5" />
              Security
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 rounded-lg text-slate-700">
              <Database className="h-5 w-5" />
              Data & Privacy
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 rounded-lg text-slate-700">
              <Palette className="h-5 w-5" />
              Appearance
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 rounded-lg text-slate-700">
              <Globe className="h-5 w-5" />
              Language & Region
            </button>
          </nav>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Settings */}
          <div className="card p-6">
            <h3 className="text-lg font-bold text-slate-900 font-display mb-6">
              Profile Information
            </h3>

            <div className="space-y-4">
              <div className="flex items-center gap-4 mb-6">
                <div className="h-20 w-20 rounded-full bg-gradient-to-br from-primary-light to-primary flex items-center justify-center text-white font-bold text-2xl">
                  JD
                </div>
                <button className="btn-secondary">Change Photo</button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    defaultValue="Jane"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    defaultValue="Doe"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    defaultValue="jane.doe@talentflow.com"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Job Title
                  </label>
                  <input
                    type="text"
                    defaultValue="HR Manager"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="pt-4">
                <button className="btn-primary">Save Changes</button>
              </div>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="card p-6">
            <h3 className="text-lg font-bold text-slate-900 font-display mb-6">
              Notification Preferences
            </h3>

            <div className="space-y-4">
              {[
                { label: 'Email notifications', description: 'Receive email updates about workforce changes' },
                { label: 'Forecast alerts', description: 'Get notified when forecasts are updated' },
                { label: 'Approval requests', description: 'Alerts for pending approval requests' },
                { label: 'Weekly summary', description: 'Receive weekly workforce summary reports' },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                  <div>
                    <p className="font-medium text-slate-900">{item.label}</p>
                    <p className="text-sm text-slate-600">{item.description}</p>
                  </div>
                  <label className="relative inline-block w-12 h-6">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-12 h-6 bg-slate-300 peer-checked:bg-primary rounded-full peer-checked:after:translate-x-6 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Security Settings */}
          <div className="card p-6">
            <h3 className="text-lg font-bold text-slate-900 font-display mb-6">
              Security
            </h3>

            <div className="space-y-4">
              <button className="w-full text-left p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                <p className="font-medium text-slate-900">Change Password</p>
                <p className="text-sm text-slate-600 mt-1">Update your account password</p>
              </button>

              <button className="w-full text-left p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                <p className="font-medium text-slate-900">Two-Factor Authentication</p>
                <p className="text-sm text-slate-600 mt-1">Add an extra layer of security</p>
              </button>

              <button className="w-full text-left p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                <p className="font-medium text-slate-900">Active Sessions</p>
                <p className="text-sm text-slate-600 mt-1">Manage your logged-in devices</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
