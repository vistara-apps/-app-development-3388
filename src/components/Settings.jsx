import React, { useState } from 'react'
import { User, CreditCard, Bell, Shield, Link, Trash2, Save } from 'lucide-react'

export default function Settings() {
  const [activeSection, setActiveSection] = useState('profile')
  const [notifications, setNotifications] = useState({
    newSales: true,
    productApproval: true,
    weeklyReport: false,
    marketing: false
  })

  const sections = [
    { id: 'profile', name: 'Profile', icon: User },
    { id: 'billing', name: 'Billing', icon: CreditCard },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'security', name: 'Security', icon: Shield },
    { id: 'integrations', name: 'Integrations', icon: Link },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white">Settings</h1>
        <p className="text-gray-400 mt-1">Manage your account preferences and integrations.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Settings Navigation */}
        <div className="lg:col-span-1">
          <nav className="space-y-1">
            {sections.map(section => {
              const Icon = section.icon
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                    activeSection === section.id
                      ? 'bg-purple-accent text-white'
                      : 'text-gray-300 hover:text-white hover:bg-gray-700'
                  }`}
                >
                  <Icon className="w-5 h-5 mr-3" />
                  {section.name}
                </button>
              )
            })}
          </nav>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-3">
          {activeSection === 'profile' && (
            <div className="space-y-6">
              <div className="bg-dark-surface p-6 rounded-lg border border-gray-700">
                <h3 className="text-lg font-semibold text-white mb-4">Profile Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      defaultValue="Alex Johnson"
                      className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-purple-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      defaultValue="alex@example.com"
                      className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-purple-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      X (Twitter) Handle
                    </label>
                    <input
                      type="text"
                      defaultValue="@alexcodes"
                      className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-purple-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Time Zone
                    </label>
                    <select className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-purple-accent">
                      <option>UTC-5 (Eastern Time)</option>
                      <option>UTC-8 (Pacific Time)</option>
                      <option>UTC+0 (GMT)</option>
                    </select>
                  </div>
                </div>
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Bio
                  </label>
                  <textarea
                    rows={3}
                    defaultValue="Software developer and content creator passionate about AI and productivity."
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-purple-accent"
                  />
                </div>
                <div className="flex justify-end mt-6">
                  <button className="bg-purple-accent hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center">
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'billing' && (
            <div className="space-y-6">
              <div className="bg-dark-surface p-6 rounded-lg border border-gray-700">
                <h3 className="text-lg font-semibold text-white mb-4">Current Plan</h3>
                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg">
                  <div>
                    <h4 className="text-white font-semibold">Pro Plan</h4>
                    <p className="text-purple-100 text-sm">Unlimited products & advanced analytics</p>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold text-2xl">$15</p>
                    <p className="text-purple-100 text-sm">per month</p>
                  </div>
                </div>
                <div className="mt-4 flex space-x-3">
                  <button className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                    Change Plan
                  </button>
                  <button className="text-red-400 hover:text-red-300 px-4 py-2 rounded-lg font-medium transition-colors">
                    Cancel Subscription
                  </button>
                </div>
              </div>

              <div className="bg-dark-surface p-6 rounded-lg border border-gray-700">
                <h3 className="text-lg font-semibold text-white mb-4">Payment Method</h3>
                <div className="flex items-center justify-between p-4 bg-gray-800 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-6 bg-blue-600 rounded flex items-center justify-center">
                      <span className="text-white text-xs font-bold">VISA</span>
                    </div>
                    <div>
                      <p className="text-white font-medium">•••• •••• •••• 4242</p>
                      <p className="text-gray-400 text-sm">Expires 12/25</p>
                    </div>
                  </div>
                  <button className="text-purple-400 hover:text-purple-300 font-medium">
                    Update
                  </button>
                </div>
              </div>

              <div className="bg-dark-surface p-6 rounded-lg border border-gray-700">
                <h3 className="text-lg font-semibold text-white mb-4">Billing History</h3>
                <div className="space-y-3">
                  {[
                    { date: '2024-01-01', amount: '$15.00', status: 'Paid' },
                    { date: '2023-12-01', amount: '$15.00', status: 'Paid' },
                    { date: '2023-11-01', amount: '$15.00', status: 'Paid' },
                  ].map((invoice, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
                      <div>
                        <p className="text-white font-medium">{invoice.date}</p>
                        <p className="text-gray-400 text-sm">Monthly subscription</p>
                      </div>
                      <div className="text-right">
                        <p className="text-white font-medium">{invoice.amount}</p>
                        <p className="text-green-400 text-sm">{invoice.status}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeSection === 'notifications' && (
            <div className="space-y-6">
              <div className="bg-dark-surface p-6 rounded-lg border border-gray-700">
                <h3 className="text-lg font-semibold text-white mb-4">Email Notifications</h3>
                <div className="space-y-4">
                  {Object.entries(notifications).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between">
                      <div>
                        <p className="text-white font-medium">
                          {key === 'newSales' && 'New Sales'}
                          {key === 'productApproval' && 'Product Approval Needed'}
                          {key === 'weeklyReport' && 'Weekly Performance Report'}
                          {key === 'marketing' && 'Marketing & Updates'}
                        </p>
                        <p className="text-gray-400 text-sm">
                          {key === 'newSales' && 'Get notified when someone purchases from your store'}
                          {key === 'productApproval' && 'AI found new products that need your review'}
                          {key === 'weeklyReport' && 'Weekly summary of your store performance'}
                          {key === 'marketing' && 'Product updates and tips from X Creatify'}
                        </p>
                      </div>
                      <button
                        onClick={() => setNotifications({...notifications, [key]: !value})}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          value ? 'bg-purple-accent' : 'bg-gray-600'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            value ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeSection === 'security' && (
            <div className="space-y-6">
              <div className="bg-dark-surface p-6 rounded-lg border border-gray-700">
                <h3 className="text-lg font-semibold text-white mb-4">Password</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Current Password
                    </label>
                    <input
                      type="password"
                      className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-purple-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      New Password
                    </label>
                    <input
                      type="password"
                      className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-purple-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-purple-accent"
                    />
                  </div>
                </div>
                <div className="flex justify-end mt-6">
                  <button className="bg-purple-accent hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                    Update Password
                  </button>
                </div>
              </div>

              <div className="bg-dark-surface p-6 rounded-lg border border-gray-700">
                <h3 className="text-lg font-semibold text-white mb-4">Two-Factor Authentication</h3>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white font-medium">Authenticator App</p>
                    <p className="text-gray-400 text-sm">Use an authenticator app to secure your account</p>
                  </div>
                  <button className="bg-purple-accent hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                    Enable
                  </button>
                </div>
              </div>

              <div className="bg-red-900/20 border border-red-700 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-red-400 mb-4 flex items-center">
                  <Trash2 className="w-5 h-5 mr-2" />
                  Danger Zone
                </h3>
                <p className="text-gray-300 mb-4">
                  Once you delete your account, there is no going back. Please be certain.
                </p>
                <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                  Delete Account
                </button>
              </div>
            </div>
          )}

          {activeSection === 'integrations' && (
            <div className="space-y-6">
              <div className="bg-dark-surface p-6 rounded-lg border border-gray-700">
                <h3 className="text-lg font-semibold text-white mb-4">Connected Accounts</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-800 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold">X</span>
                      </div>
                      <div>
                        <p className="text-white font-medium">X (Twitter)</p>
                        <p className="text-gray-400 text-sm">@alexcodes - Connected</p>
                      </div>
                    </div>
                    <button className="text-red-400 hover:text-red-300 font-medium">
                      Disconnect
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-800 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold">S</span>
                      </div>
                      <div>
                        <p className="text-white font-medium">Stripe</p>
                        <p className="text-gray-400 text-sm">Payment processing - Connected</p>
                      </div>
                    </div>
                    <button className="text-purple-400 hover:text-purple-300 font-medium">
                      Configure
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-dark-surface p-6 rounded-lg border border-gray-700">
                <h3 className="text-lg font-semibold text-white mb-4">Available Integrations</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-800 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold">G</span>
                      </div>
                      <div>
                        <p className="text-white font-medium">Google Analytics</p>
                        <p className="text-gray-400 text-sm">Track visitor behavior and conversions</p>
                      </div>
                    </div>
                    <button className="bg-purple-accent hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                      Connect
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-800 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-700 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold">F</span>
                      </div>
                      <div>
                        <p className="text-white font-medium">Facebook Pixel</p>
                        <p className="text-gray-400 text-sm">Optimize ads and track conversions</p>
                      </div>
                    </div>
                    <button className="bg-purple-accent hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                      Connect
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-800 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold">M</span>
                      </div>
                      <div>
                        <p className="text-white font-medium">Mailchimp</p>
                        <p className="text-gray-400 text-sm">Email marketing and customer communication</p>
                      </div>
                    </div>
                    <button className="bg-purple-accent hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                      Connect
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}