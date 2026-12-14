import { createContext, useState, useContext } from "react";
import { AuthContextType } from "./type";
import { DEMO_ACCOUNT} from "./data/demoAccount";
import { UserProfile } from "./type";

const AuthContext = createContext<AuthContextType>({
    isSignedIn: false,
    user: null,
    login: () => {},
    logout: () => {},
    googleLogin: () => {}
});

export function AuthProvider({children}: {children: React.ReactNode}) {
    const [isSignedIn, setIsSignedIn] = useState(false);
    const [user, setUser] = useState<UserProfile | null>(null);

    const login = (profile?: UserProfile | null) => {
        setIsSignedIn(true);
        if(profile) setUser(profile);
    }
    const logout = () => {
        setIsSignedIn(false);
        setUser(null);
    }

    const googleLogin = () => {
        setIsSignedIn(true);
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{isSignedIn, user, login, logout, googleLogin}}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);