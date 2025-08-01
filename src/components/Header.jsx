import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from "../context/AuthContext.jsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRightFromBracket } from "@fortawesome/free-solid-svg-icons";
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';
import { WEBSITE_NAME } from './config';

function Header() {
    const { user, logout } = useContext(AuthContext);
    const location = useLocation();
    const hiddenPaths = ['/login', '/register'];
    const { t } = useTranslation();
    const { isAuthenticated } = useContext(AuthContext);

    const flagMap = {
        fr: '/src/assets/fr.svg',
        en: '/src/assets/en.svg'
    };

    const isActive = (path) => location.pathname === path ? 'active' : '';

    return (
        <header className='top-bar'>
            <Link to={'/'} className={isActive('/')}>
                <img className="top-bar__logo" src="/src/assets/logo.svg" alt={`Logo ${WEBSITE_NAME}`} />
            </Link>
            {isAuthenticated ? (
                <nav className='top-bar__menu'>
                    <Link to={'/account'} className={`${isActive('/account')} btn btn--blue-gradient`}>
                        {user.firstname}
                    </Link>
                    <Link to={'/'} onClick={logout} className={isActive('/')}>
                        <FontAwesomeIcon icon={faRightFromBracket} className="text-xl" />
                    </Link>
                    <LanguageSwitcher />
                </nav>
            ) : (
                <nav className='top-bar__menu'>
                    <Link to={'/login'} className={`${isActive('/login')} btn btn--primary-green`}>
                        {t('header.link.login')}
                    </Link>
                    <Link to={'/register'} className={`${isActive('/register')} btn btn--blue-gradient`}>
                        {t('header.link.register')}
                    </Link>
                    <LanguageSwitcher />
                </nav>
            )}
        </header>
    );
}

export default Header;
