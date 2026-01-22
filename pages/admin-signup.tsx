import { SignupForm } from '../components/SignupForm';

export default function AdminSignup() {
  return (
    <SignupForm
      role="administrator"
      roleIcon="⚙️"
      roleTitle="Administrator"
      roleDescription="Full system control, approvals, staffing, payments"
      features={[
        "System Configuration",
        "User Management",
        "Payment Processing",
        "Report Generation",
        "Audit Logs",
        "Security Management"
      ]}
    />
  );
}
