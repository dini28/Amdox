import { createContext, useContext, useState, useMemo } from 'react';
import { findDemoAccount } from '../data/demoData';

const AuthContext = createContext(undefined);

// Passwords must never be kept in state or written to localStorage
const withoutPassword = (data) => {
    const safeData = { ...data };
    delete safeData.password;
    return safeData;
};

const readStoredUser = () => {
    try {
        const storedUser = JSON.parse(localStorage.getItem('auth_user'));
        if (!storedUser?.email || !storedUser?.role) return null;
        if (storedUser.password === undefined) return storedUser;

        // Clean up sessions saved before passwords were stripped
        const safeUser = withoutPassword(storedUser);
        localStorage.setItem('auth_user', JSON.stringify(safeUser));
        return safeUser;
    } catch (error) {
        console.error("Failed to parse stored user", error);
        localStorage.removeItem('auth_user');
        return null;
    }
};

const fullName = ({ firstName, lastName }) => [firstName, lastName].filter(Boolean).join(' ');

export const AuthProvider = ({ children }) => {
    // Read synchronously so protected pages don't bounce to login on refresh
    const [user, setUser] = useState(readStoredUser);
    const [isLoading, setIsLoading] = useState(false);
    const isAuthenticated = Boolean(user);

    const login = (email, password, role) => {
        setIsLoading(true);
        // Simulate API call
        return new Promise((resolve) => {
            setTimeout(() => {
                // In a real app, validation would happen here
                const mockUser = {
                    id: Date.now().toString(),
                    email,
                    role, // 'seeker' or 'employer'
                    name: email.split('@')[0], // Placeholder name
                    avatar: null,
                    ...findDemoAccount(email)
                };

                setUser(mockUser);
                localStorage.setItem('auth_user', JSON.stringify(mockUser));
                setIsLoading(false);
                resolve(mockUser);
            }, 800);
        });
    };

    const registerSeeker = (data) => {
        setIsLoading(true);
        return new Promise((resolve) => {
            setTimeout(() => {
                const newUser = {
                    ...withoutPassword(data),
                    name: fullName(data),
                    id: Date.now().toString(),
                    role: 'seeker',
                    avatar: null
                };
                setUser(newUser);
                localStorage.setItem('auth_user', JSON.stringify(newUser));
                setIsLoading(false);
                resolve(newUser);
            }, 1000);
        });
    };

    const registerEmployer = (data) => {
        setIsLoading(true);
        return new Promise((resolve) => {
            setTimeout(() => {
                const newUser = {
                    ...withoutPassword(data),
                    name: fullName(data),
                    id: Date.now().toString(),
                    role: 'employer',
                    avatar: null // company logo could go here
                };
                setUser(newUser);
                localStorage.setItem('auth_user', JSON.stringify(newUser));
                setIsLoading(false);
                resolve(newUser);
            }, 1000);
        });
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('auth_user');
        // Optional: Clear other app data from local storage
    };

    const value = useMemo(() => ({
        user,
        isAuthenticated,
        isLoading,
        login,
        registerSeeker,
        registerEmployer,
        logout
    }), [user, isAuthenticated, isLoading]);

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within an AuthProvider');
    return context;
};
