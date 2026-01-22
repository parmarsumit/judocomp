import { useState } from 'react';

export default function App() {
  const [activeView, setActiveView] = useState('home');

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-red-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="text-3xl">🥋</div>
              <div>
                <h1 className="text-2xl font-bold">JudoCompetition Platform</h1>
                <p className="text-red-100">Irish Judo Association Management System</p>
              </div>
            </div>
            <nav className="flex gap-6">
              <button
                onClick={() => setActiveView('home')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeView === 'home' 
                    ? 'bg-white text-red-600' 
                    : 'bg-red-700 hover:bg-red-800 text-white'
                }`}
              >
                Home
              </button>
              <button
                onClick={() => setActiveView('signup')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeView === 'signup' 
                    ? 'bg-white text-red-600' 
                    : 'bg-red-700 hover:bg-red-800 text-white'
                }`}
              >
                Sign Up
              </button>
              <button
                onClick={() => setActiveView('athletes')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeView === 'athletes' 
                    ? 'bg-white text-red-600' 
                    : 'bg-red-700 hover:bg-red-800 text-white'
                }`}
              >
                Athletes
              </button>
              <button
                onClick={() => setActiveView('competitions')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeView === 'competitions' 
                    ? 'bg-white text-red-600' 
                    : 'bg-red-700 hover:bg-red-800 text-white'
                }`}
              >
                Competitions
              </button>
              <button
                onClick={() => setActiveView('clubs')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  activeView === 'clubs' 
                    ? 'bg-white text-red-600' 
                    : 'bg-red-700 hover:bg-red-800 text-white'
                }`}
              >
                Clubs
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {activeView === 'home' && (
          <div className="text-center py-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Welcome to JudoCompetition</h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Complete management platform for Irish Judo athletes, coaches, referees, and competition organizers.
            </p>
            
            {/* User Role Selection */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Choose Your Role</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
                <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
                  <div className="text-center">
                    <div className="text-5xl mb-4">🥋</div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Athlete</h3>
                    <p className="text-gray-600 mb-4">Compete in events, view rankings, track progress</p>
                    <button 
                      onClick={() => window.location.href = '/signup/athlete'}
                      className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition-colors font-semibold"
                    >
                      Sign Up as Athlete
                    </button>
                  </div>
                </div>
                <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
                  <div className="text-center">
                    <div className="text-5xl mb-4">🎓</div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Coach</h3>
                    <p className="text-gray-600 mb-4">Manage athletes, coordinate training, track team performance</p>
                    <button 
                      onClick={() => window.location.href = '/signup/coach'}
                      className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition-colors font-semibold"
                    >
                      Sign Up as Coach
                    </button>
                  </div>
                </div>
                <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
                  <div className="text-center">
                    <div className="text-5xl mb-4">🏗️</div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Event Organiser</h3>
                    <p className="text-gray-600 mb-4">Create events, manage logistics, coordinate staffing</p>
                    <button 
                      onClick={() => window.location.href = '/signup/organiser'}
                      className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition-colors font-semibold"
                    >
                      Sign Up as Organiser
                    </button>
                  </div>
                </div>
                <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
                  <div className="text-center">
                    <div className="text-5xl mb-4">🛡️</div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Referee</h3>
                    <p className="text-gray-600 mb-4">Set availability, accept assignments, track payments</p>
                    <button 
                      onClick={() => window.location.href = '/signup/referee'}
                      className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition-colors font-semibold"
                    >
                      Sign Up as Referee
                    </button>
                  </div>
                </div>
                <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
                  <div className="text-center">
                    <div className="text-5xl mb-4">📋</div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Table Official</h3>
                    <p className="text-gray-600 mb-4">Manage event scoring, track assignments, handle payments</p>
                    <button 
                      onClick={() => window.location.href = '/signup/table-official'}
                      className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition-colors font-semibold"
                    >
                      Sign Up as Table Official
                    </button>
                  </div>
                </div>
                <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
                  <div className="text-center">
                    <div className="text-5xl mb-4">⚙️</div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Administrator</h3>
                    <p className="text-gray-600 mb-4">Full system control, approvals, staffing, payments</p>
                    <button 
                      onClick={() => window.location.href = '/signup/admin'}
                      className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition-colors font-semibold"
                    >
                      Sign Up as Administrator
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Quick Stats */}
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="bg-white p-8 rounded-xl shadow-lg">
                <div className="text-center">
                  <div className="text-4xl mb-4">👥</div>
                  <div className="text-3xl font-bold text-red-600">1,247</div>
                  <div className="text-gray-600">Registered Users</div>
                </div>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-lg">
                <div className="text-center">
                  <div className="text-4xl mb-4">🏆</div>
                  <div className="text-3xl font-bold text-green-600">24</div>
                  <div className="text-gray-600">Active Events</div>
                </div>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-lg">
                <div className="text-center">
                  <div className="text-4xl mb-4">🏢</div>
                  <div className="text-3xl font-bold text-blue-600">45</div>
                  <div className="text-gray-600">Judo Clubs</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeView === 'signup' && (
          <div className="text-center py-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Join the Judo Community</h2>
            <p className="text-lg text-gray-600 mb-8">
              Select your role to get started with tailored features and permissions
            </p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all cursor-pointer border-2 border-transparent hover:border-red-300">
                <div className="text-center">
                  <div className="text-4xl mb-3">🥋</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Athlete</h3>
                  <p className="text-sm text-gray-600 mb-4">Compete in events, view rankings, track progress</p>
                  <div className="text-xs text-gray-500 space-y-1">
                    <div>• Competition registration</div>
                    <div>• Performance analytics</div>
                    <div>• Achievement tracking</div>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all cursor-pointer border-2 border-transparent hover:border-red-300">
                <div className="text-center">
                  <div className="text-4xl mb-3">🎓</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Coach</h3>
                  <p className="text-sm text-gray-600 mb-4">Manage athletes, coordinate training, track team performance</p>
                  <div className="text-xs text-gray-500 space-y-1">
                    <div>• Team roster management</div>
                    <div>• Training programs</div>
                    <div>• Performance monitoring</div>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all cursor-pointer border-2 border-transparent hover:border-red-300">
                <div className="text-center">
                  <div className="text-4xl mb-3">🏗️</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Event Organiser</h3>
                  <p className="text-sm text-gray-600 mb-4">Create events, manage logistics, coordinate staffing</p>
                  <div className="text-xs text-gray-500 space-y-1">
                    <div>• Event creation tools</div>
                    <div>• Budget calculator</div>
                    <div>• Staff management</div>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all cursor-pointer border-2 border-transparent hover:border-red-300">
                <div className="text-center">
                  <div className="text-4xl mb-3">🛡️</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Referee</h3>
                  <p className="text-sm text-gray-600 mb-4">Set availability, accept assignments, track payments</p>
                  <div className="text-xs text-gray-500 space-y-1">
                    <div>• Availability calendar</div>
                    <div>• Assignment tracking</div>
                    <div>• Payment management</div>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all cursor-pointer border-2 border-transparent hover:border-red-300">
                <div className="text-center">
                  <div className="text-4xl mb-3">📋</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Table Official</h3>
                  <p className="text-sm text-gray-600 mb-4">Manage event scoring, track assignments, handle payments</p>
                  <div className="text-xs text-gray-500 space-y-1">
                    <div>• Scoring assignments</div>
                    <div>• Results management</div>
                    <div>• Payment tracking</div>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all cursor-pointer border-2 border-transparent hover:border-red-300">
                <div className="text-center">
                  <div className="text-4xl mb-3">⚙️</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Administrator</h3>
                  <p className="text-sm text-gray-600 mb-4">Full system control, approvals, staffing, payments</p>
                  <div className="text-xs text-gray-500 space-y-1">
                    <div>• System configuration</div>
                    <div>• User management</div>
                    <div>• Full administrative control</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeView === 'athletes' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Athlete Directory</h2>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Search athletes by name, club, or license..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                        <span className="text-xl">🥋</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800">Athlete {i}</h3>
                        <p className="text-sm text-gray-600">Dublin Judo Club</p>
                      </div>
                    </div>
                    <div className="text-sm text-gray-500">
                      <p>🏆 National Champion 2024</p>
                      <p>🥈 3x Regional Winner</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeView === 'competitions' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Upcoming Competitions</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="bg-red-600 text-white p-4">
                  <h3 className="text-xl font-bold">National Championships</h3>
                  <p className="text-red-100">Dublin - March 15-17, 2025</p>
                </div>
                <div className="p-6">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Registration:</span>
                      <span className="font-semibold">Open</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Categories:</span>
                      <span className="font-semibold">All Ages</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Deadline:</span>
                      <span className="font-semibold text-red-600">March 1, 2025</span>
                    </div>
                  </div>
                  <button className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition-colors">
                    Register Now
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="bg-green-600 text-white p-4">
                  <h3 className="text-xl font-bold">Regional Qualifier</h3>
                  <p className="text-green-100">Cork - April 22-23, 2025</p>
                </div>
                <div className="p-6">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Registration:</span>
                      <span className="font-semibold">Open</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Categories:</span>
                      <span className="font-semibold">Cadet & Junior</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Deadline:</span>
                      <span className="font-semibold text-green-600">April 15, 2025</span>
                    </div>
                  </div>
                  <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors">
                    Register Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeView === 'clubs' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Judo Clubs</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: "Dublin Judo Club", location: "Dublin", members: 150 },
                { name: "Cork Judo Academy", location: "Cork", members: 85 },
                { name: "Galway Judo Dojo", location: "Galway", members: 62 },
                { name: "Limerick Judo Club", location: "Limerick", members: 45 },
                { name: "Waterford Judo", location: "Waterford", members: 38 },
                { name: "Belfast Judo Academy", location: "Belfast", members: 92 }
              ].map((club, index) => (
                <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow cursor-pointer">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                      <span className="text-xl">🏢</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">{club.name}</h3>
                      <p className="text-sm text-gray-600">📍 {club.location}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Members:</span>
                      <span className="font-semibold">{club.members}</span>
                    </div>
                    <button className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition-colors">
                      View Club
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="mb-2">© 2025 Irish Judo Association. All rights reserved.</p>
          <div className="flex justify-center gap-6 text-sm">
            <a href="#" className="hover:text-red-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-red-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-red-400 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
