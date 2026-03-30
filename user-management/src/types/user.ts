export interface User {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
}

export type UserFormValues = Omit<User, "id">;

export interface UserFormErrors {
  first_name?: string;
  last_name?: string;
  email?: string;
}