import { SignupForm } from '../components/SignupForm';

export default function CoachSignup() {
  return (
    <SignupForm
      role="coach"
      roleIcon="🎓"
      roleTitle="Coach"
      roleDescription="Manage athletes, coordinate training, track team performance"
      features={[
        "Manage Team Roster",
        "Register Athletes for Events",
        "Track Team Performance",
        "Training Program Design",
        "Progress Monitoring",
        "Communication Tools"
      ]}
    />
  );
}
