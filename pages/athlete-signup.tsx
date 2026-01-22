import { SignupForm } from '../components/SignupForm';

export default function AthleteSignup() {
  return (
    <SignupForm
      role="athlete"
      roleIcon="🥋"
      roleTitle="Athlete"
      roleDescription="Compete in events, view rankings, track progress"
      features={[
        "Browse & Register for Events",
        "View Competition Results",
        "Personal Profile & Stats",
        "Performance Analytics",
        "Achievement Tracking",
        "Ranking System"
      ]}
    />
  );
}
