import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';


interface AuthContextType {
    isAuthenticated: boolean;
    register: (data: any) => Promise<void>;
    login: (credentials: any) => Promise<void>;
    logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    // التحقق من localStorage عند بدء التشغيل
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
        return !!localStorage.getItem("currentUser");
    });
    const [token, setToken] = useState<string | null>(null);

    const login = async (credentials: any) => {
        try {
            // Add your login logic here
            setIsAuthenticated(true);
        } catch (error) {
            console.error('Login failed:', error);
        }
    };

    const logout = () => {
        localStorage.removeItem("currentUser");
        setIsAuthenticated(false);
    };

    const register = async (userData: any) => {
        try {
            const response = await fetch("https://localhost:7011/api/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(userData)
            });
            if (!response.ok) {
                throw new Error('Registration failed');
            }
            const data = await response.json();
            setToken(data.token);



            setIsAuthenticated(true);
        } catch (error) {
            console.error('Registration failed:', error);
        }
    };    

    return (
        <AuthContext.Provider value={{ isAuthenticated, login, logout, register }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};