import { useState } from 'react';
import { ChevronDown, ChevronRight, User, Shield, Clipboard, Settings, Calendar, DollarSign, Users, FileText, GraduationCap, Trophy } from 'lucide-react';

const SiteMapNode = ({ node, level = 0 }) => {
  const [isExpanded, setIsExpanded] = useState(level < 2);
  
  const getIcon = (type) => {
    const icons = {
      public: User,
      organiser: Clipboard,
      referee: Shield,
      table: FileText,
      admin: Settings,
      calendar: Calendar,
      payment: DollarSign,
      users: Users,
      athlete: Trophy,
      coach: GraduationCap
    };
    const Icon = icons[type] || FileText;
    return <Icon className="w-4 h-4" />;
  };

  const getColor = (role) => {
    const colors = {
      public: 'bg-slate-100 border-slate-300 text-slate-800 hover:bg-slate-200',
      athlete: 'bg-blue-100 border-blue-300 text-blue-800 hover:bg-blue-200',
      coach: 'bg-amber-100 border-amber-300 text-amber-800 hover:bg-amber-200',
      organiser: 'bg-green-100 border-green-300 text-green-800 hover:bg-green-200',
      referee: 'bg-purple-100 border-purple-300 text-purple-800 hover:bg-purple-200',
      table: 'bg-orange-100 border-orange-300 text-orange-800 hover:bg-orange-200',
      admin: 'bg-red-100 border-red-300 text-red-800 hover:bg-red-200',
      feature: 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
    };
    return colors[role] || colors.feature;
  };

  return (
    <div className="mb-2">
      <div 
        className={`flex items-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all shadow-sm ${getColor(node.role)}`}
        style={{ marginLeft: `${level * 24}px` }}
        onClick={() => node.children && setIsExpanded(!isExpanded)}
      >
        {node.children && (
          <span className="text-gray-600">
            {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </span>
        )}
        <span className="flex items-center gap-2">
          {getIcon(node.icon)}
          {node.title}
        </span>
        {node.badge && (
          <span className="ml-auto text-xs px-2 py-1 rounded-full bg-white/70 shadow-sm">
            {node.badge}
          </span>
        )}
      </div>
      
      {node.description && (
        <div className="text-sm text-gray-600 mt-1 ml-6" style={{ marginLeft: `${level * 24 + 24}px` }}>
          {node.description}
        </div>
      )}
      
      {isExpanded && node.children && (
        <div className="mt-2">
          {node.children.map((child, idx) => (
            <SiteMapNode key={idx} node={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  );
};

export function SiteMapView() {
  const siteStructure = {
    title: "🥋 Irish Judo Platform",
    role: "public",
    icon: "users",
    children: [
      {
        title: "Public Pages (No Login Required)",
        role: "public",
        icon: "public",
        children: [
          {
            title: "Home / Landing Page",
            role: "feature",
            description: "Hero section, upcoming events preview, CTA to register/login"
          },
          {
            title: "Events Calendar",
            role: "feature",
            icon: "calendar",
            description: "Grid/list view of all approved competitions",
            children: [
              {
                title: "Event Detail Page",
                role: "feature",
                description: "Date, venue, organiser, map, registration link, staffing status"
              },
              {
                title: "Filter by: Date, Region, Type",
                role: "feature"
              }
            ]
          },
          {
            title: "About / How It Works",
            role: "feature",
            description: "For athletes, referees, organisers, coaches"
          },
          {
            title: "Login / Sign Up",
            role: "feature",
            description: "Role selection: Athlete, Coach, Organiser, Referee, Table Official, Admin"
          }
        ]
      },
      {
        title: "🥋 Athlete Dashboard",
        role: "athlete",
        icon: "athlete",
        badge: "Login Required",
        children: [
          {
            title: "My Profile",
            role: "feature",
            children: [
              {
                title: "Personal Information",
                role: "feature",
                description: "Name, DOB, club, belt rank, weight category"
              },
              {
                title: "Competition History",
                role: "feature",
                description: "Past events, results, medals won"
              },
              {
                title: "Statistics & Progress",
                role: "feature",
                description: "Win/loss record, ranking points, achievements"
              }
            ]
          },
          {
            title: "Events",
            role: "feature",
            icon: "calendar",
            children: [
              {
                title: "Browse Available Events",
                role: "feature",
                description: "Filter by date, location, age group, belt level"
              },
              {
                title: "Register for Event",
                role: "feature",
                description: "Select category, confirm weight, payment"
              },
              {
                title: "My Registrations",
                role: "feature",
                description: "Upcoming events, past competitions"
              }
            ]
          },
          {
            title: "Rankings & Leaderboards",
            role: "feature",
            description: "National rankings, regional standings, club rankings"
          }
        ]
      },
      {
        title: "🎓 Coach Dashboard",
        role: "coach",
        icon: "coach",
        badge: "Login Required",
        children: [
          {
            title: "My Athletes",
            role: "feature",
            icon: "users",
            children: [
              {
                title: "Team Roster",
                role: "feature",
                description: "All athletes under my coaching, contact info, stats"
              },
              {
                title: "Add/Remove Athletes",
                role: "feature",
                description: "Invite athletes to join, manage team members"
              },
              {
                title: "Individual Athlete View",
                role: "feature",
                description: "Detailed stats, training notes, competition history"
              }
            ]
          },
          {
            title: "Event Management",
            role: "feature",
            icon: "calendar",
            children: [
              {
                title: "Register Team for Events",
                role: "feature",
                description: "Bulk registration, select athletes, manage entries"
              },
              {
                title: "Upcoming Events",
                role: "feature",
                description: "Events my athletes are registered for"
              },
              {
                title: "Event Day Coordination",
                role: "feature",
                description: "Schedule, mat assignments, athlete check-ins"
              }
            ]
          },
          {
            title: "Team Performance",
            role: "feature",
            description: "Overall team stats, medal counts, progress tracking"
          },
          {
            title: "Profile & Club Info",
            role: "feature",
            description: "Coach qualifications, club details, contact preferences"
          }
        ]
      },
      {
        title: "🏗 Event Organiser Dashboard",
        role: "organiser",
        icon: "organiser",
        badge: "Login Required",
        children: [
          {
            title: "My Events",
            role: "feature",
            description: "List of events (Draft, Pending, Live, Completed)",
            children: [
              {
                title: "Create New Event",
                role: "feature",
                children: [
                  {
                    title: "Step 1: Event Details",
                    role: "feature",
                    description: "Name, date(s), venue, organiser contact, expected athletes"
                  },
                  {
                    title: "Step 2: Mat Configuration",
                    role: "feature",
                    description: "Number of mats, referee/table requirements per mat"
                  },
                  {
                    title: "Step 3: Review & Submit",
                    role: "feature",
                    description: "See calculated staffing costs, cost per athlete"
                  }
                ]
              },
              {
                title: "Edit Event (Draft/Pending only)",
                role: "feature"
              },
              {
                title: "View Event",
                role: "feature",
                children: [
                  {
                    title: "Event Overview",
                    role: "feature",
                    description: "All details, approval status"
                  },
                  {
                    title: "Athlete Registrations",
                    role: "feature",
                    description: "View registered athletes, categories, payment status"
                  },
                  {
                    title: "Staffing Status",
                    role: "feature",
                    description: "Assigned referees/officials, unfilled positions"
                  },
                  {
                    title: "Budget Summary",
                    role: "feature",
                    description: "Total cost, cost per athlete, payment breakdown"
                  }
                ]
              }
            ]
          },
          {
            title: "Profile & Settings",
            role: "feature",
            description: "Contact info, organization details, notification preferences"
          }
        ]
      },
      {
        title: "🥋 Referee Dashboard",
        role: "referee",
        icon: "referee",
        badge: "Login Required",
        children: [
          {
            title: "My Calendar",
            role: "feature",
            icon: "calendar",
            description: "Availability calendar, mark available/unavailable dates",
            children: [
              {
                title: "Set Availability",
                role: "feature",
                description: "Click dates to toggle available/unavailable, bulk select weekends"
              },
              {
                title: "Travel Preferences",
                role: "feature",
                description: "Max travel distance, willing to travel nationally"
              }
            ]
          },
          {
            title: "Available Events",
            role: "feature",
            description: "Events seeking referees matching my grade/availability",
            children: [
              {
                title: "Apply to Event",
                role: "feature",
                description: "Express interest, system notifies admin"
              },
              {
                title: "Event Invitations",
                role: "feature",
                description: "Events admin invited me to, accept/decline"
              }
            ]
          },
          {
            title: "My Assignments",
            role: "feature",
            description: "Confirmed events I'm assigned to",
            children: [
              {
                title: "Assignment Details",
                role: "feature",
                description: "Event, mat number, role (RIC/Mat Ref), payment amount"
              },
              {
                title: "Withdraw (if >7 days notice)",
                role: "feature"
              }
            ]
          },
          {
            title: "Payment History",
            role: "feature",
            icon: "payment",
            description: "All payments, status (Pending, Finalized, Paid), export CSV"
          },
          {
            title: "Profile",
            role: "feature",
            children: [
              {
                title: "Personal Info",
                role: "feature",
                description: "Name, contact, bank details"
              },
              {
                title: "Qualifications",
                role: "feature",
                description: "Referee grade (A/B/C), certifications, expiry dates"
              }
            ]
          }
        ]
      },
      {
        title: "📋 Table Official Dashboard",
        role: "table",
        icon: "table",
        badge: "Login Required",
        children: [
          {
            title: "My Calendar",
            role: "feature",
            icon: "calendar",
            description: "Same as referee availability system"
          },
          {
            title: "Available Events",
            role: "feature",
            description: "Events seeking table officials"
          },
          {
            title: "My Assignments",
            role: "feature",
            description: "Confirmed events, mat assignments"
          },
          {
            title: "Payment History",
            role: "feature",
            icon: "payment"
          },
          {
            title: "Profile",
            role: "feature",
            description: "Personal info, bank details, experience level"
          }
        ]
      },
      {
        title: "🛠 Admin Dashboard",
        role: "admin",
        icon: "admin",
        badge: "IJF/Federation Only",
        children: [
          {
            title: "Event Management",
            role: "feature",
            children: [
              {
                title: "Pending Approvals",
                role: "feature",
                description: "Review new events, approve/reject with feedback"
              },
              {
                title: "All Events",
                role: "feature",
                description: "Search, filter by status/date/organiser, bulk actions"
              },
              {
                title: "Event Detail (Admin View)",
                role: "feature",
                description: "Full access, override staffing, force status changes"
              }
            ]
          },
          {
            title: "Staffing Management",
            role: "feature",
            children: [
              {
                title: "Assign Referees/Officials",
                role: "feature",
                description: "Drag-and-drop assignment, see availability, auto-suggest matches"
              },
              {
                title: "Resolve Conflicts",
                role: "feature",
                description: "Handle withdrawals, find replacements, send notifications"
              },
              {
                title: "Manual Overrides",
                role: "feature",
                description: "Assign unqualified refs with justification, emergency staffing"
              }
            ]
          },
          {
            title: "User Management",
            role: "feature",
            icon: "users",
            children: [
              {
                title: "Athlete Directory",
                role: "feature",
                description: "All registered athletes, stats, competition history"
              },
              {
                title: "Coach Directory",
                role: "feature",
                description: "All coaches, club affiliations, athlete lists"
              },
              {
                title: "Referee Directory",
                role: "feature",
                description: "All referees, grades, availability, performance notes"
              },
              {
                title: "Table Official Directory",
                role: "feature"
              },
              {
                title: "Organiser Directory",
                role: "feature"
              },
              {
                title: "Verify/Update Qualifications",
                role: "feature",
                description: "Approve grade changes, update certifications"
              }
            ]
          },
          {
            title: "Payment Processing",
            role: "feature",
            icon: "payment",
            children: [
              {
                title: "Pending Payments",
                role: "feature",
                description: "Events completed, awaiting payment finalization"
              },
              {
                title: "Finalize Payments",
                role: "feature",
                description: "Review totals, export bank file/CSV, mark as paid"
              },
              {
                title: "Payment Reports",
                role: "feature",
                description: "By event, by official, by date range, tax reports"
              }
            ]
          },
          {
            title: "System Configuration",
            role: "feature",
            icon: "admin",
            children: [
              {
                title: "Payment Rates",
                role: "feature",
                description: "Configure rates by referee grade, table official rate, bonuses"
              },
              {
                title: "Staffing Matrix",
                role: "feature",
                description: "Athlete count bands, mat requirements, minimum staffing rules"
              },
              {
                title: "Rules & Policies",
                role: "feature",
                description: "Minimum notice periods, withdrawal penalties, travel allowances"
              },
              {
                title: "Email Templates",
                role: "feature",
                description: "Notifications, reminders, approval/rejection messages"
              }
            ]
          },
          {
            title: "Reports & Analytics",
            role: "feature",
            children: [
              {
                title: "Event Statistics",
                role: "feature",
                description: "Total events, athletes, revenue by region/month"
              },
              {
                title: "Official Utilization",
                role: "feature",
                description: "Who's working most/least, travel patterns, payment totals"
              },
              {
                title: "Audit Logs",
                role: "feature",
                description: "All system changes, who made them, when"
              }
            ]
          }
        ]
      }
    ]
  };

  return (
    <div>
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <h2 className="text-2xl text-gray-800 mb-3">Interactive Site Map</h2>
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
          <p className="text-sm text-blue-800">
            <strong>💡 Tip:</strong> Click on any node to expand/collapse its children. 
            Colors represent different user roles. Each node represents a page or component in your Figma design.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <SiteMapNode node={siteStructure} />
      </div>
    </div>
  );
}
