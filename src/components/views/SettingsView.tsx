import React from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldCheck, Building2, Users, Bell, Mail, HardDrive, Plug, Lock, Save, Upload } from 'lucide-react';

export const SettingsView: React.FC = () => {
  const { companies, parks } = useApp();
  const [activeTab, setActiveTab] = React.useState('company');

  const tabs = [
    { id: 'company', label: 'Company Profile', icon: Building2 },
    { id: 'users', label: 'Users & Roles', icon: Users },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'email', label: 'Email Settings', icon: Mail },
    { id: 'storage', label: 'Storage', icon: HardDrive },
    { id: 'integrations', label: 'Integrations', icon: Plug },
    { id: 'security', label: 'Security', icon: Lock },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Settings</h1>
          <p className="text-sm text-slate-500 mt-1">Manage company settings, users, and integrations</p>
        </div>
        <button className="btn-primary">
          <Save className="w-4 h-4" /> Save Changes
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Tabs */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-slate-200 p-2 space-y-1">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-primary-800 text-white'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            {activeTab === 'company' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-slate-900">Company Profile</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Company Name</label>
                    <input type="text" className="input" defaultValue={companies[0]?.name} />
                  </div>
                  <div>
                    <label className="label">Plan</label>
                    <input type="text" className="input" defaultValue={companies[0]?.plan} disabled />
                  </div>
                  <div>
                    <label className="label">Contact Email</label>
                    <input type="email" className="input" placeholder="contact@company.com" />
                  </div>
                  <div>
                    <label className="label">Contact Phone</label>
                    <input type="tel" className="input" placeholder="+1 234 567 890" />
                  </div>
                </div>
                <div>
                  <label className="label">Address</label>
                  <textarea className="input" rows={3} placeholder="Company address..." />
                </div>
                <div>
                  <label className="label">Company Logo</label>
                  <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center">
                    <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                    <p className="text-sm text-slate-600">Click to upload or drag and drop</p>
                    <p className="text-xs text-slate-400 mt-1">PNG, JPG up to 2MB</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'users' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-slate-900">Users & Roles</h3>
                  <button className="btn-primary text-sm">Add User</button>
                </div>
                <div className="space-y-3">
                  {[
                    { name: 'Sarah Jenkins', email: 'admin@leginspect.com', role: 'Admin', status: 'Active' },
                    { name: 'Marcus Vance', email: 'marcus@universalthrills.com', role: 'Supervisor', status: 'Active' },
                    { name: 'Alex Carter', email: 'alex@leginspect.com', role: 'Engineer', status: 'Active' },
                  ].map((user, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-800 font-semibold">
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">{user.name}</p>
                          <p className="text-sm text-slate-500">{user.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-slate-600">{user.role}</span>
                        <span className="text-xs px-2 py-1 bg-emerald-100 text-emerald-700 rounded-full">{user.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-slate-900">Notification Settings</h3>
                <div className="space-y-4">
                  {[
                    { label: 'Email notifications for critical findings', desc: 'Send email when critical findings are detected' },
                    { label: 'Inspection due reminders', desc: 'Send reminders 24 hours before inspection due date' },
                    { label: 'Work order updates', desc: 'Notify when work orders are assigned or updated' },
                    { label: 'Maintenance alerts', desc: 'Alert when maintenance is overdue' },
                    { label: 'Report approvals', desc: 'Notify when reports are approved or rejected' },
                  ].map((setting, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                      <div>
                        <p className="font-medium text-slate-900">{setting.label}</p>
                        <p className="text-sm text-slate-500">{setting.desc}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked={idx < 3} className="sr-only peer" />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-800"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'email' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-slate-900">Email Settings</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">SMTP Host</label>
                    <input type="text" className="input" placeholder="smtp.gmail.com" />
                  </div>
                  <div>
                    <label className="label">SMTP Port</label>
                    <input type="text" className="input" placeholder="587" />
                  </div>
                  <div>
                    <label className="label">Email User</label>
                    <input type="email" className="input" placeholder="noreply@leginspect.com" />
                  </div>
                  <div>
                    <label className="label">Email Password</label>
                    <input type="password" className="input" placeholder="••••••••" />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'storage' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-slate-900">Storage Settings</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-slate-50 rounded-xl p-4">
                    <p className="text-sm text-slate-500">Total Storage</p>
                    <p className="text-2xl font-bold text-slate-900">50 GB</p>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-4">
                    <p className="text-sm text-slate-500">Used</p>
                    <p className="text-2xl font-bold text-amber-600">23.4 GB</p>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-4">
                    <p className="text-sm text-slate-500">Available</p>
                    <p className="text-2xl font-bold text-emerald-600">26.6 GB</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'integrations' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-slate-900">Integrations</h3>
                <div className="space-y-3">
                  {['Firebase', 'Stripe', 'Google Maps', 'Slack', 'Microsoft Teams'].map(integration => (
                    <div key={integration} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                      <div className="flex items-center gap-3">
                        <Plug className="w-5 h-5 text-slate-400" />
                        <span className="font-medium text-slate-900">{integration}</span>
                      </div>
                      <button className="px-4 py-2 bg-primary-800 text-white rounded-xl text-sm font-medium hover:bg-primary-700">
                        Connect
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-slate-900">Security Settings</h3>
                <div className="space-y-4">
                  {[
                    { label: 'Two-factor authentication', desc: 'Require 2FA for all users' },
                    { label: 'Session timeout', desc: 'Auto-logout after 30 minutes of inactivity' },
                    { label: 'IP whitelist', desc: 'Restrict access to specific IP addresses' },
                    { label: 'Password policy', desc: 'Enforce strong password requirements' },
                  ].map((setting, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                      <div>
                        <p className="font-medium text-slate-900">{setting.label}</p>
                        <p className="text-sm text-slate-500">{setting.desc}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked={idx < 2} className="sr-only peer" />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-800"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
