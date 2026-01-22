import { ImageWithFallback } from './figma/ImageWithFallback';
import { User, Shield, Clipboard, GraduationCap, Settings, Users, Calendar, Trophy, DollarSign } from 'lucide-react';

const roles = [
  {
    name: "Athlete",
    emoji: "🥋",
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    image: "https://images.unsplash.com/photo-1585511543150-dc91145bbc77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqdWRvJTIwY29tcGV0aXRpb24lMjBhdGhsZXRlfGVufDF8fHx8MTc2OTAxNTkzN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Compete in events, view rankings, track progress",
    features: [
      { icon: Calendar, text: "Browse & Register for Events" },
      { icon: Trophy, text: "View Competition Results" },
      { icon: User, text: "Personal Profile & Stats" },
    ]
  },
  {
    name: "Coach",
    emoji: "🎓",
    color: "from-amber-500 to-orange-500",
    bgColor: "bg-amber-50",
    borderColor: "border-amber-200",
    image: "https://images.unsplash.com/photo-1542937306-d1056fdd367a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqdWRvJTIwY29hY2glMjB0cmFpbmluZ3xlbnwxfHx8fDE3NjkwMTU5Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Manage athletes, coordinate training, track team performance",
    features: [
      { icon: Users, text: "Manage Team Roster" },
      { icon: Calendar, text: "Register Athletes for Events" },
      { icon: Trophy, text: "Track Team Performance" },
    ]
  },
  {
    name: "Event Organiser",
    emoji: "🏗️",
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
    image: "https://images.unsplash.com/photo-1754092334551-76dabfab3093?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBldmVudCUyMG9yZ2FuaXplcnxlbnwxfHx8fDE3NjkwMTU5Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Create events, manage logistics, coordinate staffing",
    features: [
      { icon: Clipboard, text: "Create & Manage Events" },
      { icon: Users, text: "View Staffing Requirements" },
      { icon: DollarSign, text: "Budget & Cost Calculator" },
    ]
  },
  {
    name: "Referee",
    emoji: "🛡️",
    color: "from-purple-500 to-violet-500",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200",
    image: "https://images.unsplash.com/photo-1648484859963-35328055100e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqdWRvJTIwcmVmZXJlZSUyMG9mZmljaWFsfGVufDF8fHx8MTc2OTAxNTkzOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Set availability, accept assignments, track payments",
    features: [
      { icon: Calendar, text: "Availability Calendar" },
      { icon: Shield, text: "Event Assignments" },
      { icon: DollarSign, text: "Payment Tracking" },
    ]
  },
  {
    name: "Table Official",
    emoji: "📋",
    color: "from-orange-500 to-red-500",
    bgColor: "bg-orange-50",
    borderColor: "border-orange-200",
    image: "https://images.unsplash.com/photo-1765438858380-7cd73d0dca60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqdWRvJTIwbWFydGlhbCUyMGFydHMlMjBkb2pvfGVufDF8fHx8MTc2OTAxNTkzOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Manage event scoring, track assignments, handle payments",
    features: [
      { icon: Calendar, text: "Event Calendar" },
      { icon: Clipboard, text: "Scoring Assignments" },
      { icon: DollarSign, text: "Payment History" },
    ]
  },
  {
    name: "Administrator",
    emoji: "⚙️",
    color: "from-red-500 to-rose-500",
    bgColor: "bg-red-50",
    borderColor: "border-red-200",
    image: "https://images.unsplash.com/photo-1730578725454-dc9899fef7e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZG1pbiUyMGRhc2hib2FyZCUyMG1vZGVybnxlbnwxfHx8fDE3NjkwMTU5Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Full system control, approvals, staffing, payments",
    features: [
      { icon: Settings, text: "System Configuration" },
      { icon: Users, text: "User Management" },
      { icon: DollarSign, text: "Payment Processing" },
    ]
  }
];

export function RoleCards() {
  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl text-gray-800 mb-3">Platform User Roles</h2>
        <p className="text-gray-600 text-lg">
          Six distinct user types with tailored experiences and permissions
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {roles.map((role, idx) => (
          <div
            key={idx}
            className={`group bg-white rounded-2xl border-2 ${role.borderColor} shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden`}
          >
            {/* Image Header */}
            <div className="relative h-48 overflow-hidden">
              <ImageWithFallback
                src={role.image}
                alt={role.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${role.color} opacity-60`}></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="text-5xl mb-2">{role.emoji}</div>
                  <h3 className="text-2xl">{role.name}</h3>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className={`p-6 ${role.bgColor}`}>
              <p className="text-gray-700 mb-4">
                {role.description}
              </p>

              <div className="space-y-2">
                <h4 className="text-sm text-gray-500 uppercase tracking-wide">Key Features</h4>
                {role.features.map((feature, featureIdx) => (
                  <div key={featureIdx} className="flex items-center gap-2 text-gray-700">
                    <feature.icon className="w-4 h-4 text-gray-500" />
                    <span className="text-sm">{feature.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Design Principles */}
      <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-xl border-2 border-blue-200 shadow-md">
          <div className="text-3xl mb-3">📱</div>
          <h4 className="text-gray-800 mb-2">Mobile First</h4>
          <p className="text-sm text-gray-600">Optimized for on-the-go access and quick actions</p>
        </div>
        <div className="bg-white p-6 rounded-xl border-2 border-purple-200 shadow-md">
          <div className="text-3xl mb-3">🎯</div>
          <h4 className="text-gray-800 mb-2">Role-Based UI</h4>
          <p className="text-sm text-gray-600">Each user sees only relevant features and data</p>
        </div>
        <div className="bg-white p-6 rounded-xl border-2 border-green-200 shadow-md">
          <div className="text-3xl mb-3">💰</div>
          <h4 className="text-gray-800 mb-2">Transparency</h4>
          <p className="text-sm text-gray-600">Clear payment calculations and cost breakdowns</p>
        </div>
        <div className="bg-white p-6 rounded-xl border-2 border-orange-200 shadow-md">
          <div className="text-3xl mb-3">🔔</div>
          <h4 className="text-gray-800 mb-2">Smart Alerts</h4>
          <p className="text-sm text-gray-600">Real-time notifications for all important updates</p>
        </div>
      </div>
    </div>
  );
}
