import { ArrowDown } from 'lucide-react';

const workflow = [
  { step: 1, title: "Event Created", actor: "Organiser", color: "green", description: "Organiser creates event with details, mats, and expected athletes" },
  { step: 2, title: "System Calculates Staffing", actor: "Auto", color: "blue", description: "Platform calculates required referees/officials and estimated costs" },
  { step: 3, title: "Event Published", actor: "Admin", color: "red", description: "Admin reviews and approves event for public visibility" },
  { step: 4, title: "Athletes Register", actor: "Athletes/Coaches", color: "cyan", description: "Athletes and coaches register participants for the event" },
  { step: 5, title: "Officials Apply/Invited", actor: "Referees/Table", color: "purple", description: "Referees and table officials express interest or get invited" },
  { step: 6, title: "Assignments Approved", actor: "Admin", color: "red", description: "Admin finalizes all staffing assignments" },
  { step: 7, title: "Event Runs", actor: "All", color: "gray", description: "Competition takes place with all participants" },
  { step: 8, title: "Results Posted", actor: "Admin", color: "red", description: "Competition results are published to athlete profiles" },
  { step: 9, title: "Payments Calculated", actor: "Auto", color: "blue", description: "System calculates payments for all officials" },
  { step: 10, title: "Payments Finalized", actor: "Admin", color: "red", description: "Admin reviews and processes payments to officials" }
];

const getStepColor = (color: string) => {
  const colors = {
    green: { bg: 'bg-green-500', light: 'bg-green-100', border: 'border-green-300' },
    blue: { bg: 'bg-blue-500', light: 'bg-blue-100', border: 'border-blue-300' },
    red: { bg: 'bg-red-500', light: 'bg-red-100', border: 'border-red-300' },
    purple: { bg: 'bg-purple-500', light: 'bg-purple-100', border: 'border-purple-300' },
    gray: { bg: 'bg-gray-500', light: 'bg-gray-100', border: 'border-gray-300' },
    cyan: { bg: 'bg-cyan-500', light: 'bg-cyan-100', border: 'border-cyan-300' }
  };
  return colors[color] || colors.gray;
};

export function WorkflowView() {
  return (
    <div>
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <h2 className="text-2xl text-gray-800 mb-3">Event Lifecycle Workflow</h2>
        <p className="text-gray-600">
          Complete journey from event creation to payment finalization
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="max-w-3xl mx-auto">
          {workflow.map((item, idx) => (
            <div key={idx} className="relative">
              <div className="flex gap-6">
                {/* Step Number Circle */}
                <div className="flex flex-col items-center">
                  <div className={`w-14 h-14 rounded-full ${getStepColor(item.color).bg} text-white flex items-center justify-center text-xl shadow-lg z-10`}>
                    {item.step}
                  </div>
                  {idx < workflow.length - 1 && (
                    <div className="w-1 h-24 bg-gradient-to-b from-gray-300 to-gray-200 my-2 flex items-center justify-center">
                      <ArrowDown className="w-5 h-5 text-gray-400" />
                    </div>
                  )}
                </div>

                {/* Content Card */}
                <div className={`flex-1 border-2 ${getStepColor(item.color).border} ${getStepColor(item.color).light} rounded-xl p-5 mb-6 shadow-sm hover:shadow-md transition-shadow`}>
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-xl text-gray-800">{item.title}</h3>
                    <span className={`${getStepColor(item.color).bg} text-white text-xs px-3 py-1 rounded-full`}>
                      {item.actor}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-6 bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg text-gray-800 mb-4">Actor Legend</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-green-500"></div>
            <span className="text-gray-700">Organiser Actions</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-cyan-500"></div>
            <span className="text-gray-700">Athlete/Coach Actions</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-purple-500"></div>
            <span className="text-gray-700">Official Actions</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-red-500"></div>
            <span className="text-gray-700">Admin Actions</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-500"></div>
            <span className="text-gray-700">Automated System</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gray-500"></div>
            <span className="text-gray-700">Multi-Actor Event</span>
          </div>
        </div>
      </div>
    </div>
  );
}
