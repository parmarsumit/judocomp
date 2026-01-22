import { Calendar, Users, DollarSign, Trophy, Bell, Search, Filter, Plus } from 'lucide-react';

const pageExamples = [
  {
    title: "Event Calendar (Public)",
    description: "Main landing page showing all upcoming judo competitions",
    components: [
      "Header with logo and login button",
      "Filter bar (Date, Region, Age Group)",
      "Grid/List toggle view",
      "Event cards with key details",
      "Quick registration CTA"
    ],
    wireframe: "calendar"
  },
  {
    title: "Athlete Dashboard",
    description: "Personal homepage for registered athletes",
    components: [
      "Stats overview (Win/Loss, Ranking)",
      "Upcoming events you're registered for",
      "Recent competition results",
      "Quick action buttons",
      "Notification center"
    ],
    wireframe: "athlete"
  },
  {
    title: "Referee Availability Calendar",
    description: "Interactive calendar for setting availability",
    components: [
      "Month view calendar",
      "Click-to-toggle availability",
      "Color coding (Available/Unavailable/Assigned)",
      "Bulk actions (Select all weekends)",
      "Travel preference settings"
    ],
    wireframe: "referee"
  },
  {
    title: "Event Creation Wizard",
    description: "Multi-step form for organizers to create events",
    components: [
      "Progress indicator (3 steps)",
      "Step 1: Basic details form",
      "Step 2: Mat configuration",
      "Step 3: Cost calculator preview",
      "Submit for approval button"
    ],
    wireframe: "organizer"
  },
  {
    title: "Admin Staffing Board",
    description: "Drag-and-drop interface for assigning officials",
    components: [
      "Event details header",
      "Mat assignment grid",
      "Available officials sidebar",
      "Drag-and-drop zones",
      "Auto-suggest matches button"
    ],
    wireframe: "admin"
  },
  {
    title: "Payment Dashboard",
    description: "Financial tracking for referees and officials",
    components: [
      "Total earnings summary",
      "Status badges (Pending/Finalized/Paid)",
      "Filterable payment history table",
      "Export to CSV button",
      "Bank details form"
    ],
    wireframe: "payment"
  }
];

