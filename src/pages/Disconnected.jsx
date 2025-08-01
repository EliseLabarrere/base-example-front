import { useEffect, useContext } from 'react';
import { AuthContext } from "../context/AuthContext.jsx";
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Disconnected() {
    const { logout } = useContext(AuthContext);
    const { id } = useParams();
    const { t } = useTranslation();

    useEffect(() => {
        if (id) {
            logout;
        }
    }, [id]);

    return (
        <main className="">
            <h1>{t('disconnected.title')}</h1>
            <p>{t('disconnected.description')}</p>
        </main>
    );
}