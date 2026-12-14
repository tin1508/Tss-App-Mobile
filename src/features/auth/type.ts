
export type UserProfile = {
  id: string;
  userName: string;
  email: string;
  phoneNumber: string;
  avatarUrl: string;
  address: string;
  role: string;
};

export type AuthContextType = {
    isSignedIn: boolean;
    user: UserProfile | null;
    login: (profile?: UserProfile) => void;
    logout: () => void;
    googleLogin: () => void;
};
