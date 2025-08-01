import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCaretDown } from '@fortawesome/free-solid-svg-icons';

const LanguageSwitcher = () => {
    const { i18n, t } = useTranslation();
    const [open, setOpen] = useState(false);
    const switcherRef = useRef(null);

    const currentLang = i18n.language;
    const otherLang = currentLang === 'fr' ? 'en' : 'fr';

    const flagMap = {
        fr: '/src/assets/fr.svg',
        en: '/src/assets/en.svg'
    };

    const handleClickOutside = (e) => {
        if (switcherRef.current && !switcherRef.current.contains(e.target)) {
            setOpen(false);
        }
    };

    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleChangeLanguage = (lng) => {
        i18n.changeLanguage(lng);
        setOpen(false);
    };

    return (
        <div className="topflags" ref={switcherRef}>
            <button
                onClick={() => setOpen(!open)}
                className="topflags__top"
            >
                <img
                    src={flagMap[currentLang]}
                    alt={`Flag ${currentLang.toUpperCase()}`}
                    className="topflags__top-img"
                />
                <FontAwesomeIcon
                    icon={faCaretDown}
                    className={`topflags__top-icon ${open ? 'rotate-180' : 'rotate-0'}`}
                />
            </button>

            {open && (
                <div className="topflags__bottom">
                    <button
                        onClick={() => handleChangeLanguage(otherLang)}
                        className="topflags__bottom-button"
                    >
                        <img
                            src={flagMap[otherLang]}
                            alt={`Flag ${otherLang.toUpperCase()}`}
                            className="topflags__bottom-button-icon"
                        />
                        <span className="topflags__bottom-button-text">{t(`header.language.${otherLang}`)}</span>
                    </button>
                </div>
            )}
        </div>
    );
};

export default LanguageSwitcher;
