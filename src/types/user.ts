// types/user.ts
export type User = {
  id: string;
  username: string;
  email: string;
  isVerified: boolean;
  isAdmin: boolean;
  createdAt: string; // string, not Date (see note below)
  updatedAt: string;
};