const WireframePreview = ({ type }: { type: string }) => {
  if (type === "calendar") {
    return (
      <div className="bg-gray-50 p-4 rounded-lg h-64 border-2 border-dashed border-gray-300">
        <div className="flex justify-between mb-4">
          <div className="w-32 h-6 bg-gray-300 rounded"></div>
          <div className="flex gap-2">
            <div className="w-20 h-6 bg-gray-300 rounded"></div>
            <div className="w-20 h-6 bg-gray-300 rounded"></div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[1,2,3,4,5,6].map((i) => (
            <div key={i} className="bg-white h-20 rounded border border-gray-300 p-2">
              <div className="w-full h-3 bg-gray-200 rounded mb-1"></div>
              <div className="w-3/4 h-2 bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "athlete") {
    return (
      <div className="bg-gray-50 p-4 rounded-lg h-64 border-2 border-dashed border-gray-300">
        <div className="grid grid-cols-3 gap-2 mb-3">
          <div className="bg-blue-100 h-16 rounded p-2">
            <Trophy className="w-6 h-6 text-blue-600 mb-1" />
            <div className="w-12 h-3 bg-blue-300 rounded"></div>
          </div>
          <div className="bg-green-100 h-16 rounded p-2">
            <Users className="w-6 h-6 text-green-600 mb-1" />
            <div className="w-12 h-3 bg-green-300 rounded"></div>
          </div>
          <div className="bg-purple-100 h-16 rounded p-2">
            <Calendar className="w-6 h-6 text-purple-600 mb-1" />
            <div className="w-12 h-3 bg-purple-300 rounded"></div>
          </div>
        </div>
        <div className="space-y-2">
          {[1,2,3].map((i) => (
            <div key={i} className="bg-white h-12 rounded border border-gray-300 p-2">
              <div className="w-full h-3 bg-gray-200 rounded mb-1"></div>
              <div className="w-2/3 h-2 bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "referee") {
    return (
      <div className="bg-gray-50 p-4 rounded-lg h-64 border-2 border-dashed border-gray-300">
        <div className="grid grid-cols-7 gap-1 mb-2">
          {['M','T','W','T','F','S','S'].map((d, i) => (
            <div key={i} className="text-center text-xs font-bold text-gray-600">{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {Array(35).fill(0).map((_, i) => (
            <div key={i} className={`h-6 rounded ${i % 3 === 0 ? 'bg-green-200' : i % 5 === 0 ? 'bg-red-200' : 'bg-white border border-gray-300'}`}></div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "organizer") {
    return (
      <div className="bg-gray-50 p-4 rounded-lg h-64 border-2 border-dashed border-gray-300">
        <div className="flex justify-between mb-4">
          <div className="flex gap-2">
            <div className="w-8 h-8 bg-blue-500 rounded-full text-white flex items-center justify-center text-sm">1</div>
            <div className="w-8 h-8 bg-gray-300 rounded-full text-white flex items-center justify-center text-sm">2</div>
            <div className="w-8 h-8 bg-gray-300 rounded-full text-white flex items-center justify-center text-sm">3</div>
          </div>
        </div>
        <div className="space-y-3">
          {[1,2,3,4].map((i) => (
            <div key={i}>
              <div className="w-24 h-3 bg-gray-300 rounded mb-1"></div>
              <div className="w-full h-8 bg-white rounded border border-gray-300"></div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-end">
          <div className="w-24 h-8 bg-blue-500 rounded"></div>
        </div>
      </div>
    );
  }

  if (type === "admin") {
    return (
      <div className="bg-gray-50 p-4 rounded-lg h-64 border-2 border-dashed border-gray-300 flex gap-4">
        <div className="flex-1 space-y-2">
          <div className="w-full h-6 bg-gray-300 rounded"></div>
          <div className="grid grid-cols-2 gap-2">
            {[1,2,3,4].map((i) => (
              <div key={i} className="bg-white h-16 rounded border-2 border-dashed border-blue-400 p-2">
                <div className="text-xs text-gray-500">Mat {i}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="w-32 bg-white rounded border border-gray-300 p-2">
          <div className="text-xs font-bold mb-2">Available</div>
          {[1,2,3].map((i) => (
            <div key={i} className="h-8 bg-purple-100 rounded mb-1 border border-purple-300"></div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "payment") {
    return (
      <div className="bg-gray-50 p-4 rounded-lg h-64 border-2 border-dashed border-gray-300">
        <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-20 rounded-lg mb-3 p-3 text-white">
          <div className="text-sm">Total Earnings</div>
          <div className="text-2xl">€X,XXX</div>
        </div>
        <div className="space-y-2">
          {[1,2,3].map((i) => (
            <div key={i} className="bg-white h-10 rounded border border-gray-300 p-2 flex justify-between items-center">
              <div className="w-24 h-3 bg-gray-200 rounded"></div>
              <div className={`w-16 h-5 rounded ${i === 1 ? 'bg-green-200' : 'bg-yellow-200'}`}></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 p-4 rounded-lg h-64 border-2 border-dashed border-gray-300 flex items-center justify-center">
      <span className="text-gray-400">Wireframe Preview</span>
    </div>
  );
};

export function PagePreview() {
  return (
    <div>
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <h2 className="text-2xl text-gray-800 mb-3">Key Page Examples</h2>
        <p className="text-gray-600">
          Visual wireframes and component breakdowns for essential pages
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {pageExamples.map((page, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow-lg overflow-hidden border-2 border-gray-100">
            <div className="p-6 border-b-2 border-gray-100">
              <h3 className="text-xl text-gray-800 mb-2">{page.title}</h3>
              <p className="text-sm text-gray-600">{page.description}</p>
            </div>

            <div className="p-6">
              <WireframePreview type={page.wireframe} />
            </div>

            <div className="p-6 bg-gray-50 border-t-2 border-gray-100">
              <h4 className="text-sm text-gray-500 uppercase tracking-wide mb-3">Key Components</h4>
              <ul className="space-y-2">
                {page.components.map((component, compIdx) => (
                  <li key={compIdx} className="flex items-center gap-2 text-sm text-gray-700">
                    <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></div>
                    {component}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {/* Design System Notes */}
      <div className="mt-8 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl shadow-lg p-8 border-2 border-indigo-200">
        <h3 className="text-2xl text-gray-800 mb-6">Design System Guidelines</h3>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-lg text-gray-800 mb-3">Color Palette</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-500 rounded-lg shadow"></div>
                <div>
                  <div className="font-medium">Athlete Blue</div>
                  <div className="text-sm text-gray-600">#3B82F6</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-amber-500 rounded-lg shadow"></div>
                <div>
                  <div className="font-medium">Coach Amber</div>
                  <div className="text-sm text-gray-600">#F59E0B</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-500 rounded-lg shadow"></div>
                <div>
                  <div className="font-medium">Organiser Green</div>
                  <div className="text-sm text-gray-600">#10B981</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-500 rounded-lg shadow"></div>
                <div>
                  <div className="font-medium">Referee Purple</div>
                  <div className="text-sm text-gray-600">#8B5CF6</div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg text-gray-800 mb-3">Component Patterns</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-indigo-600">✓</span>
                <span>Cards with 2px borders and rounded corners (12px)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-600">✓</span>
                <span>Buttons with clear hover states and shadows</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-600">✓</span>
                <span>Status badges (Pending, Approved, Completed)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-600">✓</span>
                <span>Modal overlays for forms and confirmations</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-600">✓</span>
                <span>Toast notifications for success/error messages</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-600">✓</span>
                <span>Loading skeletons for async content</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
