export interface UserResponse {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  createdAt: Date;
  modifiedAt: Date;
  deletedAt: Date | null;
}
