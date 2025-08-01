// /src/components/ProtectedRoute.jsx
import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext.jsx';

// Route for authenticated users only
export const AuthenticatedRoute = ({ children }) => {
    const { user } = useContext(AuthContext);

    // If user is not logged in, redirect to Home page
    if (!user) {
        return <Navigate to="/" />;
    }

    // If user is logged in, render the component
    return children;
};

// Route for unauthenticated users only
export const UnauthenticatedRoute = ({ children }) => {
    const { user } = useContext(AuthContext);

    // If user is logged in, redirect to Home page
    if (user) {
        return <Navigate to="/" />;
    }

    // If user is not logged in, render the component
    return children;
};
