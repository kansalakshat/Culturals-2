export interface User {
  id: number;
  rollNumber: string;
  name: string;
  role: 'admin' | 'student';
}
