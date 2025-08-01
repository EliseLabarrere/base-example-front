import { Route, Routes } from 'react-router-dom';   
import { useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { setNavigate, setLogout } from './helpers/AxiosInstance';
import { AuthContext } from './context/AuthContext';
import { WEBSITE_NAME } from './config';

// Use toastify
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Authentification
import { AuthenticatedRoute, UnauthenticatedRoute } from './components/ProtectedRoute';

// My files
import Account from './pages/Account.jsx';
import Disconnected from './pages/Disconnected.jsx';
import Header from './components/Header';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx'


function App() {
    const navigate = useNavigate();
    const { logout } = useContext(AuthContext);

    useEffect(() => {
        setNavigate(navigate);
        setLogout(logout);
    }, [navigate]);

    return (
        <>
            <Header />
            <Routes>
                {/* Accessible for all users, both authenticated and unauthenticated */}
                <Route path="/" element={<Home />} />
                <Route path="/disconnected" element={<Disconnected />} />

                {/* Accessible only for unauthenticated users */}
                <Route
                    path="/register"
                    element={
                        <UnauthenticatedRoute>
                            <Register />
                        </UnauthenticatedRoute>
                    }
                />
                <Route
                    path="/login"
                    element={
                        <UnauthenticatedRoute>
                            <Login />
                        </UnauthenticatedRoute>
                    }
                />

                {/* Accessible only for authenticated users */}
                <Route
                    path="/account"
                    element={
                        <AuthenticatedRoute>
                            <Account />
                        </AuthenticatedRoute>
                    }
                />

                {/* Catch-all route for any undefined paths */}
                <Route path="*" element={<div>Page Not Found</div>} />
            </Routes>
            <ToastContainer />
        </>
    );
}

export default App;
