import { SignupForm } from '../components/SignupForm';

export default function OrganiserSignup() {
  return (
    <SignupForm
      role="event_organiser"
      roleIcon="🏗️"
      roleTitle="Event Organiser"
      roleDescription="Create events, manage logistics, coordinate staffing"
      features={[
        "Create & Manage Events",
        "View Staffing Requirements",
        "Budget & Cost Calculator",
        "Venue Management",
        "Registration System",
        "Communication Hub"
      ]}
    />
  );
}
