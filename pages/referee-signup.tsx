import { SignupForm } from '../components/SignupForm';

export default function RefereeSignup() {
  return (
    <SignupForm
      role="referee"
      roleIcon="🛡️"
      roleTitle="Referee"
      roleDescription="Set availability, accept assignments, track payments"
      features={[
        "Availability Calendar",
        "Event Assignments",
        "Payment Tracking",
        "Certification Management",
        "Rule Resources Access",
        "Performance Reviews"
      ]}
    />
  );
}
