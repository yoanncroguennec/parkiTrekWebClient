import { getUsers } from '@/src/actions/user/user/get-users';
import UserRoleSelect from './userRoleSelect';

export default async function RolesPage() {
  const users = await getUsers();

  return <UserRoleSelect users={users} />;
}
