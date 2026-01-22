import { SignupForm } from '../components/SignupForm';

export default function TableOfficialSignup() {
  return (
    <SignupForm
      role="table_official"
      roleIcon="📋"
      roleTitle="Table Official"
      roleDescription="Manage event scoring, track assignments, handle payments"
      features={[
        "Event Calendar",
        "Scoring Assignments",
        "Payment History",
        "Results Management",
        "Score Sheet Tools",
        "Communication Panel"
      ]}
    />
  );
}
