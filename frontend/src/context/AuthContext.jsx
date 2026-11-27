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

    // Update both React state and Axios.
    const updateAuthToken = (accessToken) => {
        setAccessToken(accessToken);
        setToken(accessToken);
    };

    useEffect(() => {
        let mounted = true;

        const restoreSession = async () => {
            try {
                const response = await refreshAccessToken();

                if (!mounted) return;

                setUser(response.user);
                updateAuthToken(response.accessToken);

            } catch (error) {
                console.error(
                    "Session restoration failed:",
                    error.response?.data?.message || error.message
                );

                if (!mounted) return;

                setUser(null);
                updateAuthToken(null);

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

    const login = (user, accessToken) => {
        setUser(user);
        updateAuthToken(accessToken);
    };

    const updateUser = (updatedUser) => {
    setUser((currentUser) => ({
        ...currentUser,
        ...updatedUser
    }));
};

    const logoutUser = async () => {
        try {
            await logout();
        } finally {
            setUser(null);
            updateAuthToken(null);
        }
    };

    const logoutAllUserSessions = async () => {
        try {
            await logoutAll();
        } finally {
            setUser(null);
            updateAuthToken(null);
        }
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                loading,
                login,
                updateUser,
                logoutUser,
                logoutAllUserSessions,
                isAuthenticated: !!token
            }}
        >
            {loading ? (
                <div className="min-h-screen flex items-center justify-center">
                    Restoring session...
                </div>
            ) : (
                children
            )}
        </AuthContext.Provider>
    );
};

export default AuthContext;