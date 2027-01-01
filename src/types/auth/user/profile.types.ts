
import type { User } from './user.types';
import type { Department } from '@/src/types/department/department.types';

export interface UserProfile extends User {
  nameDepartmentId: string;
  department: Department;
}
