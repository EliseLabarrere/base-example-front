import React, { useContext, useState } from 'react';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import { Link, useNavigate } from 'react-router-dom';
import * as Yup from 'yup';
import { AuthContext } from '../context/AuthContext.jsx';
import { toast } from 'react-toastify';
import axiosInstance from "../helpers/AxiosInstance.jsx";
import { useTranslation } from 'react-i18next';
import { WEBSITE_NAME } from './config';

function Login() {
    const navigate = useNavigate();
    const { login } = useContext(AuthContext);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { t } = useTranslation();

    return (
        <main className="connexion">
            <section className='big-logo'>
                <Link to={'/'}>
                    <img className="top-bar__logo" src="/src/assets/logo-white.svg" alt={`Logo ${WEBSITE_NAME}`} />
                    <p className='link link--white'>{t('common.slogan')}</p>
                </Link>
            </section>
            <section className="conn">
                <h1>{t('login.title')}</h1>
                <Formik
                    initialValues={{ email: '', password: '' }}
                    validationSchema={Yup.object({
                        email: Yup.string()
                            .email(t('login.error.invalidEmail'))
                            .max(255, t('login.error.emailMax'))
                            .required(t('login.error.emailRequired')),
                        password: Yup.string()
                            .min(8, t('login.error.passwordMin'))
                            .max(255, t('login.error.passwordMax'))
                            .required(t('login.error.passwordRequired'))
                    })}
                    onSubmit={async (values, { setSubmitting }) => {
                        setIsSubmitting(true);
                        try {
                            const response = await axiosInstance.post('/api/auth/login', values);
                            const { user } = response.data;
                            const { firstname, lastname, email, id, token } = user;

                            localStorage.setItem('token', token);

                            login({ user: { firstname, lastname, email, id }, token });

                            toast.success(t('login.success'));
                            setTimeout(() => navigate('/'), 1000);
                        } catch (error) {
                            toast.error(t('login.error.failed'));
                        } finally {
                            setIsSubmitting(false);
                        }
                    }}
                >
                    {() => (
                        <Form className="form">
                            <div className='label-field'>
                                <label htmlFor="email">{t('common.field.email')}:</label>
                                <Field type="email" name="email" />
                                <ErrorMessage name="email" component="div" className="error-message" />
                            </div>
                            <div className='label-field'>
                                <label htmlFor="password">{t('common.field.password')}:</label>
                                <Field type="password" name="password" />
                                <ErrorMessage name="password" component="div" className="error-message" />
                            </div>
                            <button type="submit" className='btn btn--primary-green btn--form' disabled={isSubmitting}>
                                {isSubmitting ? t('common.button.submitting') + '...' : t('common.button.submit')}
                            </button>
                        </Form>
                    )}
                </Formik>
                <Link to={'/register'} className='link'>{t('common.link.notRegistered')}</Link>
            </section>
        </main>
    );
}

export default Login;