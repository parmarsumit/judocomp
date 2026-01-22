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
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="bg-white p-8 rounded-xl shadow-lg">
                <div className="text-4xl mb-4">🥋</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Athletes</h3>
                <p className="text-gray-600">Manage profiles, track competitions, view performance analytics</p>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-lg">
                <div className="text-4xl mb-4">🏆</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Competitions</h3>
                <p className="text-gray-600">Register for tournaments, view schedules, track results</p>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-lg">
                <div className="text-4xl mb-4">👥</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Community</h3>
                <p className="text-gray-600">Connect with judo community, find clubs and events</p>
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
                  <div key={i} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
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
                <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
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
