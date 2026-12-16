export interface SignInFormValues {
  email: string;
  password: string;
}

export interface SignInResponse {
  user: {
    id: string;
    name: string;
    email: string;
    avatar: string | null;
    createdAt: string;
    updatedAt: string;
  };
  accessToken: string;
}
