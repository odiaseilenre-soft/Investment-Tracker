
import {
    createContext,
    useEffect,
    useState
} from "react";

import {
    refreshAccessToken,
    logout,
    logoutAll
} from "../services/auth.js";

import { setAccessToken } from "../services/api.js";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setAccessToken(token);
    }, [token]);

    useEffect(() => {
        let mounted = true;

        const restoreSession = async () => {
            try {
                const response = await refreshAccessToken();

                if (!mounted) return;

                setUser(response.user);
                setToken(response.accessToken);

            } catch (error) {
                console.error(error.message);

                if (!mounted) return;

                setUser(null);
                setToken(null);

            } finally {
                if (mounted) {
                    setLoading(false);
                }
            }
        };

        restoreSession();

        return () => {
            mounted = false;
        };
    }, []);

    const loginUser = (user, token) => {
        setUser(user);
        setToken(token);
    };

    const logoutUser = async () => {
        try {
            await logout();
        } finally {
            setUser(null);
            setToken(null);
        }
    };

    const logoutAllUserSessions = async () => {
        try {
            await logoutAll();
        } finally {
            setUser(null);
            setToken(null);
        }
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                loading,
                loginUser,
                logoutUser,
                logoutAllUserSessions,
                isAuthenticated: !!token
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};
export default AuthContext;