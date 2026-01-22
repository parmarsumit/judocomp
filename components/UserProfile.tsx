import { useState } from 'react';

interface UserProfileProps {
  role: string;
  roleIcon: string;
  roleTitle: string;
}

export function UserProfile({ role, roleIcon, roleTitle }: UserProfileProps) {
  const [activeTab, setActiveTab] = useState('overview');

  const renderOverview = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Profile Overview</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-3xl">{roleIcon}</span>
            </div>
            <h4 className="font-semibold text-gray-800">John Doe</h4>
            <p className="text-sm text-gray-600">{roleTitle}</p>
            <p className="text-xs text-gray-500">Member since 2023</p>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">IJA License:</span>
              <span className="font-semibold">IJ-2023-001</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Club:</span>
              <span className="font-semibold">Dublin Judo Club</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Age Group:</span>
              <span className="font-semibold">Senior</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Weight Class:</span>
              <span className="font-semibold">-81kg</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderAthleteFeatures = () => (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">🏆 Competition History</h3>
        <div className="space-y-3">
          {[
            { event: "National Championships 2024", result: "Gold Medal", date: "2024-03-15" },
            { event: "Regional Qualifier", result: "Silver Medal", date: "2024-02-20" },
            { event: "Dublin Open", result: "Bronze Medal", date: "2024-01-10" }
          ].map((competition, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-3">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-semibold text-gray-800">{competition.event}</h4>
                  <p className="text-sm text-gray-600">{competition.date}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  competition.result === 'Gold Medal' ? 'bg-yellow-100 text-yellow-800' :
                  competition.result === 'Silver Medal' ? 'bg-gray-100 text-gray-800' :
                  'bg-orange-100 text-orange-800'
                }`}>
                  {competition.result}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">📊 Performance Stats</h3>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <div className="text-2xl font-bold text-red-600">15</div>
              <div className="text-sm text-gray-600">Competitions</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">12</div>
              <div className="text-sm text-gray-600">Medals</div>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-4">
            <h4 className="font-semibold text-gray-800 mb-2">Recent Achievements</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🥇</span>
                <span>National Champion -81kg</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🎯</span>
                <span>Perfect Score - Regional Qualifier</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCoachFeatures = () => (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">👥 Team Roster</h3>
        <div className="space-y-3">
          {[
            { name: "Sarah O'Brien", age: "16", category: "Junior -57kg", license: "IJ-2023-045" },
            { name: "Mike Murphy", age: "18", category: "Junior -66kg", license: "IJ-2023-046" },
            { name: "Emma Kelly", age: "17", category: "Junior -63kg", license: "IJ-2023-047" }
          ].map((athlete, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-3">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-semibold text-gray-800">{athlete.name}</h4>
                  <p className="text-sm text-gray-600">{athlete.category}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">Age: {athlete.age}</p>
                  <p className="text-xs font-mono text-gray-500">{athlete.license}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">📈 Team Performance</h3>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <div className="text-2xl font-bold text-red-600">8</div>
              <div className="text-sm text-gray-600">Active Athletes</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">85%</div>
              <div className="text-sm text-gray-600">Win Rate</div>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-4">
            <h4 className="font-semibold text-gray-800 mb-2">Upcoming Events</h4>
            <div className="space-y-2">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <div>
                  <h5 className="font-medium">Regional Championship</h5>
                  <p className="text-sm text-gray-600">Cork - April 22</p>
                </div>
                <div className="text-right">
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">5 Registered</span>
                </div>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <div>
                  <h5 className="font-medium">National Training Camp</h5>
                  <p className="text-sm text-gray-600">Dublin - May 10-12</p>
                </div>
                <div className="text-right">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">3 Attending</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderOrganiserFeatures = () => (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">🏗️ Event Management</h3>
        <div className="space-y-4">
          {[
            { name: "National Championships 2025", status: "Planning", date: "2025-03-15", budget: "€15,000" },
            { name: "Regional Qualifier", status: "Open", date: "2025-04-22", budget: "€8,000" },
            { name: "Dublin Open", status: "Completed", date: "2025-01-20", budget: "€12,000" }
          ].map((event, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="font-semibold text-gray-800">{event.name}</h4>
                  <p className="text-sm text-gray-600">{event.date}</p>
                </div>
                <div className="text-right">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    event.status === 'Planning' ? 'bg-yellow-100 text-yellow-800' :
                    event.status === 'Open' ? 'bg-green-100 text-green-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {event.status}
                  </span>
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Budget:</span>
                <span className="font-semibold">{event.budget}</span>
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700">
                  Edit
                </button>
                <button className="px-3 py-1 bg-gray-600 text-white text-sm rounded hover:bg-gray-700">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">👥 Staffing Requirements</h3>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <div className="text-2xl font-bold text-red-600">12</div>
              <div className="text-sm text-gray-600">Referees Needed</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">8</div>
              <div className="text-sm text-gray-600">Table Officials</div>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-4">
            <h4 className="font-semibold text-gray-800 mb-2">Current Assignments</h4>
            <div className="space-y-2">
              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                <div>
                  <h5 className="font-medium">Regional Championship</h5>
                  <p className="text-sm text-gray-600">8 Referees Confirmed</p>
                </div>
                <div className="text-green-600 text-sm font-medium">✓ Complete</div>
              </div>
              <div className="flex justify-between items-center p-2 bg-yellow-50 rounded">
                <div>
                  <h5 className="font-medium">National Championships</h5>
                  <p className="text-sm text-gray-600">4 Referees Pending</p>
                </div>
                <div className="text-yellow-600 text-sm font-medium">⏳ In Progress</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderRefereeFeatures = () => (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">📅 Availability Calendar</h3>
        <div className="space-y-3">
          {[
            { date: "2025-01-25", event: "Dublin Open", status: "Available" },
            { date: "2025-02-15", event: "Regional Qualifier", status: "Assigned" },
            { date: "2025-03-20", event: "National Championships", status: "Available" }
          ].map((availability, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-3">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-semibold text-gray-800">{availability.event}</h4>
                  <p className="text-sm text-gray-600">{availability.date}</p>
                </div>
                <div className="text-right">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    availability.status === 'Available' ? 'bg-green-100 text-green-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {availability.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">🛡️ Assignment History</h3>
        <div className="space-y-3">
          {[
            { event: "National Championships 2024", role: "Head Referee", payment: "€300", status: "Paid" },
            { event: "Regional Qualifier", role: "Table Official", payment: "€150", status: "Paid" },
            { event: "Dublin Open", role: "Assistant Referee", payment: "€200", status: "Pending" }
          ].map((assignment, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="font-semibold text-gray-800">{assignment.event}</h4>
                  <p className="text-sm text-gray-600">Role: {assignment.role}</p>
                </div>
                <div className="text-right">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    assignment.status === 'Paid' ? 'bg-green-100 text-green-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {assignment.status}
                  </span>
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Payment:</span>
                <span className="font-semibold">{assignment.payment}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderTableFeatures = () => (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">📋 Event Calendar</h3>
        <div className="space-y-3">
          {[
            { date: "2025-01-20", event: "Dublin Open", time: "09:00-17:00" },
            { date: "2025-02-15", event: "Regional Qualifier", time: "10:00-18:00" },
            { date: "2025-03-20", event: "National Championships", time: "08:00-20:00" }
          ].map((event, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-semibold text-gray-800">{event.event}</h4>
                  <p className="text-sm text-gray-600">{event.date}</p>
                  <p className="text-sm text-gray-500">{event.time}</p>
                </div>
                <div className="text-right">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">Assigned</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">💰 Payment History</h3>
        <div className="space-y-3">
          {[
            { event: "National Championships 2024", amount: "€200", date: "2024-03-25", status: "Paid" },
            { event: "Regional Qualifier", amount: "€150", date: "2024-02-20", status: "Paid" },
            { event: "Dublin Open", amount: "€175", date: "2024-01-25", status: "Paid" }
          ].map((payment, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-semibold text-gray-800">{payment.event}</h4>
                  <p className="text-sm text-gray-600">{payment.date}</p>
                </div>
                <div className="text-right">
                  <div>
                    <span className="font-semibold">{payment.amount}</span>
                    <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${
                      payment.status === 'Paid' ? 'bg-green-100 text-green-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {payment.status}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderAdminFeatures = () => (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">⚙️ System Configuration</h3>
        <div className="space-y-4">
          <div className="space-y-3">
            <h4 className="font-semibold text-gray-800">Platform Settings</h4>
            <div className="space-y-2">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <span>Registration Status</span>
                <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">Open</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <span>Payment Processing</span>
                <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">Active</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <span>Email Notifications</span>
                <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">Enabled</span>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <h4 className="font-semibold text-gray-800">User Management</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-red-50 rounded-lg">
                <div className="text-2xl font-bold text-red-600">1,247</div>
                <div className="text-sm text-gray-600">Total Users</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">89</div>
                <div className="text-sm text-gray-600">New This Month</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">💰 Financial Overview</h3>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">€45,750</div>
              <div className="text-sm text-gray-600">Total Revenue</div>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <div className="text-2xl font-bold text-red-600">€12,300</div>
              <div className="text-sm text-gray-600">Total Expenses</div>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-4">
            <h4 className="font-semibold text-gray-800 mb-2">Recent Transactions</h4>
            <div className="space-y-2">
              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                <div>
                  <h5 className="font-medium">Event Registration</h5>
                  <p className="text-sm text-gray-600">National Championships</p>
                </div>
                <div className="text-green-600 font-medium">+€2,500</div>
              </div>
              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                <div>
                  <h5 className="font-medium">Referee Payments</h5>
                  <p className="text-sm text-gray-600">Regional Events</p>
                </div>
                <div className="text-red-600 font-medium">-€650</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-red-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="text-3xl">{roleIcon}</div>
              <div>
                <h1 className="text-2xl font-bold">{roleTitle} Dashboard</h1>
                <p className="text-red-100">Manage your {roleTitle.toLowerCase()} activities</p>
              </div>
            </div>
            <nav className="flex gap-4">
              <button className="px-4 py-2 bg-red-700 hover:bg-red-800 text-white rounded-lg transition-colors">
                Dashboard
              </button>
              <button className="px-4 py-2 bg-red-700 hover:bg-red-800 text-white rounded-lg transition-colors">
                Profile
              </button>
              <button className="px-4 py-2 bg-red-700 hover:bg-red-800 text-white rounded-lg transition-colors">
                Settings
              </button>
              <button className="px-4 py-2 bg-red-800 hover:bg-red-900 text-white rounded-lg transition-colors">
                Logout
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8">
              {['overview', 'activities', 'settings'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab
                      ? 'border-red-500 text-red-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab === 'overview' ? 'Overview' : 
                   tab === 'activities' ? 'Activities' : 'Settings'}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div>
            {role === 'athlete' && renderAthleteFeatures()}
            {role === 'coach' && renderCoachFeatures()}
            {role === 'event_organiser' && renderOrganiserFeatures()}
            {role === 'referee' && renderRefereeFeatures()}
            {role === 'table_official' && renderTableFeatures()}
            {role === 'administrator' && renderAdminFeatures()}
          </div>
        )}

        {activeTab === 'activities' && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Activities</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div>
                  <h4 className="font-medium">Profile Updated</h4>
                  <p className="text-sm text-gray-600">Added competition results and personal records</p>
                  <p className="text-xs text-gray-500">2 hours ago</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div>
                  <h4 className="font-medium">Event Registration</h4>
                  <p className="text-sm text-gray-600">Registered for Regional Championship</p>
                  <p className="text-xs text-gray-500">1 day ago</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Account Settings</h3>
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Personal Information</h4>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                      <input
                        type="email"
                        defaultValue="john.doe@example.com"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                      <input
                        type="tel"
                        defaultValue="+353 86 123 4567"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Preferences</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium text-gray-700">Email Notifications</label>
                      <input type="checkbox" defaultChecked className="rounded" />
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium text-gray-700">Public Profile</label>
                      <input type="checkbox" defaultChecked className="rounded" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
