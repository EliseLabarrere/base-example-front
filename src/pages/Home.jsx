import React, { useState, useEffect, useContext } from 'react';
import { useTranslation } from 'react-i18next';

function Home() {
    const { t } = useTranslation();
    return (
        <main id="home">
            <h1>{t('HomePage')}</h1>
        </main>
    );
}

export default Home;
