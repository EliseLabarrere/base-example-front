import React, { useState, useEffect, useContext } from 'react';
import { Formik, Field, Form, ErrorMessage } from 'formik';
import { Link } from 'react-router-dom';
import * as Yup from 'yup';
import axiosInstance from '../helpers/AxiosInstance.jsx';
import { AuthContext } from "../context/AuthContext.jsx";
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import { WEBSITE_NAME } from './config';

function Account() {
    const { token } = useContext(AuthContext);
    const { user } = useContext(AuthContext);
    const { updateUser } = useContext(AuthContext);
    const { t } = useTranslation();

    return (
        <main className="connexion">
            <section className='big-logo'>
                <Link to={'/'}>
                    <img className="top-bar__logo" src="/src/assets/logo-white.svg" alt={`Logo ${WEBSITE_NAME}`} />
                    <p className='link link--white'>{t('common.slogan')}</p>
                </Link>
            </section>
            <section className='conn'>
                <h1>{t('account.title')}</h1>
                <Formik
                    initialValues={{
                        firstname: user?.firstname || '',
                        lastname: user?.lastname || '',
                        email: user?.email || '',
                    }}
                    validationSchema={Yup.object({
                        firstname: Yup.string().max(255).required(t('account.error.firstname')),
                        lastname: Yup.string().max(255).required(t('account.error.lastname')),
                        email: Yup.string().email(t('account.error.emailInvalid')).max(255).required(t('account.error.emailRequired')),
                    })}
                    onSubmit={async (values) => {
                        try {
                            const response = await axiosInstance.put('/api/user', values);

                            if (response.data) {
                                toast.success(t('account.success.profileUpdated'));
                                const updateInfos = {
                                    id: response.data.user._id,
                                    firstname: response.data.user.firstname,
                                    lastname: response.data.user.lastname,
                                    email: response.data.user.email
                                };
                                updateUser(updateInfos);
                            }
                        } catch (err) {
                            toast.error(t('account.error.profileUpdateFailed'));
                        }
                    }}
                >
                    <Form className="form">
                        <div className='label-field'>
                            <label htmlFor="firstname">{t('common.field.firstname')}</label>
                            <Field type="text" name="firstname" />
                            <ErrorMessage name="firstname" component="div" className="error-message" />
                        </div>
                        <div className='label-field'>
                            <label htmlFor="lastname">{t('common.field.lastname')}</label>
                            <Field type="text" name="lastname" />
                            <ErrorMessage name="lastname" component="div" className="error-message" />
                        </div>
                        <div className='label-field'>
                            <label htmlFor="email">{t('common.field.email')}</label>
                            <Field type="email" name="email" />
                            <ErrorMessage name="email" component="div" className="error-message" />
                        </div>
                        <button type="submit" className='btn btn--primary-green btn--form'>{t('common.button.submit')}</button>
                    </Form>
                </Formik>
            </section>
        </main>
    );
}

export default Account;