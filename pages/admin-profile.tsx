import { UserProfile } from '../components/UserProfile';

export default function AdminProfile() {
  return (
    <UserProfile
      role="administrator"
      roleIcon="⚙️"
      roleTitle="Administrator"
    />
  );
}
