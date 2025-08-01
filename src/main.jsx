//React
import { StrictMode } from 'react'
import {BrowserRouter as Router} from "react-router-dom";
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './helpers/i18n';

// Authetification
import {AuthProvider} from "./context/AuthContext.jsx";

// Style
import './index.css';
import './style.scss'

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <Router>
          <AuthProvider>
              <App />
          </AuthProvider>
      </Router>
  </StrictMode>,
)
