import React, { useState, createContext } from "react";

const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
    const getStoredUser = () => {
        try {
            const stored = localStorage.getItem("user");
            if (!stored) return null;

            const parsed = JSON.parse(stored);
            // Teste si le user contient un ID ou un champ essentiel
            if (parsed && typeof parsed === "object" && parsed.id) {
                return parsed;
            }
            return null;
        } catch (err) {
            console.warn("User data corrupted in localStorage:", err);
            return null;
        }
    };

    const [user, setUser] = useState(getStoredUser);
    const [token, setToken] = useState(localStorage.getItem("token") ?? null);

    const login = (value) => {
        if (value?.token && value?.user) {
            localStorage.setItem("token", value.token);
            localStorage.setItem("user", JSON.stringify(value.user));
            setToken(value.token);
            setUser(value.user);
        } else {
            console.warn("Invalid login data received:", value);
        }
    };

    const logout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem("user");
        localStorage.removeItem("token");
    };

    const updateUser = (updatedUser) => {
        setUser(updatedUser);
        localStorage.setItem("user", JSON.stringify(updatedUser));
    };

    const isAuthenticated = !!token && !!user;

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                isAuthenticated,
                login,
                logout,
                updateUser,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export { AuthContext, AuthProvider };
